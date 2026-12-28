import "server-only";
import { createSign } from "node:crypto";
import type { CardRecord } from "./catalog-types";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SHEETS_SCOPE = "https://www.googleapis.com/auth/spreadsheets.readonly";
const artworkStyles = [
  "artwork-forest",
  "artwork-rose",
  "artwork-gold",
  "artwork-blue",
  "artwork-violet",
];
const artworkSymbols = ["✳", "✦", "♛", "✧", "✺"];

type JsonRecord = Record<string, unknown>;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function getRequiredEnvironment(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function encodeBase64Url(value: string | Buffer): string {
  return Buffer.from(value).toString("base64url");
}

async function getAccessToken(): Promise<string> {
  const email = getRequiredEnvironment("GOOGLE_SERVICE_ACCOUNT_EMAIL");
  const privateKey = getRequiredEnvironment("GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY")
    .replace(/\\n/g, "\n");
  const issuedAt = Math.floor(Date.now() / 1000);
  const unsignedToken = [
    encodeBase64Url(JSON.stringify({ alg: "RS256", typ: "JWT" })),
    encodeBase64Url(
      JSON.stringify({
        iss: email,
        scope: SHEETS_SCOPE,
        aud: TOKEN_URL,
        iat: issuedAt,
        exp: issuedAt + 3600,
      }),
    ),
  ].join(".");
  const signer = createSign("RSA-SHA256");
  signer.update(unsignedToken);
  signer.end();
  const assertion = `${unsignedToken}.${signer.sign(privateKey).toString("base64url")}`;

  const response = await fetch(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error("Google rejected the service account credentials.");
  }

  const body: unknown = await response.json();
  if (!isRecord(body) || typeof body.access_token !== "string") {
    throw new Error("Google returned an invalid service account token response.");
  }
  return body.access_token;
}

function parsePrice(value: string, rowNumber: number): number | null {
  const normalized = value.replace(/[$,\s]/g, "");
  if (!normalized) return null;

  const price = Number(normalized);
  if (!Number.isFinite(price)) {
    throw new Error(`Invalid Price value in spreadsheet row ${rowNumber}.`);
  }
  return price;
}

function parseQuantity(value: string, rowNumber: number): number | null {
  const normalized = value.replace(/[,\s]/g, "");
  if (!normalized) return null;

  const quantity = Number(normalized);
  if (!Number.isFinite(quantity)) {
    throw new Error(`Invalid Quantity value in spreadsheet row ${rowNumber}.`);
  }
  return quantity;
}

function isHidden(value: string): boolean {
  return ["true", "yes", "1", "y"].includes(value.trim().toLowerCase());
}

function finishFromSku(sku: string): CardRecord["finish"] {
  const suffix = sku.split("-").at(-1)?.trim().toLowerCase();
  if (suffix === "normal") return "Normal";
  if (suffix?.includes("foil")) return "Foil";
  return "Other";
}

function productIdFromSku(sku: string): string | null {
  return /^(\d+)(?:\s*-.*)?$/.exec(sku)?.[1] ?? null;
}

function mapRows(values: unknown[][]): CardRecord[] {
  const headerRow = values[0];
  if (!headerRow) {
    throw new Error("The Google Sheet is empty or does not contain a header row.");
  }

  const headers = headerRow.map((value) => String(value ?? "").trim().toLowerCase());
  const findColumn = (name: string, required = false): number => {
    const index = headers.indexOf(name.toLowerCase());
    if (required && index === -1) {
      throw new Error(`The Google Sheet is missing the required "${name}" column.`);
    }
    return index;
  };
  const columns = {
    name: findColumn("Name", true),
    alternateName: findColumn("Alternate Name"),
    description: findColumn("Description"),
    cloverId: findColumn("Clover ID", true),
    price: findColumn("Price", true),
    productCode: findColumn("Product Code", true),
    sku: findColumn("SKU", true),
    quantity: findColumn("Quantity"),
    category: findColumn("Categories") === -1
      ? findColumn("Category")
      : findColumn("Categories"),
    hidden: findColumn("Hidden?"),
  };
  const cell = (row: unknown[], index: number): string =>
    index === -1 ? "" : String(row[index] ?? "").trim();

  return values.slice(1).flatMap((row, index) => {
    const name = cell(row, columns.name);
    const sku = cell(row, columns.sku);
    if (!name || !sku || isHidden(cell(row, columns.hidden))) return [];

    return [{
      id: cell(row, columns.cloverId) || cell(row, columns.productCode) || String(index + 2),
      name,
      alternateName: cell(row, columns.alternateName),
      description: cell(row, columns.description),
      cloverId: cell(row, columns.cloverId),
      price: parsePrice(cell(row, columns.price), index + 2),
      productCode: cell(row, columns.productCode),
      skuNumber: productIdFromSku(sku),
      quantity: parseQuantity(cell(row, columns.quantity), index + 2),
      category: cell(row, columns.category),
      finish: finishFromSku(sku),
      artwork: artworkStyles[index % artworkStyles.length],
      symbol: artworkSymbols[index % artworkSymbols.length],
    }];
  });
}

export async function getCardsFromGoogleSheet(): Promise<CardRecord[]> {
  const spreadsheetId = getRequiredEnvironment("GOOGLE_SHEETS_SPREADSHEET_ID");
  const sheetName = process.env.GOOGLE_SHEETS_SHEET_NAME?.trim() || "Items";
  const accessToken = await getAccessToken();
  const range = `${sheetName}!A:Z`;
  const url = new URL(
    `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(spreadsheetId)}/values/${encodeURIComponent(range)}`,
  );
  url.searchParams.set("valueRenderOption", "FORMATTED_VALUE");

  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` },
    cache: "no-store",
  });
  if (!response.ok) {
    throw new Error(
      "Google Sheets could not read this spreadsheet. Check its ID, tab name, API access, and service-account sharing permissions.",
    );
  }

  const body: unknown = await response.json();
  if (!isRecord(body) || !Array.isArray(body.values)) {
    throw new Error("Google Sheets returned an invalid spreadsheet response.");
  }
  return mapRows(body.values);
}

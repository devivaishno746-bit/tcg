import { Suspense } from "react";
import { connection } from "next/server";
import Link from "next/link";
import CardCatalog from "./card-catalog";
import type { CardRecord } from "./catalog-types";
import { getCardsFromGoogleSheet } from "./google-sheets";

export default function Home() {
  return (
    <Suspense fallback={<CatalogLoading />}>
      <CatalogData />
    </Suspense>
  );
}



async function CatalogData() {
  await connection();

  let result:
    | { ok: true; cards: CardRecord[] }
    | { ok: false; errorMessage: string };

  try {
    result = { ok: true, cards: await getCardsFromGoogleSheet() };
  } catch (error) {
    console.error("Could not load the card catalog from Google Sheets:", error);

    const message = error instanceof Error ? error.message : "";
    const setupError = message.startsWith("Missing required environment variable:");
    result = {
      ok: false,
      errorMessage: setupError
        ? message
        : "Check the spreadsheet ID, tab name, Sheets API access, and service-account sharing permissions, then try again.",
    };
  }

  if (!result.ok) {
    return (
      <main className="connection-error">
        <div className="connection-error-card">
          <span className="connection-error-mark" aria-hidden="true">!</span>
          <p className="eyebrow">GOOGLE SHEETS CONNECTION</p>
          <h1>We couldn&apos;t load your catalog.</h1>
          <p className="connection-error-message">{result.errorMessage}</p>
          <p className="connection-error-help">
            Setup steps are in <code>README.md</code>. Your service-account credentials stay on the server.
          </p>
          <Link className="connection-retry" href="/">Try again</Link>
        </div>
      </main>
    );
  }

  return <CardCatalog cards={result.cards} />;
}

function CatalogLoading() {
  return (
    <main className="connection-error" aria-live="polite">
      <p className="connection-error-message">Loading your card catalog from Google Sheets…</p>
    </main>
  );
}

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
      <main className="grid min-h-screen place-items-center p-6">
        <div className="w-full max-w-[470px] rounded-2xl border border-[#e4eae5] bg-white p-[26px] shadow-lg">
          <span className="mb-[17px] grid size-9 place-items-center rounded-[10px] border border-[#f0e2d0] bg-[#fbf3e8] font-bold text-[#9c6a2e]" aria-hidden="true">!</span>
          <p className="mb-2 flex items-center gap-[7px] text-[9px] font-bold tracking-[1.1px] text-[#718477]">GOOGLE SHEETS CONNECTION</p>
          <h1 className="mt-[9px] text-[25px] font-semibold tracking-[-1px] text-[#233129]">We couldn&apos;t load your catalog.</h1>
          <p className="mt-[11px] text-xs leading-[1.65] text-[#748078]">{result.errorMessage}</p>
          <p className="mt-[11px] text-xs leading-[1.65] text-[#748078]">
            Setup steps are in <code className="font-mono text-[11px] text-[#526a57]">README.md</code>. Your service-account credentials stay on the server.
          </p>
          <Link className="mt-[18px] inline-flex min-h-9 items-center rounded-lg bg-[#35684b] px-[13px] text-[11px] font-semibold text-white no-underline transition hover:bg-[#28523a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b9169]" href="/">Try again</Link>
        </div>
      </main>
    );
  }

  return <CardCatalog cards={result.cards} />;
}

function CatalogLoading() {
  return (
    <main className="grid min-h-screen place-items-center p-6" aria-live="polite">
      <p className="text-sm text-[#748078]">Loading your card catalog from Google Sheets…</p>
    </main>
  );
}

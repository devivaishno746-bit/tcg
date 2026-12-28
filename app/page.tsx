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
    <main className="min-h-screen bg-[#f5f7f5] text-[#202b23]" aria-busy="true">
      <p className="sr-only" role="status">Loading your card catalog…</p>
      <aside
        aria-hidden="true"
        className="fixed inset-y-0 left-0 z-10 flex w-56 flex-col border-r border-[#e4eae5] bg-white px-5 py-5 max-[1100px]:w-[72px] max-[720px]:hidden"
      >
        <div className="mb-10 flex items-center gap-2.5">
          <div className="size-[31px] animate-pulse rounded-[10px] bg-[#edf3ed] motion-reduce:animate-none" />
          <div className="h-4 w-10 animate-pulse rounded bg-[#edf3ed] motion-reduce:animate-none max-[1100px]:hidden" />
        </div>
        <div className="mb-3 h-2 w-16 animate-pulse rounded bg-[#edf3ed] motion-reduce:animate-none max-[1100px]:hidden" />
        <div className="grid gap-2">
          <div className="h-10 animate-pulse rounded-lg bg-[#f1f5f1] motion-reduce:animate-none" />
          <div className="h-10 animate-pulse rounded-lg bg-[#edf3ed] motion-reduce:animate-none" />
        </div>
      </aside>

      <section className="ml-56 min-h-screen min-w-0 max-[1100px]:ml-[72px] max-[720px]:ml-0">
        <header className="flex h-[60px] items-center justify-between border-b border-[#e4eae5] bg-white px-[clamp(24px,4vw,58px)] max-[720px]:h-14 max-[720px]:px-5">
          <div className="h-3 w-36 animate-pulse rounded bg-[#edf3ed] motion-reduce:animate-none" />
          <div className="size-[30px] animate-pulse rounded-[9px] bg-[#edf3ed] motion-reduce:animate-none" />
        </header>

        <div className="mx-auto w-full max-w-[1500px] px-[clamp(24px,4vw,58px)] pb-8 pt-[35px] max-[720px]:px-5 max-[720px]:pt-7 max-[440px]:px-3.5">
          <section className="mb-6 flex items-end justify-between gap-5">
            <div className="w-full max-w-md">
              <div className="mb-3 h-2 w-28 animate-pulse rounded bg-[#e6eee7] motion-reduce:animate-none" />
              <div className="h-9 w-56 max-w-full animate-pulse rounded-lg bg-[#e9efea] motion-reduce:animate-none" />
              <div className="mt-3 h-3 w-72 max-w-full animate-pulse rounded bg-[#edf2ed] motion-reduce:animate-none" />
            </div>
            <div className="mb-1 h-9 w-40 animate-pulse rounded-lg bg-[#edf2ed] motion-reduce:animate-none max-[720px]:hidden" />
          </section>

          <section className="mb-[31px] grid grid-cols-2 gap-3 max-[720px]:mb-[25px] max-[720px]:gap-[9px]" aria-hidden="true">
            {[0, 1].map((item) => (
              <div
                key={item}
                className="min-h-[105px] rounded-[14px] border border-[#e4eae5] bg-white px-4 pb-3 pt-[14px] shadow-sm max-[720px]:min-h-24 max-[720px]:px-3 max-[720px]:py-[11px]"
              >
                <div className="flex items-center justify-between">
                  <div className="h-2 w-24 animate-pulse rounded bg-[#edf2ed] motion-reduce:animate-none" />
                  <div className="size-[27px] animate-pulse rounded-lg bg-[#edf5ef] motion-reduce:animate-none" />
                </div>
                <div className="mt-3 h-6 w-16 animate-pulse rounded bg-[#e9efea] motion-reduce:animate-none" />
                <div className="mt-2 h-2 w-32 animate-pulse rounded bg-[#f0f3f0] motion-reduce:animate-none" />
              </div>
            ))}
          </section>

          <section className="border-t border-[#e4eae5] pt-5">
            <div className="h-5 w-28 animate-pulse rounded bg-[#e9efea] motion-reduce:animate-none" />
            <div className="mt-2 h-3 w-56 max-w-full animate-pulse rounded bg-[#edf2ed] motion-reduce:animate-none" />

            <div className="my-[17px] flex items-center justify-between gap-3 max-[720px]:flex-col max-[720px]:items-start max-[720px]:gap-[9px]">
              <div className="h-8 w-52 animate-pulse rounded-lg bg-[#edf2ed] motion-reduce:animate-none" />
              <div className="flex w-full max-w-[320px] items-center gap-3">
                <div className="h-9 flex-1 animate-pulse rounded-[9px] bg-white motion-reduce:animate-none" />
                <div className="h-8 w-20 animate-pulse rounded bg-[#edf2ed] motion-reduce:animate-none" />
              </div>
            </div>

            <div className="grid grid-cols-3 items-stretch gap-[13px] max-[1100px]:grid-cols-2 max-[440px]:grid-cols-1 min-[1480px]:grid-cols-4">
              {Array.from({ length: 6 }, (_, index) => (
                <article
                  key={index}
                  aria-hidden="true"
                  className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#e4eae5] bg-white p-[10px] shadow-sm max-[440px]:grid max-[440px]:min-h-[174px] max-[440px]:grid-cols-[minmax(112px,36%)_minmax(0,1fr)]"
                >
                  <div className="relative h-[218px] animate-pulse rounded-[11px] bg-[#f0f4f0] motion-reduce:animate-none max-[720px]:h-[190px] max-[440px]:my-0 max-[440px]:h-auto max-[440px]:min-h-[150px]" />
                  <div className="flex flex-1 flex-col p-3 pb-[11px] max-[720px]:p-2.5 max-[440px]:min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="h-3 w-3/5 animate-pulse rounded bg-[#e9efea] motion-reduce:animate-none" />
                      <div className="h-6 w-12 animate-pulse rounded-md bg-[#edf5ef] motion-reduce:animate-none" />
                    </div>
                    <div className="mt-2 h-2 w-4/5 animate-pulse rounded bg-[#f0f3f0] motion-reduce:animate-none" />
                    <div className="mt-auto flex justify-between border-t border-[#edf1ed] pt-[9px]">
                      <div className="h-5 w-14 animate-pulse rounded bg-[#f0f3f0] motion-reduce:animate-none" />
                      <div className="h-5 w-12 animate-pulse rounded bg-[#f0f3f0] motion-reduce:animate-none" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

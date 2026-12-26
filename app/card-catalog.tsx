"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { CardRecord } from "./catalog-types";

type FinishFilter = "All cards" | "Normal" | "Foil";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function comparePrice(a: CardRecord, b: CardRecord, direction: 1 | -1) {
  if (a.price === null) return b.price === null ? 0 : 1;
  if (b.price === null) return -1;
  return direction * (a.price - b.price);
}

export default function CardCatalog({ cards }: { cards: CardRecord[] }) {
  const [query, setQuery] = useState("");
  const [finishFilter, setFinishFilter] = useState<FinishFilter>("All cards");
  const [sortOrder, setSortOrder] = useState("featured");

  const visibleCards = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = cards.filter((card) => {
      const matchesFinish =
        finishFilter === "All cards" || card.finish === finishFilter;
      const searchableText = [
        card.name,
        card.alternateName,
        card.description,
        card.cloverId,
        card.productCode,
        card.skuNumber ?? "",
      ]
        .join(" ")
        .toLowerCase();

      return matchesFinish && searchableText.includes(normalizedQuery);
    });

    if (sortOrder === "price-low") {
      return [...filtered].sort((a, b) => comparePrice(a, b, 1));
    }
    if (sortOrder === "price-high") {
      return [...filtered].sort((a, b) => comparePrice(a, b, -1));
    }
    if (sortOrder === "name") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [cards, finishFilter, query, sortOrder]);

  const foilCount = cards.filter((card) => card.finish === "Foil").length;
  const collectionValue = cards.reduce((total, card) => total + (card.price ?? 0), 0);

  return (
    <main className="catalog-shell">
      <aside className="sidebar">
        <a className="brand" href="#overview" aria-label="TGH home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">TGH</span>
        </a>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <a className="nav-item" href="#overview">
            <GridIcon />
            <span>Overview</span>
          </a>
          <a className="nav-item active" href="#catalog" aria-current="page">
            <CardsIcon />
            <span>Card catalog</span>
            <span className="nav-count">{cards.length}</span>
          </a>
          <a className="nav-item" href="#price-summary">
            <ChartIcon />
            <span>Price summary</span>
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="workspace-card">
            <div className="workspace-avatar">M</div>
            <div className="workspace-copy">
              <strong>My collection</strong>
              <span>Personal workspace</span>
            </div>
            <span className="workspace-dots" aria-hidden="true">···</span>
          </div>
          <p className="sidebar-footnote">A little home for your cards.</p>
        </div>
      </aside>

      <section className="main-panel" id="catalog">
        <header className="topbar">
          <div className="breadcrumbs">
            <span>Workspace</span>
            <span className="breadcrumb-divider">/</span>
            <strong>Card catalog</strong>
          </div>
          <div className="topbar-right">
            <span className="sample-badge"><span /> Google Sheets</span>
            <span className="avatar-button" aria-hidden="true">S</span>
          </div>
        </header>

        <div className="content">
          <section className="page-intro" id="overview">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> YOUR COLLECTION</div>
              <h1>Card catalog<span className="title-period">.</span></h1>
              <p className="page-description">
                Every card, at a glance. Your collection, neatly in order.
              </p>
            </div>
            <div className="intro-note">
              <span className="note-icon">✳</span>
              <span>Card collection<br /><strong>{cards.length} cards in collection</strong></span>
            </div>
          </section>

          <section className="stats-grid" aria-label="Collection summary">
            <article className="stat-card">
              <div className="stat-heading"><span>CARDS IN CATALOG</span><span className="stat-icon mint"><CardsIcon /></span></div>
              <div className="stat-value">{cards.length}<span className="stat-unit"> cards</span></div>
              <div className="stat-caption">Across your spreadsheet</div>
            </article>
            <article className="stat-card" id="price-summary">
              <div className="stat-heading"><span>LISTED VALUE</span><span className="stat-icon lilac"><ChartIcon /></span></div>
              <div className="stat-value">{money.format(collectionValue)}</div>
              <div className="stat-caption">Sum of listed card prices</div>
            </article>
            <article className="stat-card">
              <div className="stat-heading"><span>FOIL FINISHES</span><span className="stat-icon peach">✦</span></div>
              <div className="stat-value">{foilCount}<span className="stat-unit"> cards</span></div>
              <div className="stat-caption">Premium shine included</div>
            </article>
          </section>

          <section className="catalog-section" aria-label="Card listings">
            <div className="section-heading">
              <div>
                <h2>Cards <span className="result-count">{visibleCards.length}</span></h2>
                <p>A closer look at what’s in your collection.</p>
              </div>
            </div>

            <div className="catalog-toolbar">
              <div className="filter-tabs" role="group" aria-label="Filter by finish">
                {(["All cards", "Normal", "Foil"] as const).map((filter) => (
                  <button
                    className={`filter-tab${finishFilter === filter ? " selected" : ""}`}
                    key={filter}
                    onClick={() => setFinishFilter(filter)}
                    aria-pressed={finishFilter === filter}
                  >
                    {filter}
                    <span>{filter === "All cards" ? cards.length : cards.filter((card) => card.finish === filter).length}</span>
                  </button>
                ))}
              </div>
              <div className="toolbar-actions">
                <label className="search-field">
                  <SearchIcon />
                  <input
                    aria-label="Search cards"
                    placeholder="Search cards..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </label>
                <label className="sort-field">
                  <span>Sort:</span>
                  <select
                    aria-label="Sort cards"
                    value={sortOrder}
                    onChange={(event) => setSortOrder(event.target.value)}
                  >
                    <option value="featured">Featured</option>
                    <option value="name">Name</option>
                    <option value="price-low">Price: low to high</option>
                    <option value="price-high">Price: high to low</option>
                  </select>
                </label>
              </div>
            </div>

            {visibleCards.length ? (
              <div className="card-grid">
                {visibleCards.map((card) => (
                  <article className="listing-card" key={card.id}>
                    <CardProductImage
                      name={card.name}
                      productId={card.skuNumber}
                      finish={card.finish}
                      symbol={card.symbol}
                    />
                    <div className="card-details">
                      <div className="card-title-row">
                        <h3 title={card.name}>{card.name}</h3>
                        <span className="price">{card.price === null ? "—" : money.format(card.price)}</span>
                      </div>
                      {(card.alternateName || card.description) && (
                        <p className="card-description">{card.alternateName || card.description}</p>
                      )}
                      <div className="card-footer">
                        <span title={`Clover ID ${card.cloverId}`}>ID <strong>{card.cloverId || "—"}</strong></span>
                        <span title={`Product code ${card.productCode}`}>Code <strong>{card.productCode || "—"}</strong></span>
                        <span title="Quantity">Qty <strong>{card.quantity ?? "—"}</strong></span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span className="empty-symbol">⌕</span>
                <h3>No cards found</h3>
                <p>Try a different search or finish filter.</p>
                <button onClick={() => { setQuery(""); setFinishFilter("All cards"); }}>Clear filters</button>
              </div>
            )}
            <footer className="catalog-footer">
              <span>Showing <strong>{visibleCards.length}</strong> of <strong>{cards.length}</strong> cards</span>
              <span><span className="footer-dot" /> Values shown in USD</span>
            </footer>
          </section>
          <footer className="page-footer">Made for collectors, one card at a time <span>✳</span></footer>
        </div>
      </section>
    </main>
  );
}

function CardProductImage({
  name,
  productId,
  finish,
  symbol,
}: {
  name: string;
  productId: string | null;
  finish: CardRecord["finish"];
  symbol: string;
}) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div className="card-image-frame">
      {productId && !unavailable ? (
        <Image
          className="product-image"
          src={`https://tcgplayer-cdn.tcgplayer.com/product/${productId}_200w.jpg`}
          alt={`${name} card`}
          width={200}
          height={279}
          unoptimized
          onError={() => setUnavailable(true)}
        />
      ) : (
        <div className="product-image-fallback" role="img" aria-label={`${name} image unavailable`}>
          <span aria-hidden="true">{symbol}</span>
          <small>Image unavailable</small>
        </div>
      )}
      <span className={`finish-tag ${finish.toLowerCase()}`} aria-label={`${finish} finish`}>
        {finish === "Foil" && <span aria-hidden="true">✦ </span>}{finish}
      </span>
    </div>
  );
}

function GridIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="5" height="5" rx="1" /><rect x="12" y="3" width="5" height="5" rx="1" /><rect x="3" y="12" width="5" height="5" rx="1" /><rect x="12" y="12" width="5" height="5" rx="1" /></svg>;
}

function CardsIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="5.5" y="3" width="10.5" height="13" rx="2" /><path d="M3.5 6.5v9a2 2 0 0 0 2 2h7" /><path d="M8.5 7h4.5M8.5 10h4.5" /></svg>;
}

function ChartIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 16.5h14" /><path d="m4.5 13 3.3-3.5 2.7 2 5-6" /><path d="M12.5 5.5h3v3" /></svg>;
}

function SearchIcon() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="8.8" cy="8.8" r="5.6" /><path d="m13 13 4 4" /></svg>;
}

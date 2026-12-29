"use client";

import Image from "next/image";
import { useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AutoAwesomeRounded from "@mui/icons-material/AutoAwesomeRounded";
import CloudDoneRounded from "@mui/icons-material/CloudDoneRounded";
import CollectionsBookmarkRounded from "@mui/icons-material/CollectionsBookmarkRounded";
import DarkModeRounded from "@mui/icons-material/DarkModeRounded";
import SearchRounded from "@mui/icons-material/SearchRounded";
import SpaceDashboardRounded from "@mui/icons-material/SpaceDashboardRounded";
import WbSunnyRounded from "@mui/icons-material/WbSunnyRounded";
import type { CardRecord } from "./catalog-types";

gsap.registerPlugin(ScrollTrigger);

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const themeStorageKey = "tgh-theme";
const themeChangeEvent = "tgh-theme-change";
let fallbackThemeIsDark = false;

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(themeChangeEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(themeChangeEvent, onChange);
  };
}

function getThemeSnapshot() {
  try {
    return window.localStorage.getItem(themeStorageKey) === "dark";
  } catch {
    return fallbackThemeIsDark;
  }
}

function getServerThemeSnapshot() {
  return false;
}

function setStoredTheme(isDarkMode: boolean) {
  fallbackThemeIsDark = isDarkMode;
  try {
    window.localStorage.setItem(themeStorageKey, isDarkMode ? "dark" : "light");
  } catch {
    fallbackThemeIsDark = isDarkMode;
  }
  window.dispatchEvent(new Event(themeChangeEvent));
}

const ui = {
  shell: "flex min-h-screen bg-[#f5f7f5] text-[#202b23]",
  sidebar:
    "fixed inset-y-0 left-0 z-10 flex w-56 flex-col border-r border-[#e4eae5] bg-white px-3.5 py-4 max-[1100px]:w-[72px] max-[1100px]:items-center max-[720px]:inset-x-3 max-[720px]:top-auto max-[720px]:bottom-[max(12px,env(safe-area-inset-bottom))] max-[720px]:h-[62px] max-[720px]:w-auto max-[720px]:flex-row max-[720px]:justify-center max-[720px]:rounded-[17px] max-[720px]:border-[#dfe7e0]/95 max-[720px]:bg-white/95 max-[720px]:p-[5px] max-[720px]:shadow-lg max-[720px]:backdrop-blur-lg",
  brand:
    "mb-[39px] ml-[5px] mt-px inline-flex w-fit items-center gap-2.5 text-[#202b23] no-underline max-[1100px]:m-0 max-[1100px]:mb-[37px] max-[720px]:hidden",
  brandMark:
    "grid size-[31px] place-items-center rounded-[10px] border border-[#dbe8de] bg-[#edf5ef] text-[#35684b]",
  brandName: "text-[17px] font-bold tracking-[-0.7px] max-[1100px]:hidden",
  sidebarLabel:
    "mb-2.5 ml-[11px] text-[9px] font-bold tracking-[1.05px] text-[#929d95] max-[1100px]:hidden",
  sideNav:
    "grid gap-1 max-[1100px]:w-full max-[720px]:flex max-[720px]:w-full max-[720px]:justify-center max-[720px]:gap-1.5",
  navItem:
    "flex min-h-[42px] items-center gap-[11px] rounded-[9px] border border-transparent px-[11px] text-[12px] font-medium text-[#647168] no-underline transition-colors hover:bg-[#f7faf7] hover:text-[#28523a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b9169] max-[1100px]:w-[50px] max-[1100px]:justify-center max-[1100px]:p-0 max-[1100px]:[&>span]:hidden max-[720px]:flex max-[720px]:h-12 max-[720px]:min-h-12 max-[720px]:w-auto max-[720px]:min-w-[136px] max-[720px]:justify-center max-[720px]:gap-2 max-[720px]:rounded-xl max-[720px]:px-[13px] max-[720px]:text-[11px] max-[720px]:[&>span]:inline-flex",
  activeNav:
    "border-[#e0ebe2] bg-[#edf5ef] font-semibold text-[#28523a]",
  navIcon: "size-[19px] shrink-0 max-[720px]:size-[18px]",
  navCount:
    "ml-auto grid h-[21px] min-w-[22px] place-items-center rounded-md border border-[#e8eee8] bg-white px-[5px] text-[10px] tabular-nums text-[#5b7862] max-[720px]:hidden",
  sidebarBottom: "mt-auto w-full max-[1100px]:hidden max-[720px]:hidden",
  workspaceCard:
    "flex items-center gap-[9px] border-t border-[#e4eae5] px-[7px] pb-2.5 pt-3",
  workspaceAvatar:
    "grid size-[31px] shrink-0 place-items-center rounded-[9px] border border-[#e2e8de] bg-[#f0f3eb] text-[11px] font-bold text-[#5e754f]",
  workspaceCopy: "grid min-w-0 gap-[3px]",
  workspaceTitle:
    "overflow-hidden text-ellipsis whitespace-nowrap text-[11px] font-semibold text-[#354139]",
  subtle: "text-[10px] text-[#929d95]",
  main: "ml-56 min-w-0 w-[calc(100%-224px)] max-[1100px]:ml-[72px] max-[1100px]:w-[calc(100%-72px)] max-[720px]:ml-0 max-[720px]:w-full",
  topbar:
    "sticky top-0 z-[5] flex h-[60px] items-center justify-between border-b border-[#e4eae5]/90 bg-white/90 px-[clamp(24px,4vw,58px)] backdrop-blur-md max-[720px]:h-14 max-[720px]:px-[18px] max-[440px]:px-3.5",
  breadcrumbs:
    "flex items-center gap-2.5 text-[11px] text-[#929d95] max-[440px]:gap-[7px] max-[440px]:text-[10px]",
  crumbCurrent: "font-semibold text-[#46534a]",
  topbarRight: "flex items-center gap-[11px] max-[440px]:gap-[7px]",
  themeToggle:
    "grid size-[34px] place-items-center rounded-lg border border-[#e4eae5] bg-white text-[#66746a] transition hover:bg-[#f5f8f5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b9169]",
  badge:
    "inline-flex min-h-[30px] items-center gap-[7px] rounded-lg border border-[#e4eae5] bg-white px-[9px] text-[10px] font-medium text-[#66746a] max-[440px]:min-h-7 max-[440px]:gap-[5px] max-[440px]:px-[7px] max-[440px]:text-[9px]",
  avatar:
    "grid size-[30px] shrink-0 place-items-center rounded-[9px] border border-[#e2e8de] bg-[#f0f3eb] text-[10px] font-bold text-[#5e754f] max-[440px]:size-7",
  content:
    "mx-auto w-full max-w-[1500px] px-[clamp(24px,4vw,58px)] pb-[25px] pt-[35px] max-[720px]:px-5 max-[720px]:pb-[calc(92px+env(safe-area-inset-bottom))] max-[720px]:pt-7 max-[440px]:px-3.5 max-[440px]:pt-[25px]",
  intro:
    "mb-[23px] flex items-end justify-between gap-5 max-[720px]:mb-[19px]",
  eyebrow:
    "mb-2 flex items-center gap-[7px] text-[9px] font-bold tracking-[1.1px] text-[#718477]",
  eyebrowLine: "h-px w-[14px] bg-[#78977f]",
  title:
    "text-[clamp(29px,3.1vw,37px)] font-semibold leading-[1.16] tracking-[-1.65px] text-[#233129] max-[440px]:text-[30px]",
  titlePeriod: "text-[#6b9775]",
  description:
    "mt-[7px] text-[12px] leading-[1.55] text-[#748078] max-[440px]:max-w-[310px] max-[440px]:text-[11px]",
  introNote:
    "mb-px flex items-center gap-[9px] text-[10px] leading-[1.55] text-[#748078] max-[440px]:hidden",
  noteIcon:
    "grid size-[33px] place-items-center rounded-[10px] border border-[#e1ebe2] bg-[#f0f6f1] text-[15px] text-[#5b8064]",
  stats:
    "mb-[31px] grid grid-cols-2 gap-3 max-[720px]:mb-[25px] max-[720px]:gap-[9px]",
  stat:
    "min-h-[105px] rounded-[14px] border border-[#e4eae5] bg-white px-4 pb-3 pt-[14px] shadow-sm transition hover:-translate-y-0.5 hover:border-[#d7e0d9] hover:shadow-md max-[720px]:min-h-24 max-[720px]:px-3 max-[720px]:py-[11px]",
  statHeading:
    "flex items-center justify-between text-[9px] font-bold tracking-[.75px] text-[#7d8981] max-[720px]:text-[8px] max-[720px]:tracking-[.5px]",
  statIcon:
    "grid size-[27px] place-items-center rounded-lg max-[720px]:size-6",
  statIconMint: "bg-[#edf5ef] text-[#5f8568]",
  statIconAmber: "bg-[#fbf3e8] text-[#9c6a2e]",
  statValue:
    "mt-2 text-[24px] font-semibold leading-[1.1] tracking-[-.7px] tabular-nums text-[#26352b] max-[720px]:mt-1.5 max-[720px]:text-[21px]",
  statUnit: "text-[11px] font-normal tracking-normal text-[#78867d]",
  statCaption: "mt-1 text-[10px] text-[#929d95] max-[720px]:mt-[3px] max-[720px]:text-[9px]",
  catalog: "border-t border-[#e4eae5] pt-5 max-[720px]:pt-[17px]",
  sectionTitle: "text-[17px] font-semibold tracking-[-.35px] text-[#2a382f] max-[440px]:text-base",
  count:
    "ml-1 inline-grid h-[19px] min-w-5 place-items-center rounded-md bg-[#edf4ee] px-[5px] align-[2px] text-[9px] font-semibold tabular-nums text-[#57765e]",
  sectionDescription: "mt-1 text-[11px] text-[#748078]",
  toolbar:
    "my-[17px] flex items-center justify-between gap-3 max-[720px]:mb-3 max-[720px]:mt-[14px] max-[720px]:flex-col max-[720px]:items-start max-[720px]:gap-[9px]",
  categoryFilters: "flex flex-wrap items-center gap-1.5",
  categoryFilter:
    "inline-flex min-h-[33px] items-center gap-[6px] rounded-lg border border-transparent px-2.5 text-[10px] font-medium text-[#647269] transition-colors hover:bg-white hover:text-[#28523a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b9169] max-[440px]:min-h-[31px] max-[440px]:px-2 max-[440px]:text-[9px]",
  selectedCategory:
    "border-[#e4eae5] bg-white font-semibold text-[#28523a] shadow-sm",
  categoryCount: "text-[9px] tabular-nums text-[#89968d]",
  toolbarActions:
    "flex items-center gap-3 max-[720px]:w-full max-[720px]:justify-between max-[720px]:gap-2",
  search:
    "flex h-9 w-[226px] items-center gap-2 rounded-[9px] border border-[#e4eae5] bg-white px-2.5 text-[#7d8a81] transition focus-within:border-[#9cbaa2] focus-within:ring-2 focus-within:ring-[#51855e]/10 max-[720px]:w-[min(100%,240px)]",
  searchInput:
    "w-full min-w-0 border-0 bg-transparent text-[11px] text-[#344239] outline-none placeholder:text-[#9aa59d]",
  sort:
    "flex items-center gap-[5px] whitespace-nowrap text-[10px] text-[#7e8a82] max-[440px]:gap-0.5 max-[440px]:text-[9px]",
  select:
    "min-h-[34px] max-w-[142px] cursor-pointer rounded-md border-0 bg-transparent pl-[3px] pr-[22px] text-[10px] text-[#44534a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b9169] max-[440px]:max-w-[125px] max-[440px]:text-[9px]",
  grid:
    "grid grid-cols-3 items-stretch gap-[13px] [perspective:1000px] max-[1100px]:grid-cols-2 max-[720px]:grid-cols-2 max-[440px]:grid-cols-1 min-[1480px]:grid-cols-4",
  card:
    "flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#e4eae5] bg-white shadow-sm transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-[#cbd9ce] hover:shadow-lg max-[440px]:grid max-[440px]:min-h-[174px] max-[440px]:grid-cols-[minmax(112px,36%)_minmax(0,1fr)] max-[440px]:flex-none",
  imageFrame:
    "relative mx-[10px] mt-[10px] flex h-[218px] w-[calc(100%-20px)] flex-none items-center justify-center overflow-hidden rounded-[11px] border border-[#e8eee8] bg-[radial-gradient(ellipse_at_50%_33%,#fff_0%,#f5f8f5_54%,transparent_100%),#f0f4f0] max-[720px]:h-[190px] max-[440px]:my-[9px] max-[440px]:ml-[9px] max-[440px]:mr-0 max-[440px]:aspect-[.72] max-[440px]:h-auto max-[440px]:w-auto",
  productImage:
    "block h-auto w-auto max-h-[198px] max-w-[calc(100%-20px)] rounded-[5px] object-contain object-center shadow-md transition-transform duration-300 hover:scale-[1.02] max-[720px]:max-h-[170px] max-[440px]:max-h-[calc(100%-16px)]",
  fallbackImage:
    "flex aspect-[200/279] max-h-[194px] w-[min(150px,calc(100%-22px))] flex-col items-center justify-center gap-[7px] rounded-[7px] border border-dashed border-[#d4dfd6] bg-gradient-to-br from-[#f8faf8] to-[#eaf0eb] text-[#718076] max-[720px]:max-h-[166px] max-[440px]:max-h-[calc(100%-16px)] max-[440px]:w-[82%]",
  imageSkeleton:
    "absolute aspect-[200/279] max-h-[194px] w-[min(150px,calc(100%-22px))] animate-pulse rounded-[7px] border border-[#e4eae5] bg-gradient-to-br from-[#f8faf8] to-[#eaf0eb] motion-reduce:animate-none max-[720px]:max-h-[166px] max-[440px]:max-h-[calc(100%-16px)] max-[440px]:w-[82%]",
  finish:
    "absolute right-4 top-4 z-[2] rounded-full border border-[#e0e8e0]/90 bg-white/95 px-2 py-[5px] text-[9px] font-semibold text-[#53665a] shadow-sm backdrop-blur max-[720px]:right-[14px] max-[720px]:top-[14px] max-[440px]:right-[5px] max-[440px]:top-3 max-[440px]:px-1.5 max-[440px]:py-1 max-[440px]:text-[8px]",
  foilFinish: "border-[#e6dcef] bg-[#fcf9ff] text-[#765d91]",
  details:
    "flex flex-1 flex-col p-3 pb-[11px] max-[720px]:p-2.5 max-[440px]:min-w-0 max-[440px]:px-2.5 max-[440px]:pb-2.5 max-[440px]:pt-3",
  titleRow:
    "flex min-h-[34px] items-start justify-between gap-[9px] max-[720px]:gap-1.5 max-[440px]:block max-[440px]:min-h-0",
  cardTitle:
    "line-clamp-2 flex-1 text-[11px] font-semibold leading-[1.45] tracking-[-.12px] text-[#2c3a31] max-[720px]:text-[10px] max-[440px]:text-[11px]",
  price:
    "flex-none rounded-[7px] border border-[#dce9de] bg-[#f2f7f2] px-[7px] py-[5px] text-[11px] font-bold tracking-[-.2px] text-[#346346] tabular-nums max-[720px]:px-[5px] max-[720px]:py-1 max-[720px]:text-[10px] max-[440px]:mt-1.5 max-[440px]:inline-flex",
  cardDescription:
    "mt-[3px] line-clamp-2 text-[9px] leading-[1.45] text-[#7e8a81] max-[440px]:mt-[5px] max-[440px]:text-[8px]",
  cardFooter:
    "mt-auto flex items-start justify-between gap-2 border-t border-[#edf1ed] pt-[9px] text-[9px] text-[#829087] max-[720px]:gap-[5px] max-[720px]:text-[8px] max-[440px]:pt-[7px]",
  metadata:
    "flex min-w-0 flex-col gap-[3px] [&>strong]:overflow-hidden [&>strong]:text-ellipsis [&>strong]:font-mono [&>strong]:text-[9px] [&>strong]:font-medium [&>strong]:text-[#53635a] max-[720px]:[&>strong]:text-[8px]",
  empty:
    "grid min-h-[220px] justify-items-center content-center rounded-[14px] border border-dashed border-[#dce5de] bg-white/65 p-6 text-center",
  emptyTitle: "mt-2 text-sm font-semibold text-[#3b4c40]",
  emptyDescription: "mt-[5px] text-[11px] text-[#748078]",
  clearButton:
    "mt-[13px] min-h-[34px] rounded-lg border border-[#dbe6dd] bg-white px-3 text-[10px] font-semibold text-[#28523a] transition hover:border-[#b9cfbd] hover:bg-[#f5faf6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5b9169]",
  footer:
    "mt-[14px] flex justify-between gap-3 text-[9px] text-[#929d95] max-[440px]:text-[8px]",
  footerText: "font-semibold text-[#56665c]",
  footerValue: "flex items-center gap-1.5",
  footerDot: "size-1.5 rounded-full bg-[#78a582]",
  pageFooter:
    "mt-7 border-t border-[#e4eae5] pt-[11px] text-center text-[9px] text-[#929d95]",
} as const;

function comparePrice(a: CardRecord, b: CardRecord, direction: 1 | -1) {
  if (a.price === null) return b.price === null ? 0 : 1;
  if (b.price === null) return -1;
  return direction * (a.price - b.price);
}

export default function CardCatalog({ cards }: { cards: CardRecord[] }) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [sortOrder, setSortOrder] = useState("featured");
  const isDarkMode = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const catalogRef = useRef<HTMLElement>(null);

  const categories = useMemo(
    () => [...new Set(cards.map((card) => card.category).filter(Boolean))],
    [cards],
  );

  const visibleCards = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = cards.filter((card) => {
      const matchesCategory =
        categoryFilter === "All categories" || card.category === categoryFilter;
      const searchableText = [
        card.name,
        card.alternateName,
        card.description,
        card.category,
        card.cloverId,
        card.productCode,
        card.skuNumber ?? "",
      ]
        .join(" ")
        .toLowerCase();

      return matchesCategory && searchableText.includes(normalizedQuery);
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
  }, [cards, categoryFilter, query, sortOrder]);

  const foilCount = cards.filter((card) => card.finish === "Foil").length;

  useLayoutEffect(() => {
    if (!catalogRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const context = gsap.context(() => {
      gsap.from("[data-reveal='intro']", {
        autoAlpha: 0,
        y: 22,
        duration: 0.65,
        ease: "power3.out",
      });

      gsap.from("[data-reveal='stat']", {
        autoAlpha: 0,
        y: 20,
        duration: 0.55,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-reveal='stats']",
          start: "top 88%",
          once: true,
        },
      });
    }, catalogRef);

    return () => context.revert();
  }, []);

  useLayoutEffect(() => {
    if (!catalogRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal='card']").forEach((card, index) => {
        gsap.fromTo(
          card,
          { autoAlpha: 0, y: 30, rotateX: 2 },
          {
            autoAlpha: 1,
            y: 0,
            rotateX: 0,
            duration: 0.68,
            delay: (index % 3) * 0.07,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              once: true,
            },
          },
        );
      });
    }, catalogRef);

    return () => context.revert();
  }, [visibleCards]);

  return (
    <main className={ui.shell} data-theme={isDarkMode ? "dark" : "light"} ref={catalogRef}>
      <aside className={ui.sidebar}>
        <a className={ui.brand} href="#overview" aria-label="TGH home">
          <span className={ui.brandMark} aria-hidden="true"><CollectionsBookmarkRounded className="size-[18px]" /></span>
          <span className={ui.brandName}>TGH</span>
        </a>

        <div className={ui.sidebarLabel}>WORKSPACE</div>
        <nav className={ui.sideNav} aria-label="Main navigation">
          <a className={ui.navItem} href="#overview" aria-label="Overview">
            <SpaceDashboardRounded className={ui.navIcon} aria-hidden="true" />
            <span>Overview</span>
          </a>
          <a className={`${ui.navItem} ${ui.activeNav}`} href="#catalog" aria-current="page" aria-label="Card catalog">
            <CollectionsBookmarkRounded className={ui.navIcon} aria-hidden="true" />
            <span>Card catalog</span>
            <span className={ui.navCount}>{cards.length}</span>
          </a>
        </nav>

        <div className={ui.sidebarBottom}>
          <div className={ui.workspaceCard}>
            <div className={ui.workspaceAvatar}>M</div>
            <div className={ui.workspaceCopy}>
              <strong className={ui.workspaceTitle}>My collection</strong>
              <span className={ui.subtle}>Personal workspace</span>
            </div>
            <span className="ml-auto text-lg leading-none text-[#929d95]" aria-hidden="true">···</span>
          </div>
          <p className="mx-2 mt-0.5 text-[9px] text-[#929d95]">A little home for your cards.</p>
        </div>
      </aside>

      <section className={ui.main} id="catalog">
        <header className={ui.topbar}>
          <div className={ui.breadcrumbs}>
            <span>Workspace</span>
            <span className="text-[#c4cdc6]">/</span>
            <strong className={ui.crumbCurrent}>Card catalog</strong>
          </div>
          <div className={ui.topbarRight}>
            <button
              className={ui.themeToggle}
              type="button"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={isDarkMode}
              onClick={() => setStoredTheme(!isDarkMode)}
            >
              {isDarkMode ? <WbSunnyRounded className="size-[18px]" aria-hidden="true" /> : <DarkModeRounded className="size-[18px]" aria-hidden="true" />}
            </button>
            <span className={ui.avatar} aria-hidden="true">S</span>
          </div>
        </header>

  
        <div className={ui.content}>
          <section className={ui.intro} data-reveal="intro" id="overview">
            <div>
              <div className={ui.eyebrow}><span className={ui.eyebrowLine} /> YOUR COLLECTION</div>
              <h1 className={ui.title}>Card catalog<span className={ui.titlePeriod}>.</span></h1>
              <p className={ui.description}>
                Every card, at a glance. Your collection, neatly in order.
              </p>
            </div>
            <div className={ui.introNote}>
              <span className={ui.noteIcon}>✳</span>
              <span>Card collection<br /><strong className="text-[11px] font-semibold text-[#405248]">{cards.length} cards in collection</strong></span>
            </div>
          </section>

          <section className={ui.stats} data-reveal="stats" aria-label="Collection summary">
            <article className={ui.stat} data-reveal="stat">
              <div className={ui.statHeading}><span>CARDS IN CATALOG</span><span className={`${ui.statIcon} ${ui.statIconMint}`}><CollectionsBookmarkRounded className="size-4" aria-hidden="true" /></span></div>
              <div className={ui.statValue}>{cards.length}<span className={ui.statUnit}> cards</span></div>
              <div className={ui.statCaption}>Across your spreadsheet</div>
            </article>
            <article className={ui.stat} data-reveal="stat">
              <div className={ui.statHeading}><span>FOIL FINISHES</span><span className={`${ui.statIcon} ${ui.statIconAmber}`}><AutoAwesomeRounded className="size-4" aria-hidden="true" /></span></div>
              <div className={ui.statValue}>{foilCount}<span className={ui.statUnit}> cards</span></div>
              <div className={ui.statCaption}>Premium shine included</div>
            </article>
          </section>

          <section className={ui.catalog} aria-label="Card listings">
            <div className="flex items-center justify-between">
              <div>
                <h2 className={ui.sectionTitle}>Cards <span className={ui.count}>{visibleCards.length}</span></h2>
                <p className={ui.sectionDescription}>A closer look at what’s in your collection.</p>
              </div>
            </div>

            <div className={ui.toolbar}>
              <div className={ui.categoryFilters} role="group" aria-label="Filter by category">
                {["All categories", ...categories].map((category) => {
                  const count =
                    category === "All categories"
                      ? cards.length
                      : cards.filter((card) => card.category === category).length;

                  return (
                    <button
                      className={`${ui.categoryFilter} ${categoryFilter === category ? ui.selectedCategory : ""}`}
                      key={category}
                      onClick={() => setCategoryFilter(category)}
                      aria-pressed={categoryFilter === category}
                    >
                      {category}
                      <span className={ui.categoryCount}>{count}</span>
                    </button>
                  );
                })}
              </div>
              <div className={ui.toolbarActions}>
                <label className={ui.search}>
                  <SearchRounded className="size-[17px] shrink-0 text-[#78877d]" aria-hidden="true" />
                  <input
                    className={ui.searchInput}
                    aria-label="Search cards"
                    placeholder="Search cards..."
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </label>
                <label className={ui.sort}>
                  <span>Sort:</span>
                  <select
                    className={ui.select}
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
              <div className={ui.grid}>
                {visibleCards.map((card, index) => (
                  <article className={ui.card} data-reveal="card" key={card.id}>
                    <CardProductImage
                      name={card.name}
                      productId={card.skuNumber}
                      finish={card.finish}
                      symbol={card.symbol}
                      eager={index < 3}
                    />
                    <div className={ui.details}>
                      <div className={ui.titleRow}>
                        <h3 className={ui.cardTitle} title={card.name}>{card.name}</h3>
                        <span className={ui.price}>{card.price === null ? "—" : money.format(card.price)}</span>
                      </div>
                      {(card.alternateName || card.description) && (
                        <p className={ui.cardDescription}>{card.alternateName || card.description}</p>
                      )}
                      <div className={ui.cardFooter}>
                        <span className={ui.metadata} title={`Clover ID ${card.cloverId}`}>ID <strong>{card.cloverId || "—"}</strong></span>
                        <span className={ui.metadata} title="Quantity">Qty <strong>{card.quantity ?? "—"}</strong></span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className={ui.empty}>
                <span className="text-[26px] text-[#75937b]">⌕</span>
                <h3 className={ui.emptyTitle}>No cards found</h3>
                <p className={ui.emptyDescription}>Try a different search.</p>
                <button
                  className={ui.clearButton}
                  onClick={() => {
                    setQuery("");
                    setCategoryFilter("All categories");
                  }}
                >
                  Clear filters
                </button>
              </div>
            )}
            <footer className={ui.footer}>
              <span>Showing <strong className={ui.footerText}>{visibleCards.length}</strong> of <strong className={ui.footerText}>{cards.length}</strong> cards</span>
              <span className={ui.footerValue}><span className={ui.footerDot} /> Values shown in USD</span>
            </footer>
          </section>
          <footer className={ui.pageFooter}>Made for collectors, one card at a time <span className="ml-[3px] text-[#6b9673]">✳</span></footer>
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
  eager,
}: {
  name: string;
  productId: string | null;
  finish: CardRecord["finish"];
  symbol: string;
  eager: boolean;
}) {
  const [unavailable, setUnavailable] = useState(false);
  const [imageLoading, setImageLoading] = useState(Boolean(productId));

  return (
    <div className={ui.imageFrame}>
      {productId && !unavailable ? (
        <>
          {imageLoading && <div className={ui.imageSkeleton} aria-hidden="true" />}
          <Image
            className={ui.productImage}
            src={`https://tcgplayer-cdn.tcgplayer.com/product/${productId}_200w.jpg`}
            alt={`${name} card`}
            width={200}
            height={279}
            loading={eager ? "eager" : "lazy"}
            unoptimized
            onLoad={() => setImageLoading(false)}
            onError={() => {
              setImageLoading(false);
              setUnavailable(true);
            }}
          />
        </>
      ) : (
        <div className={ui.fallbackImage} role="img" aria-label={`${name} image unavailable`}>
          <span aria-hidden="true">{symbol}</span>
          <small className="text-[11px]">Image unavailable</small>
        </div>
      )}
      <span className={`${ui.finish} ${finish === "Foil" ? ui.foilFinish : ""}`} aria-label={`${finish} finish`}>
        {finish === "Foil" && <span aria-hidden="true">✦ </span>}{finish}
      </span>
    </div>
  );
}

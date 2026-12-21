"use client";

import { useState, useEffect, useMemo } from "react";
import { useRef } from "react";
import { featured, gameCategories, parpaGames, siteCategories, type Site } from "@/data/sites";
import { news } from "@/data/news";
import { consoleTools, type ConsoleTool } from "@/data/consoleTools";
import ParpaGameCard from "@/components/ParpaGameCard";
import RevontuletWidget from "@/components/RevontuletWidget";
import TrainDepartures from "@/components/TrainDepartures";
import { Check, Copy, Search, Sun, Cloud, CloudSun, CloudRain, CloudSnow, CloudDrizzle, CloudLightning, CloudFog, X } from "lucide-react";


/* FAVORITE STAR BUTTON */
function FavStar({ active, onToggle, className = "" }: { active: boolean; onToggle: () => void; className?: string }) {
  return (
    <button
      type="button"
      title={active ? "Poista suosikeista" : "Lisää suosikkeihin"}
      aria-label={active ? "Poista suosikeista" : "Lisää suosikkeihin"}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      className={`cursor-pointer leading-none transition-all duration-150 hover:scale-125
        ${active ? "text-yellow-400" : "text-gray-500 hover:text-yellow-300"} ${className}`}
    >
      <span key={String(active)} className={active ? "star-pop" : "inline-block"}>{active ? "★" : "☆"}</span>
    </button>
  );
}

/* COPY-PASTE / BOOKMARKLET CONSOLE TOOL CARD */

// Turns a console script into a bookmark link. Whole-line // comments are
// dropped so the script still works if a browser strips the line breaks.
function toBookmarklet(code: string) {
  const cleaned = code
    .split("\n")
    .filter((line) => !line.trim().startsWith("//"))
    .join("\n");
  return "javascript:" + encodeURIComponent(cleaned);
}

function ConsoleToolCard({ tool, index = 0 }: { tool: ConsoleTool; index?: number }) {
  const [copied, setCopied] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [dragHint, setDragHint] = useState(false);

  // React refuses javascript: links in href, so the bookmark link is set directly
  const bookmarkRef = useRef<HTMLAnchorElement>(null);
  useEffect(() => {
    bookmarkRef.current?.setAttribute("href", toBookmarklet(tool.code));
  }, [tool.code]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(tool.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: show the code so it can be copied by hand
      setShowCode(true);
    }
  };

  return (
    <div
      style={{ animationDelay: `${Math.min(index, 24) * 25}ms` }}
      className="card-in bg-gray-800 border border-gray-700 rounded-md px-3 py-3
        transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
        hover:-translate-y-1 hover:border-cyan-400 hover:shadow-[0_12px_28px_-12px_rgba(34,211,238,0.7)]"
    >
      <p className="text-md text-white font-sans font-semibold">{tool.name}</p>
      <p className="text-sm text-gray-300">{tool.description}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
        {/* Option 1: bookmark */}
        <div className="bg-gray-900 border border-gray-700 rounded-md p-3">
          <p className="text-xs font-semibold text-gray-200 mb-2">Kirjanmerkkinä</p>
          <a
            ref={bookmarkRef}
            draggable
            title="Raahaa tämä kirjanmerkkipalkkiin"
            onClick={(e) => {
              e.preventDefault();
              setDragHint(true);
              setTimeout(() => setDragHint(false), 3000);
            }}
            className="inline-flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold
              px-3 py-1.5 rounded-md cursor-grab active:cursor-grabbing transition duration-200 hover:-translate-y-0.5"
          >
            <span aria-hidden className="opacity-70">⠿</span>
            {tool.name}
          </a>
          <p className={`text-xs mt-2 ${dragHint ? "text-cyan-300" : "text-gray-400"}`}>
            {dragHint
              ? "Älä klikkaa, vaan raahaa nappi kirjanmerkkipalkkiin."
              : "Raahaa nappi kirjanmerkkipalkkiin. Avaa sitten mikä tahansa sivu ja klikkaa kirjanmerkkiä."}
          </p>
          <p className="text-[11px] text-gray-500 mt-1">
            Eikö palkkia näy? Paina <kbd className="bg-gray-700 px-1 rounded text-gray-300">Ctrl+Shift+B</kbd>.
          </p>
        </div>

        {/* Option 2: console */}
        <div className="bg-gray-900 border border-gray-700 rounded-md p-3">
          <p className="text-xs font-semibold text-gray-200 mb-2">Konsoliin</p>
          <button
            type="button"
            onClick={copy}
            className="inline-flex items-center gap-1.5 bg-gray-700 hover:bg-gray-600 text-white text-sm font-semibold
              px-3 py-1.5 rounded-md cursor-pointer transition duration-200 hover:-translate-y-0.5 active:scale-95"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Kopioitu!" : "Kopioi koodi"}
          </button>
          <ol className="text-xs text-gray-400 mt-2 space-y-1 list-decimal list-inside">
            <li>Avaa sivu, jolla haluat käyttää työkalua</li>
            <li>Paina F12 ja avaa Console-välilehti</li>
            <li>
              Liitä ja paina Enter. Chrome voi pyytää ensin kirjoittamaan{" "}
              <code className="bg-gray-700 px-1 rounded text-gray-200">allow pasting</code>
            </li>
          </ol>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShowCode((v) => !v)}
        className="text-xs text-blue-400 hover:underline mt-3 cursor-pointer"
      >
        {showCode ? "Piilota koodi" : "Näytä koodi"}
      </button>
      {showCode && (
        <pre className="mt-2 max-h-64 overflow-auto text-[11px] leading-snug bg-gray-900 border border-gray-700 rounded p-2 text-gray-300 select-all">
          <code>{tool.code}</code>
        </pre>
      )}
    </div>
  );
}

/* Tags shown on the cards and used as search filters */
const TAGS = [
  { key: "parpanetPick", label: "★ Parpanet Pick", color: "text-yellow-400" },
  { key: "popular", label: "Popular", color: "text-pink-400" },
  { key: "coop", label: "Co-op", color: "text-cyan-400" },
  { key: "localVS", label: "VS", color: "text-red-400" },
  { key: "onlineVS", label: "Online", color: "text-green-400" },
] as const;
type Tag = (typeof TAGS)[number]["key"];

/* COMPACT SITE CARD */
function SiteCard({ site, isFavorite, onToggleFavorite, index = 0 }: { site: Site; isFavorite: boolean; onToggleFavorite: () => void; index?: number }) {
  // Relative links like "/parpanet/SuperBlobs.html" point to Parpanet itself
  const parsed = new URL(site.url, "https://parpanet.vercel.app");
  // Hover glow follows the card's tag color
  const glow = site.popular
    ? "hover:shadow-[0_12px_28px_-12px_#f048c7]"
    : site.parpanetPick
      ? "hover:shadow-[0_12px_28px_-12px_#ecbe48]"
      : "hover:shadow-[0_12px_28px_-12px_rgba(96,165,250,0.7)]";
  return (
    <a
      href={site.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{ animationDelay: `${Math.min(index, 24) * 25}ms` }}
      className={`
        card-in group relative flex items-center gap-3
        bg-gray-800 border border-transparent rounded-md
        px-3 py-2
        transition duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
        hover:-translate-y-1 hover:scale-[1.02] hover:bg-[#243041] active:scale-[0.99] ${glow}
        ${site.parpanetPick ? "hover:border-yellow-300 shadow-[inset_0px_0px_14px_-8px_#ecbe48]" : "border-gray-700 hover:border-blue-400 hover:shadow-md"}
        ${site.popular ? "hover:border-pink-400 shadow-[inset_0px_0px_14px_-8px_#f048c7]" : "border-gray-700 hover:border-blue-400 hover:shadow-md"}
      `}
    >
      {/* Icon */}
      <img
        src={site.icon ?? `https://t2.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=${parsed.origin}&size=64`}
        alt={site.name}
        className="w-6 h-6 rounded shrink-0 transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-6"
        onError={(e) => {
          (e.target as HTMLImageElement).src = "/parpanet/website-w.ico"
        }}
      />

      {/* Text */}
      <div className="flex-1 min-w-0 pr-5">
        <p className="text-md text-white font-sans font-semibold">{site.name}</p>
        <p className="text-sm text-gray-300">{site.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mt-1">
          {TAGS.filter((t) => site[t.key]).map((t) => (
            <span key={t.key} className={`text-[10px] font-sans font-semibold ${t.color}`}>{t.label}</span>
          ))}
        </div>
      </div>

      {/* Favorite star */}
      <FavStar
        active={isFavorite}
        onToggle={onToggleFavorite}
        className={`absolute top-1.5 right-2 text-lg ${isFavorite ? "" : "lg:opacity-0 lg:group-hover:opacity-100 lg:focus:opacity-100"}`}
      />

      {/* Tooltip */}
      <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1 px-2 py-1 bg-gray-900 text-gray-200 text-xs rounded opacity-0 translate-y-1 group-hover:opacity-90 group-hover:translate-y-0 transition duration-200">
        {parsed.hostname}
      </div>
    </a>
    );
}

/* Sites as cards or as a compact list */
function SiteList({
  sites,
  viewMode,
  favorites,
  onToggleFavorite,
}: {
  sites: Site[];
  viewMode: "cards" | "list";
  favorites: string[];
  onToggleFavorite: (url: string) => void;
}) {
  if (viewMode === "cards") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 gap-3">
        {sites.map((site, i) => (
          <SiteCard key={site.url} index={i} site={site} isFavorite={favorites.includes(site.url)} onToggleFavorite={() => onToggleFavorite(site.url)} />
        ))}
      </div>
    );
  }
  return (
    <div className="flex flex-col divide-y divide-gray-700">
      {sites.map((site) => (
        <div key={site.url} className="flex flex-row gap-1 items-center py-1 overflow-hidden">
          <FavStar active={favorites.includes(site.url)} onToggle={() => onToggleFavorite(site.url)} className="mr-1" />
          <a href={site.url} target="_blank" rel="noopener noreferrer" className="text-blue-400 font-semibold hover:underline">{site.name}</a>
          <span className="text-sm text-gray-300">-</span>
          <span className="text-sm text-gray-300">{site.description}</span>
          {TAGS.filter((t) => site[t.key]).map((t) => (
            <span key={t.key} className={`text-sm font-semibold ml-2 ${t.color}`}>{t.label}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

interface WeatherData {
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    weather_code: number[];
  };
}
function getWeatherInfo(code: number): { label: string; icon: React.ReactNode } {
  const iconClass = "w-8 h-8 mx-auto mb-1";
  if (code === 0) return { label: "Kirkas", icon: <Sun className={`${iconClass} text-yellow-300`} /> };
  if (code === 1) return { label: "Pääosin kirkas", icon: <Sun className={`${iconClass} text-yellow-300`} /> };
  if (code === 2) return { label: "Puolipilvinen", icon: <CloudSun className={`${iconClass} text-yellow-200`} /> };
  if (code === 3) return { label: "Pilvinen", icon: <Cloud className={`${iconClass} text-gray-300`} /> };
  if (code === 45 || code === 48) return { label: "Sumu", icon: <CloudFog className={`${iconClass} text-gray-400`} /> };
  if (code === 51 || code === 53 || code === 55) return { label: "Tihkusade", icon: <CloudDrizzle className={`${iconClass} text-blue-300`} /> };
  if (code === 56 || code === 57) return { label: "Jäätävä tihku", icon: <CloudDrizzle className={`${iconClass} text-cyan-300`} /> };
  if (code === 61 || code === 63 || code === 65) return { label: "Sadetta", icon: <CloudRain className={`${iconClass} text-blue-400`} /> };
  if (code === 66 || code === 67) return { label: "Jäätävä sade", icon: <CloudRain className={`${iconClass} text-cyan-300`} /> };
  if (code === 71 || code === 73 || code === 75) return { label: "Lumisadetta", icon: <CloudSnow className={`${iconClass} text-blue-100`} /> };
  if (code === 77) return { label: "Lumijyväsiä", icon: <CloudSnow className={`${iconClass} text-blue-200`} /> };
  if (code === 80 || code === 81 || code === 82) return { label: "Sadekuuroja", icon: <CloudRain className={`${iconClass} text-blue-400`} /> };
  if (code === 85 || code === 86) return { label: "Lumikuuroja", icon: <CloudSnow className={`${iconClass} text-blue-200`} /> };
  if (code === 95) return { label: "Ukkosmyrsky", icon: <CloudLightning className={`${iconClass} text-yellow-400`} /> };
  if (code === 96 || code === 99) return { label: "Ukkosmyrsky + rae", icon: <CloudLightning className={`${iconClass} text-yellow-400`} /> };
  return { label: "Tuntematon", icon: <Cloud className={`${iconClass} text-gray-400`} /> };
}



/* Category menu with a highlight that slides to the selected item */
function CategoryList({
  title,
  items,
  selected,
  onSelect,
}: {
  title: string;
  items: { name: string; emoji: string }[];
  selected: string;
  onSelect: (name: string) => void;
}) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ top: number; height: number } | null>(null);

  useEffect(() => {
    const update = () => {
      const el = refs.current[selected];
      if (el) setPill({ top: el.offsetTop, height: el.offsetHeight });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [selected]);

  return (
    <div className="bg-gray-900 border border-gray-700 rounded-lg p-3">
      <h3 className="text-base lg:text-sm font-semibold text-gray-300 mb-3 uppercase tracking-wide">{title}</h3>
      <div className="relative flex flex-col gap-1">
        {pill && (
          <span
            aria-hidden
            className="absolute left-0 right-0 rounded-md bg-blue-500 shadow-[0_0_20px_-6px_rgba(59,130,246,0.9)]
              transition-[top,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ top: pill.top, height: pill.height }}
          />
        )}
        {items.map((cat) => {
          const active = selected === cat.name;
          return (
            <button
              key={cat.name}
              ref={(el) => {
                refs.current[cat.name] = el;
              }}
              type="button"
              onClick={() => onSelect(cat.name)}
              aria-current={active ? "true" : undefined}
              className={`relative z-10 text-left px-3 py-2.5 lg:py-2 rounded-md text-base lg:text-sm cursor-pointer transition duration-200
                ${active ? `text-white ${pill ? "" : "bg-blue-500"}` : "text-gray-300 hover:bg-gray-800 hover:translate-x-1"}`}
            >
              {cat.emoji} {cat.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* HV message for the weather, by the day's max temperature */
function hvMessage(maxTemp: number): { text: string; color: string } | null {
  if (maxTemp < -30) return null;
  if (maxTemp <= -20) return { text: "HV:n vodkat ja viinit jäätyy", color: "text-blue-400" };
  if (maxTemp <= -10) return { text: "HV:n öölit jäätyy", color: "text-blue-400" };
  if (maxTemp <= -5) return { text: "HV nukkuu syvästi", color: "text-red-400" };
  if (maxTemp <= 5) return { text: "HV vaipuu uneen", color: "text-blue-400" };
  if (maxTemp <= 10) return { text: "HV heräilee", color: "text-lime-400" };
  if (maxTemp <= 15) return { text: "HV on hereillä! Ölit esiin ja grillaamaan!", color: "text-green-400" };
  if (maxTemp <= 20) return { text: "AURINKO VALAISEE HV:N! Grillijuhlat HV ja Pilvijärvelle!", color: "text-red-400" };
  if (maxTemp <= 25) return { text: "HV SUMMER MODE ACTIVATED. Grilli kuumenee, juomat kylmenee, Pilvijärvi tärähtää!", color: "text-red-400" };
  if (maxTemp <= 27) return { text: "KESÄN EEPPISIN HV-ILTA LÄHESTYY, OLETKO VALMIS?!", color: "text-red-400" };
  if (maxTemp <= 30) return { text: "AURINKO RÄJÄYTTÄÄ HV:N KESÄTUNNELMAN!!! Massiiviset grilli-megabileet HV:llä ja Pilvijärvellä!!!", color: "text-red-400" };
  return { text: "Elollinen toiminta HV:lla on pysähtynyt. Vierailua ei suositella", color: "text-red-400" };
}

export default function Home() {
  {/* List card viewmode */}
  const [viewMode, setViewMode] = useState<"cards" | "list">("cards");
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);

{/* Bookmarks url copy */}
  const textToBeCopied = "chrome://bookmarks";
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(textToBeCopied);
    setCopied(true);

    setTimeout(() => setCopied(false), 1500);
  };


  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await fetch(
          "https://api.open-meteo.com/v1/forecast?latitude=60.3309&longitude=25.0732&daily=temperature_2m_max,temperature_2m_min,weather_code&timezone=auto"
        );
        const data = await response.json();
        setWeatherData(data);
      } catch (error) {
        console.error("Error fetching weather data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  {/* Category Usestates */}
  const [selectedGameCategory, setSelectedGameCategory] = useState(
    gameCategories[0]?.name || ""
  );

  const [selectedCategory, setSelectedCategory] = useState(
    siteCategories[0]?.name || ""
  );

  {/* Every site and game in one list, without duplicates (used by favorites + random) */}
  const allSites = useMemo(() => {
    const seen = new Map<string, Site>();
    const add = (s: Site) => { if (!seen.has(s.url)) seen.set(s.url, s); };
    gameCategories.forEach((c) => c.games.forEach(add));
    siteCategories.forEach((c) => {
      c.sites.forEach(add);
      c.subsection?.forEach((sub) => sub.sites.forEach(add));
    });
    return Array.from(seen.values());
  }, []);

  {/* Search: every category at once. A site must match the text and all chosen tags */}
  const query = searchQuery.trim().toLowerCase();
  const searching = query !== "" || selectedTags.length > 0;
  const matchesQuery = (item: { name: string; description: string }) =>
    item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query);
  const foundSites = searching ? allSites.filter((s) => matchesQuery(s) && selectedTags.every((t) => s[t])) : [];
  const foundTools = query && selectedTags.length === 0 ? consoleTools.filter(matchesQuery) : [];

  const toggleTag = (tag: Tag) =>
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  const clearSearch = () => {
    setSearchQuery("");
    setSelectedTags([]);
  };

  {/* Favorites, saved in this browser */}
  const FAVORITES_KEY = "parpanet-favorites";
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      // Migrate pre-/parpanet/ relative favorite URLs saved in localStorage
      if (saved) setFavorites(JSON.parse(saved).map((u: string) => (u.startsWith("/") && !u.startsWith("/parpanet/") ? `/parpanet${u}` : u)));
    } catch {
      // storage unavailable (private mode etc.) – favorites just won't persist
    }
  }, []);

  const toggleFavorite = (url: string) => {
    setFavorites((prev) => {
      const next = prev.includes(url) ? prev.filter((u) => u !== url) : [...prev, url];
      try {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const favoriteSites = favorites
    .map((url) => allSites.find((s) => s.url === url))
    .filter((s): s is Site => Boolean(s));

  {/* Random site */}
  const [randomPicksOnly, setRandomPicksOnly] = useState(false);
  const [lastRandom, setLastRandom] = useState<Site | null>(null);

  const openRandomSite = () => {
    const pool = randomPicksOnly ? allSites.filter((s) => s.parpanetPick) : allSites;
    if (pool.length === 0) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setLastRandom(pick);
    window.open(pick.url, "_blank", "noopener,noreferrer");
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top;
    if (top < 60 || top > window.innerHeight * 0.5) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_26rem] gap-10">

        {/* ================= LEFT: search, favorites, all sites and games ================= */}
        <main className="min-w-0">
{/* Website Section with Sidebar */}
<section className="pb-10">
  <div className="mb-8 bg-gray-950/50 border border-gray-700 rounded-lg p-3 sm:p-4">
  <section className="w-full flex flex-wrap items-center gap-3 sm:gap-4">
    <div className="basis-full sm:basis-0 sm:flex-1 relative">
      <input
        type="text"
        aria-label="Hae sivuja ja pelejä"
        placeholder="Hae sivuja ja pelejä..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        onKeyDown={(e) => { if (e.key === "Escape") clearSearch(); }}
        className="w-full px-3 pr-10 py-2.5 sm:py-2 rounded-md bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:shadow-[0_0_24px_-6px_rgba(59,130,246,0.8)] transition duration-300 text-base"
      />
      {/* Search icon on the right */}
      <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
        <Search size={16} color="#949494" />
      </div>
    </div>
    <button
      type="button"
      onClick={openRandomSite}
      title={randomPicksOnly ? "Avaa satunnainen Parpanet Pick" : "Avaa satunnainen sivu"}
      className="group flex flex-1 sm:flex-none justify-center items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-md text-base transition duration-200 cursor-pointer whitespace-nowrap hover:-translate-y-0.5 hover:shadow-[0_8px_20px_-8px_rgba(147,51,234,0.9)] active:scale-95"
    >
      <span className="inline-block transition-transform duration-500 group-hover:rotate-[360deg]">🎲</span>
      <span>Satunnainen</span>
    </button>
    <div className="flex-1 sm:flex-none">
      <select
        aria-label="Näkymä"
        value={viewMode}
        onChange={(e) => setViewMode(e.target.value as "cards" | "list")}
        className="w-full sm:w-auto bg-gray-900 border border-gray-700 text-white px-3 sm:px-4 py-2 outline-none focus-visible:border-blue-400 rounded-md cursor-pointer"
      >
        <option value="cards">Oletus</option>
        <option value="list">Kompakti</option>
      </select>
    </div>
  </section>

  {/* Random options + last pick */}
  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-400">
    <div role="group" aria-label="Suodata tageilla" className="flex flex-wrap gap-2 sm:mr-auto">
      {TAGS.map((t) => {
        const active = selectedTags.includes(t.key);
        return (
          <button
            key={t.key}
            type="button"
            aria-pressed={active}
            onClick={() => toggleTag(t.key)}
            className={`px-3 py-1.5 sm:py-1 rounded-md border font-semibold cursor-pointer transition duration-200 ${t.color}
              ${active ? "bg-gray-700 border-current" : "bg-gray-800 border-gray-700 hover:border-gray-500"}`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
    {lastRandom && (
      <span>
        Arvottiin:{" "}
        <a href={lastRandom.url} target="_blank" rel="noopener noreferrer" className="text-purple-300 hover:underline">
          {lastRandom.name}
        </a>
      </span>
    )}
    <label className="flex items-center gap-2 py-1 cursor-pointer select-none">
      <input
        type="checkbox"
        checked={randomPicksOnly}
        onChange={(e) => setRandomPicksOnly(e.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className={`grid place-items-center w-5 h-5 rounded border text-gray-900 peer-focus-visible:ring-2 peer-focus-visible:ring-blue-400
          ${randomPicksOnly ? "bg-yellow-400 border-yellow-400" : "bg-gray-800 border-gray-600"}`}
      >
        {randomPicksOnly && <Check size={14} strokeWidth={3} />}
      </span>
      <span>Arvo vain <span className="text-yellow-400">★ Parpanet Pickejä</span></span>
    </label>
  </div>

  {/* Search results, open downwards inside the same box */}
  <div className={`grid transition-[grid-template-rows] duration-300 ${searching ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
    <div className="min-h-0 overflow-hidden">
      {searching && (
        <div className="mt-4 pt-3 border-t border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <p role="status" className="text-sm text-gray-400">
              {foundSites.length + foundTools.length === 0 ? "Ei tuloksia" : `Tuloksia: ${foundSites.length + foundTools.length}`}
            </p>
            <button type="button" onClick={clearSearch} className="flex items-center gap-1 text-sm text-gray-300 hover:text-white cursor-pointer">
              <X size={14} /> Tyhjennä
            </button>
          </div>
          <div className="max-h-[65vh] overflow-y-auto overflow-x-hidden p-2 -m-2">
            <SiteList sites={foundSites} viewMode={viewMode} favorites={favorites} onToggleFavorite={toggleFavorite} />
            {foundTools.length > 0 && (
              <div className="grid grid-cols-1 gap-3 mt-3">
                {foundTools.map((tool, i) => <ConsoleToolCard key={tool.name} tool={tool} index={i} />)}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  </div>
  </div>

  {/* ParpaGames */}
  <section className="max-w-7xl mx-auto mb-10">
    <div className="flex items-baseline justify-between gap-4 mb-4">
      <h2 className="text-xl sm:text-2xl font-bold text-white">ParpaGames 🕹️</h2>
      <a href="/parpagames/" className="text-sm text-blue-400 hover:text-blue-300 whitespace-nowrap">Kaikki {parpaGames.length} peliä →</a>
    </div>
    <ul className="grid grid-cols-2 lg:grid-cols-5 gap-3">
      {parpaGames.slice(0, 5).map((game, i) => (
        <li key={game.url} className={i === 4 ? "hidden lg:block" : ""}>
          <ParpaGameCard game={game} small />
        </li>
      ))}
    </ul>
  </section>

  {/* Favorites */}
  <div className="max-w-7xl mx-auto mb-8">
    <h2 className="text-xl sm:text-2xl font-bold mb-4 text-white">
      <span className="text-yellow-400">★</span> Suosikit
    </h2>
    {favoriteSites.length === 0 ? (
      <p className="text-sm text-gray-400 bg-gray-800/50 border border-dashed border-gray-700 rounded-md px-4 py-3">
        Ei vielä suosikkeja. Suosikit tallentuvat tähän selaimeen.
      </p>
    ) : (
      <SiteList sites={favoriteSites} viewMode="cards" favorites={favorites} onToggleFavorite={toggleFavorite} />
    )}
  </div>

  <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
    {/* Sidebar: both category menus, follows you down the page */}
    <div className="w-full lg:w-56 shrink-0">
      <div className="lg:sticky lg:top-20 flex flex-col gap-4 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
        <CategoryList
          title="Sivustot 🌐"
          items={siteCategories}
          selected={selectedCategory}
          onSelect={(name) => {
            setSelectedCategory(name);
            scrollToSection("sivustot");
          }}
        />
        <CategoryList
          title="Pelit 🎮"
          items={gameCategories}
          selected={selectedGameCategory}
          onSelect={(name) => {
            setSelectedGameCategory(name);
            scrollToSection("pelit");
          }}
        />
      </div>
    </div>

    {/* Content */}
    <div className="flex-1 min-w-0">
      <div id="sivustot" className="scroll-mt-24">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-white">
          Sivustot 🌐
        </h2>

      {siteCategories
        .filter((c) => c.name === selectedCategory)
        .map((category) => (
            <div key={category.name}>
              <SiteList sites={category.sites} viewMode={viewMode} favorites={favorites} onToggleFavorite={toggleFavorite} />

              {/* Subsections */}
              {category.subsection?.map((sub) => (
                <div key={sub.name} className="mt-6">
                  <h4 className="text-lg sm:text-base font-semibold text-blue-400 mb-2">
                    {sub.name}
                  </h4>
                  <SiteList sites={sub.sites} viewMode={viewMode} favorites={favorites} onToggleFavorite={toggleFavorite} />
                </div>
              ))}

              {/* Copy-paste console tools */}
              {category.name === "Työkalut" && (
                <div className="mt-6">
                  <h4 className="text-lg sm:text-base font-semibold text-blue-400 mb-2">
                    Kopioi ja liitä 🧪
                  </h4>
                  <div className="grid grid-cols-1 gap-3">
                    {consoleTools.map((tool, i) => (
                      <ConsoleToolCard key={tool.name} tool={tool} index={i} />
                    ))}
                  </div>
                </div>
              )}
            </div>
        ))}
      </div>

      <div id="pelit" className="scroll-mt-24 mt-14">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-white">
          Pelit 🎮
        </h2>

      {gameCategories
        .filter((c) => c.name === selectedGameCategory)
        .map((category) => (
          <SiteList key={category.name} sites={category.games} viewMode={viewMode} favorites={favorites} onToggleFavorite={toggleFavorite} />
        ))}
      </div>
    </div>
  </div>
</section>
        </main>

        {/* ================= RIGHT: news & everything else ================= */}
        <aside className="min-w-0 flex flex-col gap-10">

          {/* Quick links */}
          <div className="grid grid-cols-4 gap-3 fade-up" style={{ animationDelay: "0ms" }}>
            <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" title="YouTube">
              <img src="/parpanet/youtube-logo.png" alt="YouTube" className="w-full h-14 object-contain p-2 rounded-xl bg-gray-800 border border-gray-700 hover:border-blue-500 hover:bg-[#243041] transition duration-300" />
            </a>
            <a href="https://crazygames.com" target="_blank" rel="noopener noreferrer" title="CrazyGames">
              <img src="/parpanet/crazygames-logo.png" alt="CrazyGames" className="w-full h-14 object-contain p-1 rounded-xl bg-gray-800 border border-gray-700 hover:border-blue-500 hover:bg-[#243041] transition duration-300" />
            </a>
            <a href="https://reddit.com" target="_blank" rel="noopener noreferrer" title="Reddit">
              <img src="/parpanet/reddit-logo.png" alt="Reddit" className="w-full h-14 object-contain p-1 rounded-xl bg-gray-800 border border-gray-700 hover:border-blue-500 hover:bg-[#243041] transition duration-300" />
            </a>
            <a href="https://wikipedia.org" target="_blank" rel="noopener noreferrer" title="Wikipedia">
              <img src="/parpanet/wikipedia-logo.png" alt="Wikipedia" className="w-full h-14 object-contain p-2 rounded-xl bg-gray-800 border border-gray-700 hover:border-blue-500 hover:bg-[#243041] transition duration-300" />
            </a>
          </div>

          {/* News */}
          <section className="fade-up" style={{ animationDelay: "90ms" }}>
            <h2 className="text-2xl font-bold mb-5 text-white flex items-center gap-2">
              <span className="inline-block w-1.5 h-6 bg-blue-500 rounded-full" />
              Uutiset
            </h2>
            <div className="relative">
              <div className="max-h-[480px] overflow-y-auto">
                  <div className="flex flex-col gap-3">
                    {news.map((item, index) => (
                      <div key={item.title} style={{ animationDelay: `${Math.min(index, 10) * 70}ms` }} className="fade-up group flex gap-3 bg-gray-800 border border-gray-700 rounded-xl p-3 hover:border-blue-500 hover:bg-[#243041] transition duration-300 items-center">
                        <img
                          src={item.image || "/parpanet/exclamation.png"}
                          alt={item.title}
                          className={item.image ? "w-20 object-cover shrink-0 self-stretch rounded" : "w-14 h-14 object-contain shrink-0 self-center mx-1"}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            {item.tag && <span className="text-[10px] uppercase tracking-wider font-semibold text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full">{item.tag}</span>}
                            {index === 0 && <span className="text-[10px] uppercase tracking-wider font-semibold text-yellow-400 bg-yellow-500/10 px-2 py-0.5 rounded-full">Uusin</span>}
                          </div>
                          <h3 className="text-md font-bold text-white group-hover:text-blue-300 transition-colors line-clamp-2">{item.title}</h3>
                          {item.content && (
                            <p className="text-sm text-gray-400 mt-1 break-words">
                              {item.content.split(/(\[[^\]]+\]\([^)]+\)|https?:\/\/[^\s]+)/g).map((part, i) => {
                                const mdLink = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
                                if (mdLink) {
                                  return <a key={i} href={mdLink[2]} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline" onClick={(e) => e.stopPropagation()}>{mdLink[1]}</a>
                                } else if (/^https?:\/\//.test(part)) {
                                  return <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline break-all" onClick={(e) => e.stopPropagation()}>{part}</a>
                                }
                                return part
                              })}
                            </p>
                          )}
                          <p className="text-[11px] text-gray-500 mt-2">{new Date(item.date).toLocaleDateString("fi-FI", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" })}</p>
                        </div>
                      </div>
                    ))}
                  </div>
              </div>
            </div>
          </section>

          {/* Featured */}
          <section className="fade-up" style={{ animationDelay: "180ms" }}>
            <h2 className="text-2xl font-bold mb-5 text-white">
              <span className="text-yellow-400">★</span> Featured
            </h2>
            <div className="flex flex-col gap-3">
              {featured.map((site) => (
                <a key={site.name} href={site.url} target="_blank" rel="noopener noreferrer"
                  className="group flex bg-gray-800 border border-gray-700 rounded-xl overflow-hidden hover:border-yellow-400 hover:-translate-y-1 hover:shadow-[0_12px_28px_-12px_#ecbe48] transition duration-300">
                  <img
                    src={site.image || "https://images.stockcake.com/public/4/d/9/4d91db49-2b1c-4747-9b75-9036e822d156/intense-gaming-session-stockcake.jpg"}
                    alt={site.name} className="w-32 h-24 object-cover shrink-0 mr-4 transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="flex-1 min-w-0 py-3 pr-4 flex flex-col justify-center">
                    <h4 className="text-md font-bold text-white group-hover:text-yellow-300 transition-colors">{site.name}</h4>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-2">{site.description}</p>
                    <p className="text-xs text-yellow-400 mt-2">★ {site.rating} · Parpanet rating</p>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {/* Weather */}
          <section className="fade-up" style={{ animationDelay: "270ms" }}>
            <div className="flex items-center mb-5">
              <h2 className="text-2xl font-bold text-white">Rekolan sää - 7pv</h2>
              <Sun size={26} color="#ebcf34" className="ml-2" />
            </div>
            {loading ? (
              <p className="text-gray-400">Loading weather data...</p>
            ) : weatherData ? (
              <div className="flex flex-col gap-2">
                {weatherData.daily.time.map((date, index) => {
                  const maxTemp = weatherData.daily.temperature_2m_max[index];
                  const minTemp = weatherData.daily.temperature_2m_min[index];
                  const { label, icon } = getWeatherInfo(weatherData.daily.weather_code[index]);
                  const hv = hvMessage(Math.round(maxTemp));
                  const dateObj = new Date(date);
                  const dayName = dateObj.toLocaleDateString("en-US", { weekday: "short" });
                  const monthDay = dateObj.toLocaleDateString("en-US", { month: "short", day: "numeric" });

                  return (
                    <div key={date} style={{ animationDelay: `${index * 60}ms` }} className="slide-in bg-gray-800 rounded-lg border border-gray-700 px-4 py-3 hover:border-blue-400 hover:-translate-x-1 transition duration-300">
                      <div className="flex items-center gap-3">
                        <div className="w-14 shrink-0">
                          <p className="font-semibold text-white">{dayName}</p>
                          <p className="text-xs text-gray-400">{monthDay}</p>
                        </div>
                        <div className="shrink-0 [&>svg]:m-0 [&>svg]:w-7 [&>svg]:h-7">{icon}</div>
                        <p className="text-base leading-tight text-gray-200 flex-1 min-w-0">{label}</p>
                        <p className="flex items-baseline whitespace-nowrap font-bold tabular-nums">
                          <span title="Ylin" className="w-12 text-right text-2xl text-red-300">{Math.round(maxTemp)}°</span>
                          <span title="Alin" className="w-12 text-right text-lg text-blue-300">{Math.round(minTemp)}°</span>
                        </p>
                      </div>
                      {hv && <p className={`text-sm font-semibold text-center mt-2 ${hv.color}`}>{hv.text}</p>}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-400">Unable to load weather data</p>
            )}
          </section>

          {/* Trains */}
          <section className="fade-up" style={{ animationDelay: "360ms" }}>
            <div className="flex items-baseline justify-between mb-5">
              <h2 className="text-2xl font-bold text-white">Junat Rekolasta 🚂</h2>
              <a href="/parpanet/junat/" className="text-sm text-blue-400 hover:text-blue-300">Kaikki asemat →</a>
            </div>
            <TrainDepartures defaultStation="RKL" limit={5} compact />
          </section>

          {/* Auroras */}
          <section className="fade-up" style={{ animationDelay: "450ms" }}>
            <h2 className="text-2xl font-bold text-white mb-5">Revontulet 🌌</h2>
            <RevontuletWidget />
          </section>

          {/* Weather cams */}
          <section className="flex flex-col gap-5 fade-up" style={{ animationDelay: "540ms" }}>
            <div className="flex items-baseline justify-between">
              <h2 className="text-2xl font-bold text-white">Kelikamerat</h2>
              <a href="/parpanet/kelikamerat/" className="text-sm text-blue-400 hover:text-blue-300">Parpanet surveillance center →</a>
            </div>
            <div>
              <p className="text-sm text-gray-300 mb-2">Kehä III Biltema, Suutarila</p>
              <img className="w-full rounded transition-transform duration-500 hover:scale-[1.02]" src="https://weathercam.digitraffic.fi/C0157900.jpg" alt="Kelicam" loading="lazy" />
            </div>
            <div>
              <p className="text-sm text-gray-300 mb-2">Lahdenväylä, Kehä III</p>
              <img className="w-full rounded transition-transform duration-500 hover:scale-[1.02]" src="https://weathercam.digitraffic.fi/C0158101.jpg" alt="Kelicam" loading="lazy" />
            </div>
            <div>
              <p className="text-sm text-gray-300 mb-2">Erottajan aukio, Klaus Hotel Webcam</p>
              <div className="w-full aspect-video">
                <iframe
                  className="w-full h-full rounded-lg"
                  src="https://balticlivecam.com/cameras/finland/helsinki/helsinki-view-klaus-k-hotel/"
                  title="Erottajan aukio, Klaus Hotel Webcam"
                  loading="lazy"
                />
              </div>
            </div>
          </section>

          {/* Bookmarks */}
          <section className="hidden sm:block fade-up" style={{ animationDelay: "630ms" }}>
            <div className="p-5 bg-gray-800 rounded-lg flex flex-col items-center gap-4">
              <h2 className="text-white text-xl font-semibold text-center">Lataa parpanetin kirjanmerkkipaketti</h2>
              <div className="flex flex-col gap-3 w-full">
                <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 flex gap-4 items-start">
                  <span className="text-blue-400 font-bold text-xl shrink-0">1</span>
                  <div>
                    <p className="text-white font-semibold mb-1">Lataa tiedosto</p>
                    <p className="text-gray-400 text-sm">Klikkaa nappia alla, niin <code className="bg-gray-700 px-1 rounded">.html</code> tiedosto latautuu.</p>
                  </div>
                </div>
                <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 flex gap-4 items-start">
                  <span className="text-blue-400 font-bold text-xl shrink-0">2</span>
                  <div>
                    <p className="text-white font-semibold mb-1">Avaa kirjanmerkit</p>
                    <p className="text-gray-400 text-sm"><span className="text-white font-semibold">Chrome/Brave:</span> Mene osoitteeseen{" "}
                      <span
                        onClick={copyToClipboard}
                        className="inline-flex items-center gap-1 mr-1 bg-blue-600 text-white text-xs px-2 py-0.5 rounded font-mono cursor-pointer whitespace-nowrap"
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        chrome://bookmarks
                      </span>
                      → kolmen pisteen valikko → <span className="text-white font-semibold">Import bookmarks</span></p>
                    <p className="text-gray-400 text-sm mt-2"><span className="text-white font-semibold">Firefox:</span> Bookmarks → Manage bookmarks → Import and Backup → <span className="text-white font-semibold">Import from HTML</span></p>
                  </div>
                </div>
                <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 flex gap-4 items-start">
                  <span className="text-blue-400 font-bold text-xl shrink-0">3</span>
                  <div>
                    <p className="text-white font-semibold mb-1">Valitse tiedosto</p>
                    <p className="text-gray-400 text-sm">Valitse ladattu <code className="bg-gray-700 px-1 rounded">.html</code> tiedosto.</p>
                  </div>
                </div>
              </div>
              <a
                href="/parpanet/bookmarks.html"
                download="parpanet-bookmarks.html"
                className="text-white text-lg font-semibold w-full text-center bg-blue-600 hover:bg-blue-700 p-3 rounded-xl transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_-10px_rgba(37,99,235,0.9)] active:scale-[0.98]"
              >
                📥 Lataa kirjanmerkit
              </a>
            </div>
          </section>
        </aside>

      </div>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-gray-800 bg-gray-800">
        <div className="max-w-6xl mx-auto text-center text-gray-400">
          <p>ᶻ 𝘇 𐰁  ✎𓂃Parpanet ᶻ 𝘇 𐰁</p>
        </div>
      </footer>
    </div>
  );
}

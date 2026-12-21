import { NextResponse } from "next/server";

// Aurora (revontulet) activity from NOAA's Space Weather Prediction Center.
// Fetched on the server so the browser doesn't have to deal with CORS,
// and cached for 10 minutes so we don't hammer NOAA.

const CURRENT_URL = "https://services.swpc.noaa.gov/json/planetary_k_index_1m.json";
const FORECAST_URL = "https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json";

export const revalidate = 600;

type ForecastPoint = { time: string; kp: number; kind: string };

function toIso(timeTag: string): string {
  // NOAA times are UTC but sometimes come without a "Z" (e.g. "2026-11-04 12:00:00")
  const t = timeTag.trim().replace(" ", "T");
  return /[zZ]|[+-]\d\d:?\d\d$/.test(t) ? t : `${t}Z`;
}

// The forecast product has been published both as an array of arrays with a
// header row, and as an array of objects. Handle both.
function parseForecast(raw: unknown): ForecastPoint[] {
  if (!Array.isArray(raw) || raw.length === 0) return [];

  if (Array.isArray(raw[0])) {
    const header = (raw[0] as unknown[]).map((h) => String(h).toLowerCase());
    const iTime = header.indexOf("time_tag");
    const iKp = header.indexOf("kp");
    const iKind = header.indexOf("observed");
    if (iTime < 0 || iKp < 0) return [];
    return (raw.slice(1) as unknown[][])
      .map((row) => ({
        time: toIso(String(row[iTime])),
        kp: Number(row[iKp]),
        kind: iKind >= 0 ? String(row[iKind]) : "predicted",
      }))
      .filter((p) => Number.isFinite(p.kp));
  }

  return (raw as Record<string, unknown>[])
    .map((row) => ({
      time: toIso(String(row.time_tag ?? "")),
      kp: Number(row.kp ?? row.kp_index),
      kind: String(row.observed ?? "predicted"),
    }))
    .filter((p) => Number.isFinite(p.kp) && p.time !== "Z");
}

async function getJson(url: string): Promise<unknown> {
  const res = await fetch(url, {
    headers: { "User-Agent": "ParpanetPlayground (parpanet.vercel.app)" },
    next: { revalidate },
  });
  if (!res.ok) throw new Error(`${url} -> ${res.status}`);
  return res.json();
}

export async function GET() {
  const [currentRes, forecastRes] = await Promise.allSettled([getJson(CURRENT_URL), getJson(FORECAST_URL)]);

  // Current Kp (1-minute estimate) – take the latest entry
  let current: { kp: number; time: string } | null = null;
  if (currentRes.status === "fulfilled" && Array.isArray(currentRes.value) && currentRes.value.length > 0) {
    const last = currentRes.value[currentRes.value.length - 1] as Record<string, unknown>;
    const kp = Number(last.estimated_kp ?? last.kp_index ?? last.kp);
    if (Number.isFinite(kp)) current = { kp, time: toIso(String(last.time_tag)) };
  }

  // Forecast: 3-hour blocks from now until 24h ahead
  let next24h: ForecastPoint[] = [];
  if (forecastRes.status === "fulfilled") {
    const now = Date.now();
    next24h = parseForecast(forecastRes.value).filter((p) => {
      const t = new Date(p.time).getTime();
      return t + 3 * 3600_000 > now && t < now + 24 * 3600_000;
    });
  }

  if (!current && next24h.length === 0) {
    return NextResponse.json({ error: "Revontulidataa ei saatu juuri nyt" }, { status: 502 });
  }

  const maxNext24h = next24h.length ? Math.max(...next24h.map((p) => p.kp)) : null;

  return NextResponse.json({ current, maxNext24h, next24h });
}

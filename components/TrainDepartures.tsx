"use client";

import { useCallback, useEffect, useState } from "react";

type Departure = {
  id: string;
  line: string;
  commuter: boolean;
  destination: string;
  towardHelsinki: boolean;
  track: string | null;
  scheduledTime: string;
  time: string;
  delayMinutes: number;
  cancelled: boolean;
};

type Board = { station: string; stationName: string; updated: string; departures: Departure[] };

export const STATIONS = [
  { code: "RKL", name: "Rekola" },
  { code: "KVY", name: "Koivukylä" },
  { code: "HKH", name: "Hiekkaharju" },
  { code: "TKL", name: "Tikkurila" },
  { code: "PSL", name: "Pasila" },
  { code: "HKI", name: "Helsinki" },
];

type Direction = "all" | "toHki" | "fromHki";

const LINE_COLORS: Record<string, string> = {
  I: "bg-rose-600", P: "bg-rose-600",
  K: "bg-purple-600", N: "bg-purple-600", R: "bg-purple-600", D: "bg-purple-600", T: "bg-purple-600", H: "bg-purple-600", Z: "bg-purple-600", G: "bg-purple-600",
  A: "bg-blue-600", E: "bg-blue-600", L: "bg-blue-600", U: "bg-blue-600", Y: "bg-blue-600", X: "bg-blue-600",
};

function hhmm(iso: string) {
  return new Date(iso).toLocaleTimeString("fi-FI", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Helsinki" });
}

function minutesUntil(iso: string, now: number) {
  return Math.round((new Date(iso).getTime() - now) / 60000);
}

export default function TrainDepartures({
  defaultStation = "RKL",
  limit = 15,
  compact = false,
}: {
  defaultStation?: string;
  limit?: number;
  compact?: boolean;
}) {
  const [station, setStation] = useState(defaultStation);
  const [direction, setDirection] = useState<Direction>("all");
  const [board, setBoard] = useState<Board | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [now, setNow] = useState(() => Date.now());

  const load = useCallback(() => {
    fetch(`/parpanet/api/junat/?station=${station}&limit=${compact ? limit : 30}`)
      .then(async (r) => {
        const d = await r.json();
        if (!r.ok) throw new Error(d.error || "Virhe");
        return d as Board;
      })
      .then((d) => {
        setBoard(d);
        setError(null);
      })
      .catch((e: Error) => setError(e.message));
  }, [station, compact, limit]);

  useEffect(() => {
    setBoard(null);
    load();
    const refresh = setInterval(load, 30_000);
    const tick = setInterval(() => setNow(Date.now()), 15_000);
    return () => {
      clearInterval(refresh);
      clearInterval(tick);
    };
  }, [load]);

  const departures = (board?.departures ?? [])
    .filter((d) => direction === "all" || (direction === "toHki" ? d.towardHelsinki : !d.towardHelsinki))
    .slice(0, limit);

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
      {/* Controls */}
      {!compact && (
        <div className="p-4 border-b border-gray-700 flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {STATIONS.map((s) => (
              <button
                key={s.code}
                onClick={() => setStation(s.code)}
                className={`px-3 py-1.5 rounded-md text-sm transition-colors cursor-pointer
                  ${station === s.code ? "bg-blue-500 text-white" : "bg-gray-900 text-gray-300 hover:bg-gray-700"}`}
              >
                {s.name}
              </button>
            ))}
          </div>
          {station !== "HKI" && (
            <div className="flex flex-wrap gap-2 text-sm">
              {([
                ["all", "Kaikki"],
                ["toHki", "Helsinkiin päin"],
                ["fromHki", "Pois Helsingistä"],
              ] as [Direction, string][]).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setDirection(key)}
                  className={`px-3 py-1 rounded-full border transition-colors cursor-pointer
                    ${direction === key ? "border-blue-400 text-blue-300 bg-blue-500/10" : "border-gray-600 text-gray-400 hover:text-white"}`}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Header row */}
      <div className="grid grid-cols-[3.5rem_1fr_auto_auto] sm:grid-cols-[4rem_1fr_4rem_6rem] gap-3 px-4 py-2 text-[11px] uppercase tracking-wide text-gray-400 bg-gray-900/40">
        <span>Juna</span>
        <span>Määränpää</span>
        <span className="text-center">Raide</span>
        <span className="text-right">Lähtee</span>
      </div>

      {/* Rows */}
      {error && !board ? (
        <p className="px-4 py-6 text-sm text-gray-400">Junatietoja ei saatu ladattua ({error}).</p>
      ) : !board ? (
        <div className="p-4 flex flex-col gap-2">
          {[...Array(compact ? limit : 6)].map((_, i) => (
            <div key={i} className="animate-pulse h-8 bg-gray-700/60 rounded" />
          ))}
        </div>
      ) : departures.length === 0 ? (
        <p className="px-4 py-6 text-sm text-gray-400">Ei lähteviä junia lähiaikoina.</p>
      ) : (
        <ul className="divide-y divide-gray-700/70">
          {departures.map((d) => {
            const mins = minutesUntil(d.time, now);
            const late = d.delayMinutes >= 2;
            return (
              <li
                key={d.id}
                className={`grid grid-cols-[3.5rem_1fr_auto_auto] sm:grid-cols-[4rem_1fr_4rem_6rem] gap-3 items-center px-4 py-2.5 ${d.cancelled ? "opacity-60" : ""}`}
              >
                <span
                  className={`inline-flex items-center justify-center h-8 rounded-md font-bold text-white text-sm
                    ${d.commuter ? `w-8 ${LINE_COLORS[d.line] || "bg-gray-600"}` : "px-1.5 text-[11px] bg-gray-600"}`}
                >
                  {d.line}
                </span>
                <span className="min-w-0">
                  <span className={`block truncate font-semibold ${d.cancelled ? "line-through" : ""}`}>{d.destination}</span>
                  {d.cancelled && <span className="text-xs font-semibold text-red-400">Peruttu</span>}
                  {!d.cancelled && late && <span className="text-xs text-orange-300">Myöhässä {d.delayMinutes} min</span>}
                </span>
                <span className="text-center text-gray-300">{d.track ?? "–"}</span>
                <span className="text-right">
                  <span className={`block font-mono font-semibold ${late ? "text-orange-300" : "text-white"}`}>
                    {mins <= 0 ? "Nyt" : mins < 15 ? `${mins} min` : hhmm(d.time)}
                  </span>
                  {late && !d.cancelled && <span className="block text-[11px] text-gray-500 line-through">{hhmm(d.scheduledTime)}</span>}
                </span>
              </li>
            );
          })}
        </ul>
      )}

      <div className="px-4 py-2 text-[11px] text-gray-500 flex justify-between gap-2 bg-gray-900/40">
        <span>{board ? `${board.stationName} · päivitetty ${hhmm(board.updated)}` : " "}</span>
        <span>Lähde: Fintraffic / Digitraffic</span>
      </div>
    </div>
  );
}

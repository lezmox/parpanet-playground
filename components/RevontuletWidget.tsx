"use client";

import { useEffect, useState } from "react";

type ForecastPoint = { time: string; kp: number; kind: string };
type AuroraData = {
  current: { kp: number; time: string } | null;
  maxNext24h: number | null;
  next24h: ForecastPoint[];
};

// Rekola / Vantaa
const LAT = 60.3309;
const LON = 25.0732;

// What a given Kp means here in southern Finland
function verdict(kp: number): string {
  if (kp >= 6) return "Revontulimyrsky! Ulos katsomaan 📸";
  if (kp >= 5) return "Hyvät mahdollisuudet, mene pimeään paikkaan";
  if (kp >= 4) return "Voi näkyä pohjoistaivaalla pimeässä";
  if (kp >= 3) return "Lapissa näkyy, täällä tuskin";
  return "Ei revontulia etelässä";
}

function kpColor(kp: number): string {
  if (kp >= 5) return "text-green-400";
  if (kp >= 4) return "text-lime-300";
  if (kp >= 3) return "text-yellow-300";
  return "text-gray-300";
}

export default function RevontuletWidget() {
  const [data, setData] = useState<AuroraData | null>(null);
  const [error, setError] = useState(false);
  const [clouds, setClouds] = useState<number | null>(null);

  useEffect(() => {
    const load = () => {
      fetch("/parpanet/api/revontulet/")
        .then((r) => (r.ok ? r.json() : Promise.reject()))
        .then((d: AuroraData) => {
          setData(d);
          setError(false);
        })
        .catch(() => setError(true));
    };
    load();
    const id = setInterval(load, 10 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  // Average cloud cover tonight (21–03)
  useEffect(() => {
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&hourly=cloud_cover&forecast_days=2&timezone=Europe%2FHelsinki`)
      .then((r) => r.json())
      .then((d: { hourly?: { time: string[]; cloud_cover: number[] } }) => {
        if (!d.hourly) return;
        const pad = (n: number) => String(n).padStart(2, "0");
        const ymd = (dt: Date) => `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        const wanted = new Set([
          ...[21, 22, 23].map((h) => `${ymd(today)}T${pad(h)}:00`),
          ...[0, 1, 2, 3].map((h) => `${ymd(tomorrow)}T${pad(h)}:00`),
        ]);
        const values = d.hourly.time
          .map((t, i) => (wanted.has(t) ? d.hourly!.cloud_cover[i] : null))
          .filter((v): v is number => v !== null);
        if (values.length) setClouds(Math.round(values.reduce((a, b) => a + b, 0) / values.length));
      })
      .catch(() => {});
  }, []);

  if (error && !data) {
    return (
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-4 text-gray-400 text-sm">
        Revontulitietoja ei saatu ladattua.
      </div>
    );
  }

  if (!data) {
    return <div className="animate-pulse bg-gray-800 rounded-lg border border-gray-700 h-48" />;
  }

  const nowKp = data.current?.kp ?? null;
  const bestKp = Math.max(nowKp ?? 0, data.maxNext24h ?? 0);

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 p-4 hover:border-blue-400 transition-all duration-300">
      {/* Now */}
      <div className="flex items-center gap-4">
        <div className="text-center w-20 shrink-0">
          <p className="text-sm text-gray-400">Kp nyt</p>
          <p className={`text-4xl font-bold ${kpColor(nowKp ?? 0)}`}>{nowKp !== null ? nowKp.toFixed(1) : "–"}</p>
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-white">{verdict(bestKp)}</p>
          {clouds !== null && (
            <p className="text-sm text-gray-400 mt-1">Pilvisyys tänä yönä {clouds} %</p>
          )}
        </div>
      </div>

      {/* Next 24h, 3-hour blocks */}
      {data.next24h.length > 0 && (
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 mt-4">
          {data.next24h.slice(0, 8).map((p) => (
            <div key={p.time} className="bg-gray-900 rounded-md py-2 text-center">
              <p className="text-xs text-gray-400">
                {new Date(p.time).toLocaleTimeString("fi-FI", { hour: "2-digit", timeZone: "Europe/Helsinki" })}
              </p>
              <p className={`font-semibold ${kpColor(p.kp)}`}>{p.kp.toFixed(1)}</p>
            </div>
          ))}
        </div>
      )}

      <p className="text-xs text-gray-500 mt-3">
        Etelä-Suomessa näkyy yleensä kun Kp on 4+.{" "}
        <a href="https://www.ilmatieteenlaitos.fi/revontulet-ja-avaruussaa" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
          Ilmatieteen laitos
        </a>
      </p>
    </div>
  );
}

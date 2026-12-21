"use client";

import { useState, useEffect } from "react";

type Incident = {
  name: string;
  date: string;
  dead?: boolean; // shown in red with ☠︎
};

// All incidents – add new ones here
const incidents: Incident[] = [
  { name: "PALVELIJA", date: "2026-02-21T17:30:00" },
  { name: "JS", date: "2025-12-14T16:30:00" },
  { name: "ET", date: "2025-09-25T00:00:00", dead: true },
];

/* Analog clock face. Colors follow the site's gray/blue theme. */
function AnalogClock({ time }: { time: Date | null }) {
  const h = time ? time.getHours() % 12 : 10;
  const m = time ? time.getMinutes() : 10;
  const s = time ? time.getSeconds() : 0;

  const secondDeg = s * 6;
  const minuteDeg = m * 6 + s * 0.1;
  const hourDeg = h * 30 + m * 0.5;

  return (
    <svg viewBox="0 0 200 200" className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 drop-shadow-xl" role="img" aria-label="Kello">
      {/* Face */}
      <circle cx="100" cy="100" r="96" fill="#1f2937" stroke="#374151" strokeWidth="3" />
      <circle cx="100" cy="100" r="88" fill="none" stroke="#111827" strokeWidth="1" />

      {/* Minute and hour ticks */}
      {Array.from({ length: 60 }).map((_, i) => {
        const isHour = i % 5 === 0;
        return (
          <line
            key={i}
            x1="100"
            y1={isHour ? 12 : 14}
            x2="100"
            y2={isHour ? 26 : 19}
            stroke={isHour ? "#e5e7eb" : "#6b7280"}
            strokeWidth={isHour ? 3 : 1}
            strokeLinecap="round"
            transform={`rotate(${i * 6} 100 100)`}
          />
        );
      })}

      {/* Numbers */}
      {Array.from({ length: 12 }).map((_, i) => {
        const n = i === 0 ? 12 : i;
        const a = (i * 30 * Math.PI) / 180;
        return (
          <text
            key={n}
            x={100 + 62 * Math.sin(a)}
            y={100 - 62 * Math.cos(a)}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#d1d5db"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-geist-sans), sans-serif"
          >
            {n}
          </text>
        );
      })}

      {/* Hour hand */}
      <line x1="100" y1="112" x2="100" y2="54" stroke="#f3f4f6" strokeWidth="6" strokeLinecap="round" transform={`rotate(${hourDeg} 100 100)`} />
      {/* Minute hand */}
      <line x1="100" y1="114" x2="100" y2="30" stroke="#f3f4f6" strokeWidth="4" strokeLinecap="round" transform={`rotate(${minuteDeg} 100 100)`} />
      {/* Second hand */}
      <g transform={`rotate(${secondDeg} 100 100)`}>
        <line x1="100" y1="120" x2="100" y2="22" stroke="#60a5fa" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="100" cy="120" r="3.5" fill="#60a5fa" />
      </g>
      <circle cx="100" cy="100" r="5" fill="#60a5fa" />
      <circle cx="100" cy="100" r="2" fill="#1f2937" />
    </svg>
  );
}

function getDaysSince(date: string, now: Date): number {
  return Math.floor((now.getTime() - new Date(date).getTime()) / (1000 * 60 * 60 * 24));
}

export default function Kellotikittaa() {
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    // Set initial time after mount (prevents hydration error)
    setTime(new Date());
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const clock = time ? time.toLocaleTimeString("fi-FI", { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "--.--.--";
  const date = time ? time.toLocaleDateString("fi-FI", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) : " ";

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans px-4 pb-16">

      {/* Big ticking clock */}
      <section className="flex flex-col items-center pt-12 pb-10">
        <p className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-3">Kello tikittää ⏰</p>
        <div key={clock} className="tick-shake">
          <AnalogClock time={time} />
        </div>
        <p className="font-mono text-2xl font-semibold text-white mt-5 tabular-nums">{clock}</p>
        <p className="text-gray-400 mt-1 first-letter:uppercase">{date}</p>
      </section>

      {/* Counters side by side */}
      <section className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-5 flex items-center gap-2">
          <span className="inline-block w-1.5 h-6 bg-blue-500 rounded-full" />
          Incident laskuri
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {incidents.map((incident) => {
            const days = time ? getDaysSince(incident.date, time) : null;
            const since = new Date(incident.date).toLocaleDateString("fi-FI");

            return (
              <div
                key={incident.name}
                className={`bg-gray-800 border rounded-xl p-6 flex flex-col items-center text-center transition-all duration-300
                  ${incident.dead ? "border-red-500/40 hover:border-red-400" : "border-gray-700 hover:border-blue-400"}`}
              >
                <p className={`text-sm font-semibold tracking-widest ${incident.dead ? "text-red-400" : "text-blue-400"}`}>
                  {incident.name}
                </p>
                <p className={`text-6xl font-mono font-bold mt-4 tabular-nums ${incident.dead ? "text-red-400" : "text-white"}`}>
                  {days ?? "–"}
                  {incident.dead && <span className="text-3xl ml-1">☠︎</span>}
                </p>
                <p className="text-gray-400 text-sm mt-2">days since incident</p>
                <div className="w-full border-t border-gray-700 mt-5 pt-3 text-xs text-gray-500">
                  {since} alkaen
                </div>
                {days === 0 && <p className="text-red-400 text-sm mt-2">⚠️ Incident today</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Mobile message */}
      <p className="block lg:hidden text-center text-gray-500 mt-10">
        More on desktop mode... WIP
      </p>

      {/* Desktop iframes */}
      <div className="hidden lg:flex flex-col items-center gap-6 mt-12">
        <div className="bg-gray-800 p-6 rounded-xl shadow-lg w-250 h-175 text-center">
          <iframe src="https://vaestonvaihto.fi/" className="w-full h-full" />
        </div>

        <div className="bg-gray-800 p-6 rounded-xl shadow-lg w-250 h-175 text-center">
          <iframe src="https://velkakello.fi/" className="w-full h-full" />
        </div>
      </div>
    </div>
  );
}

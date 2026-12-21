"use client";

import { useEffect, useState } from "react";

// Vantaan perusopetuksen loma-ajat, lukuvuosi 2026–2027 (Vantaan kaupungin päätös).
// "start" = when the last school day before the holiday ends, "end" = last day of the holiday.
// Update this list each school year.
const holidays = [
  { name: "Joululoma", emoji: "🎄", start: "2026-12-22T15:00:00", end: "2027-01-06T23:59:59", dates: "23.12.2026 – 6.1.2027" },
  { name: "Hiihtoloma", emoji: "⛷️", start: "2027-02-19T14:45:00", end: "2027-02-28T23:59:59", dates: "22.2. – 26.2.2027 (vko 8)" },
  { name: "Kesäloma", emoji: "☀️", start: "2027-06-05T12:00:00", end: "2027-08-11T23:59:59", dates: "alkaa kevätjuhlan jälkeen la 5.6.2027" },
];

// Friday's school end time (matches the PE time on the Koulu Loppuu page)
const FRIDAY_END = { h: 14, m: 45 };

function splitDuration(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  return {
    d: Math.floor(totalSec / 86400),
    h: Math.floor((totalSec % 86400) / 3600),
    m: Math.floor((totalSec % 3600) / 60),
    s: totalSec % 60,
  };
}

function Countdown({ ms }: { ms: number }) {
  const { d, h, m, s } = splitDuration(ms);
  return (
    <span className="font-mono">
      {d > 0 && <>{d}<span className="text-gray-400 text-[0.6em] mx-0.5">pv</span> </>}
      {h}<span className="text-gray-400 text-[0.6em] mx-0.5">h</span> {m}<span className="text-gray-400 text-[0.6em] mx-0.5">min</span>{" "}
      {d === 0 && <>{s}<span className="text-gray-400 text-[0.6em] mx-0.5">s</span></>}
    </span>
  );
}

export default function HolidayCountdowns() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!now) return null;

  // Weekend countdown
  const day = now.getDay(); // 0 = Sun, 6 = Sat
  const friday = new Date(now);
  friday.setDate(now.getDate() + ((5 - day + 7) % 7));
  friday.setHours(FRIDAY_END.h, FRIDAY_END.m, 0, 0);
  const isWeekend = day === 0 || day === 6 || (day === 5 && now >= friday);

  const ongoing = holidays.find((h) => now >= new Date(h.start) && now <= new Date(h.end));
  const upcoming = holidays.filter((h) => new Date(h.start) > now);

  return (
    <div className="w-full max-w-xl flex flex-col gap-4">
      {/* Weekend */}
      {!ongoing && (
        <div className="bg-gray-800 rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-semibold">🛋️ Viikonloppu</p>
            <p className="text-xs text-gray-400">pe klo {FRIDAY_END.h}:{String(FRIDAY_END.m).padStart(2, "0")}</p>
          </div>
          {isWeekend ? (
            <span className="text-2xl font-bold text-green-400">Nyt on viikonloppu! 🎉</span>
          ) : (
            <span className="text-2xl md:text-3xl font-bold text-sky-300">
              <Countdown ms={friday.getTime() - now.getTime()} />
            </span>
          )}
        </div>
      )}

      {/* Ongoing holiday */}
      {ongoing && (
        <div className="bg-gradient-to-br from-green-900/60 to-gray-800 border border-green-500/50 rounded-2xl p-6 text-center">
          <p className="text-3xl font-bold">
            {ongoing.emoji} {ongoing.name} on käynnissä!
          </p>
          <p className="text-gray-300 mt-2">
            Lomaa jäljellä <span className="text-green-300 font-semibold"><Countdown ms={new Date(ongoing.end).getTime() - now.getTime()} /></span>
          </p>
        </div>
      )}

      {/* Upcoming holidays */}
      {upcoming.map((h, i) => (
        <div key={h.name} className={`rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${i === 0 ? "bg-gray-800 border border-yellow-400/40" : "bg-gray-800/60"}`}>
          <div>
            <p className="text-lg font-semibold">{h.emoji} {h.name}an</p>
            <p className="text-xs text-gray-400">{h.dates}</p>
          </div>
          <span className={`font-bold ${i === 0 ? "text-2xl md:text-3xl text-yellow-300" : "text-xl text-gray-200"}`}>
            <Countdown ms={new Date(h.start).getTime() - now.getTime()} />
          </span>
        </div>
      ))}

      {upcoming.length === 0 && !ongoing && (
        <p className="text-sm text-gray-400 text-center">Seuraavan lukuvuoden lomat puuttuvat vielä listalta.</p>
      )}
    </div>
  );
}

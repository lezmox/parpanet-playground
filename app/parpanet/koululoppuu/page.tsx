"use client";

import { useState, useEffect } from "react";
import IltaolkkariTimer from "@/components/IltaOlkkariTimer";
import HolidayCountdowns from "@/components/HolidayCountdowns";

type EndTime = {
  name: string;
  times: string[];
};

export default function KouluLoppuu() {
  const endtimes: EndTime[] = [
    { name: "MA", times: ["15:00"] },
    { name: "TI", times: ["15:00"] },
    { name: "KE", times: ["14:45", "16:15"] },
    { name: "TO", times: ["14:45"] },
    { name: "PE", times: ["14:45"] },
  ];

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getCountdown = (time: string) => {
    const [hours, minutes] = time.split(":").map(Number);

    const target = new Date();
    target.setHours(hours, minutes, 0, 0);

    const diff = target.getTime() - now.getTime();

    if (diff <= 0) return "ENDED";

    const h = Math.floor(diff / (1000 * 60 * 60));
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    return `${h}h ${m}m ${s}s`;
  };

  const weekdayMap = ["SU", "MA", "TI", "KE", "TO", "PE", "LA"];
  const todayName = weekdayMap[now.getDay()];
  const todayData = endtimes.find((day) => day.name === todayName);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex">

      {/* LEFT SIDEBAR */}
      <div className="hidden md:block w-80 p-6 border-r border-gray-700">
        <IltaolkkariTimer />
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6 py-10">

        {todayData ? (
          <div className="bg-gray-800 w-full max-w-xl rounded-3xl shadow-2xl p-10 flex flex-col items-center text-center space-y-8">

            <h2 className="text-4xl font-bold tracking-wide">
              Tänään ({todayData.name})
            </h2>

            {todayData.times.map((time, index) => (
              <div key={index} className="flex flex-col items-center space-y-4">

                <div className="text-gray-400 text-lg">
                  Päättyy klo {time}
                </div>

                <div className="text-6xl md:text-7xl font-mono font-bold text-green-400 tracking-wider">
                  {getCountdown(time)}
                </div>

              </div>
            ))}

          </div>
        ) : (
          <div className="bg-gray-800 w-full max-w-xl rounded-3xl shadow-2xl p-10 text-center text-4xl font-bold">
            🎉 Ei koulua tänään!
          </div>
        )}

        <HolidayCountdowns />

      </div>
    </div>
  );
}
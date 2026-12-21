"use client";

import { useEffect, useState } from "react";

const timeZone = "Europe/Helsinki";

export default function IltaolkkariTimer() {
    const [now, setNow] = useState(new Date());
    const [time, setTime] = useState({
        days: "00",
        hours: "00",
        minutes: "00",
        seconds: "00",
        active: false
    });

    function getFinlandNow() {
        return new Date(
            new Date().toLocaleString("en-US", { timeZone })
        );
    }

    function getNextTuesday1500() {
        const now = getFinlandNow();
        const target = new Date(now);

        const day = now.getDay();
        let daysUntilTuesday = (2 - day + 7) % 7;

        target.setDate(now.getDate() + daysUntilTuesday);
        target.setHours(15, 0, 0, 0);

        if (daysUntilTuesday === 0 && now >= target) {
            target.setDate(target.getDate() + 7);
        }

        return target;
    }

    useEffect(() => {
        const interval = setInterval(() => {
            const now = getFinlandNow();
            setNow(now);

            const target = getNextTuesday1500();
            const diff = target.getTime() - now.getTime();

            if (diff <= 0) {
                setTime((t) => ({ ...t, active: true }));
                return;
            }

            const totalSeconds = Math.floor(diff / 1000);

            const days = Math.floor(totalSeconds / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            setTime({
                days: String(days).padStart(2, "0"),
                hours: String(hours).padStart(2, "0"),
                minutes: String(minutes).padStart(2, "0"),
                seconds: String(seconds).padStart(2, "0"),
                active: false
            });
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-gray-800 rounded-2xl p-6 text-center shadow-xl w-full">
            <h2 className="text-xl font-bold mb-4">Seuraava iltaolkkari</h2>

            {time.active ? (
                <div className="text-green-400 font-bold">
                    ILTAOLKKARI KÄYNNISSÄ 🎉
                </div>
            ) : (
                <div className="text-3xl font-mono text-green-400 leading-tight">
                    <div>
                        {time.days}pv {time.hours}h
                    </div>
                    <div>
                        {time.minutes}m {time.seconds}s
                    </div>
                </div>
            )}

            <p className="text-gray-400 text-sm mt-3">
                Joka tiistai klo 15.00
            </p>

            <p className="text-gray-500 text-xs mt-2">
                {now.toLocaleString("fi-FI", { timeZone })}
            </p>
        </div>
    );
}
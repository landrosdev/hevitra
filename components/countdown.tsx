"use client";

import { useEffect, useState } from "react";

const BASE_DATE = new Date("2026-08-19T00:00:00");
const EXTRA_DAYS = 7; 

const TARGET_DATE = new Date(BASE_DATE.getTime() + EXTRA_DAYS * 24 * 60 * 60 * 1000);

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft {
  const diff = TARGET_DATE.getTime() - Date.now();
  const clamped = Math.max(diff, 0);

  return {
    days: Math.floor(clamped / (1000 * 60 * 60 * 24)),
    hours: Math.floor((clamped / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((clamped / (1000 * 60)) % 60),
    seconds: Math.floor((clamped / 1000) % 60),
  };
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!timeLeft) return null;

  const units: { label: string; value: number }[] = [
    { label: "Jours", value: timeLeft.days },
    { label: "Heures", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Secondes", value: timeLeft.seconds },
  ];

  return (
    <div className="flex gap-4 sm:gap-6">
      {units.map((unit) => (
        <div key={unit.label} className="card flex flex-col items-center min-w-[70px] sm:min-w-[90px]">
          <span className="text-2xl sm:text-3xl font-bold" style={{ fontVariantNumeric: "tabular-nums" }}>
            {String(unit.value).padStart(2, "0")}
          </span>
          <span className="text-xs sm:text-sm" style={{ color: "var(--color-gray)" }}>
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
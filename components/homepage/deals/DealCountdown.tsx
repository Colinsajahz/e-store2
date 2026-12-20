"use client";

import { useEffect, useState } from "react";

const DEAL_DURATION = 24 * 60 * 60 * 1000;

function getTimeRemaining(endTime: number) {
  const difference = Math.max(0, endTime - Date.now());

  return {
    hours: Math.floor(difference / (1000 * 60 * 60)),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function DealCountdown() {
  const [endTime, setEndTime] = useState<number | null>(null);
  const [time, setTime] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const savedEndTime = window.sessionStorage.getItem("deal-end-time");

    const target = savedEndTime
      ? Number(savedEndTime)
      : Date.now() + DEAL_DURATION;

    if (!savedEndTime) {
      window.sessionStorage.setItem("deal-end-time", String(target));
    }

    setEndTime(target);
    setTime(getTimeRemaining(target));

    const interval = window.setInterval(() => {
      setTime(getTimeRemaining(target));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const units = [
    { label: "HRS", value: time.hours },
    { label: "MIN", value: time.minutes },
    { label: "SEC", value: time.seconds },
  ];

  return (
    <div className="flex items-center gap-2">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex min-w-12 flex-col items-center rounded bg-green-600 px-2 py-2 text-white"
        >
          <span className="text-lg font-bold tabular-nums">
            {String(unit.value).padStart(2, "0")}
          </span>

          <span className="text-[9px] font-medium">
            {unit.label}
          </span>
        </div>
      ))}

      {endTime !== null && time.hours === 0 && time.minutes === 0 && time.seconds === 0 && (
        <span className="text-xs text-red-600">Deal ended</span>
      )}
    </div>
  );
}
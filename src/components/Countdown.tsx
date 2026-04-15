import React, { useState, useEffect } from 'react';

interface CountdownProps {
  hours?: number;
  minutes?: number;
  seconds?: number;
}

export function Countdown({ hours = 2, minutes = 45, seconds = 0 }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    hours,
    minutes,
    seconds
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.hours === 0 && prev.minutes === 0 && prev.seconds === 0) {
          clearInterval(timer);
          return prev;
        }

        let newSeconds = prev.seconds - 1;
        let newMinutes = prev.minutes;
        let newHours = prev.hours;

        if (newSeconds < 0) {
          newSeconds = 59;
          newMinutes -= 1;
        }

        if (newMinutes < 0) {
          newMinutes = 59;
          newHours -= 1;
        }

        return { hours: newHours, minutes: newMinutes, seconds: newSeconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (time: number) => time.toString().padStart(2, '0');

  return (
    <div className="flex items-center justify-center gap-4">
      <TimeUnit value={formatTime(timeLeft.hours)} label="Horas" />
      <span className="text-2xl font-bold text-brand-600 pb-6">:</span>
      <TimeUnit value={formatTime(timeLeft.minutes)} label="Minutos" />
      <span className="text-2xl font-bold text-brand-600 pb-6">:</span>
      <TimeUnit value={formatTime(timeLeft.seconds)} label="Segundos" />
    </div>
  );
}

function TimeUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-white border border-brand-100 shadow-sm rounded-lg w-16 h-16 flex items-center justify-center text-2xl font-bold text-brand-700 font-mono">
        {value}
      </div>
      <span className="text-xs font-medium text-slate-500 mt-2 uppercase tracking-wider">{label}</span>
    </div>
  );
}

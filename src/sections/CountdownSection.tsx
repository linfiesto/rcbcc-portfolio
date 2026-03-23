import React, { useEffect, useState } from 'react';

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const calculateTimeLeft = (targetDate: Date): TimeLeft => {
  const now = new Date().getTime();
  const distance = targetDate.getTime() - now;

  if (distance <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);
  const seconds = Math.floor((distance / 1000) % 60);

  return {
    days,
    hours,
    minutes,
    seconds,
  };
};

export const CountdownSection: React.FC = () => {
  const targetDate = new Date();
  targetDate.setMonth(targetDate.getMonth() + 1);
  targetDate.setDate(1);
  targetDate.setHours(9, 0, 0, 0);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(targetDate));

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => window.clearInterval(interval);
  }, [targetDate]);

  const { days, hours, minutes, seconds } = timeLeft;

  const weeks = Math.floor(days / 7);
  const remainingDays = days % 7;

  return (
    <section aria-labelledby="countdown-heading" className="bg-[#3378C6] py-6 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 md:flex-row md:px-6">
        <div className="w-full text-left text-xs md:basis-2/5 md:text-sm">
          <p className="uppercase tracking-[0.25em] text-slate-200">
            ... and teaching them to obey everything I have commanded you.
          </p>
          <h2
            id="countdown-heading"
            className="mt-2 text-lg font-semibold tracking-wide text-white md:text-xl"
          >
            Annual Church Business Meeting
          </h2>
        </div>
        <div
          className="flex w-full flex-wrap justify-start gap-2 md:basis-3/5 md:justify-end"
          aria-label="Countdown to the next Annual Church Business Meeting"
        >
          <div className="flex h-12 min-w-[110px] items-center justify-center bg-[#333333] px-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            <span className="mr-2 text-base tabular-nums">{weeks.toString().padStart(2, '0')}</span>
            <span>Weeks</span>
          </div>
          <div className="flex h-12 min-w-[110px] items-center justify-center bg-[#333333] px-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            <span className="mr-2 text-base tabular-nums">
              {remainingDays.toString().padStart(2, '0')}
            </span>
            <span>Days</span>
          </div>
          <div className="flex h-12 min-w-[110px] items-center justify-center bg-[#333333] px-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            <span className="mr-2 text-base tabular-nums">{hours.toString().padStart(2, '0')}</span>
            <span>Hrs</span>
          </div>
          <div className="flex h-12 min-w-[110px] items-center justify-center bg-[#333333] px-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            <span className="mr-2 text-base tabular-nums">
              {minutes.toString().padStart(2, '0')}
            </span>
            <span>Min</span>
          </div>
          <div className="flex h-12 min-w-[110px] items-center justify-center bg-[#333333] px-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">
            <span className="mr-2 text-base tabular-nums">
              {seconds.toString().padStart(2, '0')}
            </span>
            <span>Sec</span>
          </div>
        </div>
      </div>
    </section>
  );
};

import { useState, useEffect } from 'react';

export interface ClinicStatus {
  istTime: string;
  istDay: string;
  isOpdDay: boolean;
  isWithinHours: boolean;
  label: string;
  sublabel: string;
}

function computeClinicStatus(now: Date): ClinicStatus {
  const istTime = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(now);

  const istDay = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'long',
  }).format(now);

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekday = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 10);
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  const totalMinutes = hour * 60 + minute;

  const isOpdDay = weekday !== 'Sun';
  const inMorningOpd = totalMinutes >= 10 * 60 && totalMinutes <= 14 * 60;
  const inEveningOpd = totalMinutes >= 17 * 60 + 30 && totalMinutes <= 21 * 60;
  const isWithinHours = isOpdDay && (inMorningOpd || inEveningOpd);

  if (!isOpdDay) {
    return {
      istTime,
      istDay,
      isOpdDay,
      isWithinHours: false,
      label: 'Sunday • 24×7 Emergency Guidance',
      sublabel: 'Regular OPD resumes Monday',
    };
  }

  if (isWithinHours) {
    return {
      istTime,
      istDay,
      isOpdDay,
      isWithinHours: true,
      label: inMorningOpd ? 'Morning OPD & Diagnostics Open' : 'Evening OPD & Diagnostics Open',
      sublabel: `${istDay} • ${istTime} IST`,
    };
  }

  return {
    istTime,
    istDay,
    isOpdDay,
    isWithinHours: false,
    label: 'OPD Booking Open Today',
    sublabel: `${istDay} • ${istTime} IST`,
  };
}

export function useClinicStatus(): ClinicStatus {
  const [status, setStatus] = useState<ClinicStatus>(() => computeClinicStatus(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStatus(computeClinicStatus(new Date()));
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  return status;
}

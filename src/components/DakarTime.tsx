import { useEffect, useState } from 'react';
import { dakarNow } from './watch/WatchArt';

const fmt = () => {
  const t = dakarNow();
  return `${String(t.h).padStart(2, '0')}:${String(t.m).padStart(2, '0')}`;
};

/** Heure actuelle à Dakar (HH:MM), mise à jour en continu. */
export function DakarTime() {
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const t = window.setInterval(() => setTime(fmt()), 5000);
    return () => window.clearInterval(t);
  }, []);
  return <time className="dakar-time">{time}</time>;
}

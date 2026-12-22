import { useEffect, useState } from 'react';

function getTimeLeft(targetMs) {
  const diff = targetMs - Date.now();
  if (diff <= 0) return null;
  return {
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, '0'),
    hours: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, '0'),
    minutes: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, '0'),
    seconds: String(Math.floor((diff / 1000) % 60)).padStart(2, '0'),
  };
}

export default function CountdownTimer({ targetISO }) {
  const targetMs = new Date(targetISO).getTime();
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetMs));

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(getTimeLeft(targetMs));
    }, 1000);
    return () => clearInterval(id);
  }, [targetMs]);

  return (
    <section
      className="countdown-section"
      aria-label="Wedding countdown timer"
    >
      <p className="countdown-eyebrow">COUNTING DOWN TO THE BIG DAY</p>

      {timeLeft ? (
        <div className="countdown-grid">
          <div className="countdown-box">
            <span className="countdown-num">{timeLeft.days}</span>
            <span className="countdown-label">Days</span>
          </div>
          <div className="countdown-box">
            <span className="countdown-num">{timeLeft.hours}</span>
            <span className="countdown-label">Hours</span>
          </div>
          <div className="countdown-box">
            <span className="countdown-num">{timeLeft.minutes}</span>
            <span className="countdown-label">Minutes</span>
          </div>
          <div className="countdown-box">
            <span className="countdown-num">{timeLeft.seconds}</span>
            <span className="countdown-label">Seconds</span>
          </div>
        </div>
      ) : (
        <p className="countdown-live-msg">
          CELEBRATIONS ARE LIVE! CONGRATULATIONS ABHIJIT &amp; SRISHTI!
        </p>
      )}
    </section>
  );
}

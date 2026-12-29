import { useState } from "react";
const sessions = [
  [15, 30, 12, 41],
  [28, 35, 20, 12],
  [12, 22, 43, 24],
];
export function Signal({ index }) {
  const points = Array.from({ length: 320 }, (_, i) => {
    const amplitude =
      2 +
      sessions[index][Math.floor(i / 80)] * Math.sin((Math.PI * i) / 80) ** 6;
    return i + "," + (50 + Math.sin(i * 2.5) * amplitude).toFixed(1);
  });
  return (
    <svg viewBox="0 0 320 100" aria-label="Simulated muscle signal" role="img">
      <polyline
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        points={points.join(" ")}
      />
    </svg>
  );
}
export default function Dashboard() {
  const [day, setDay] = useState(0);
  return (
    <section className="panel">
      <small>Simulated data</small>
      <h1>Session review</h1>
      <div className="actions">
        {["Mon", "Wed", "Fri"].map((label, i) => (
          <button
            key={label}
            aria-pressed={i === day}
            onClick={() => setDay(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        EMG · Peak amplitude {Math.max(...sessions[day])} a.u.
      </p>
      <Signal key={day} index={day} />
      <p>Sample signal over four seconds. All values are fictional.</p>
    </section>
  );
}

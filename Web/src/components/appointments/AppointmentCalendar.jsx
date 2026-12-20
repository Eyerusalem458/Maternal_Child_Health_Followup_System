import { useState } from "react";

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

// Month view. appointments: [{ id, date, mother, status }]
export default function AppointmentCalendar({ appointments, onSelect }) {
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });

  const today = new Date();
  const startOffset = month.getDay();
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [
    ...Array.from({ length: startOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1)),
  ];

  const move = (n) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));

  return (
    <div className="panel">
      <div className="cal-head">
        <button className="cal-nav" onClick={() => move(-1)} aria-label="Previous month">‹</button>
        <h3>{month.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</h3>
        <button className="cal-nav" onClick={() => move(1)} aria-label="Next month">›</button>
      </div>

      <div className="cal-grid">
        {DAY_NAMES.map((d) => <div key={d} className="cal-dow">{d}</div>)}
        {cells.map((day, i) => {
          if (!day) return <div key={`e${i}`} className="cal-cell empty" />;
          const items = appointments.filter((a) => sameDay(new Date(a.date), day));
          return (
            <div key={i} className={`cal-cell ${sameDay(day, today) ? "today" : ""}`}>
              <span className="cal-num">{day.getDate()}</span>
              {items.slice(0, 2).map((a) => (
                <button key={a.id} className={`cal-item cal-${a.status}`} onClick={() => onSelect?.(a)} title={`${a.mother} - ${a.type}`}>
                  {a.mother.split(" ")[0]}
                </button>
              ))}
              {items.length > 2 && <span className="cal-more">+{items.length - 2} more</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

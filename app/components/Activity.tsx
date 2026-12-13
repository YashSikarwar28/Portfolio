"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type Day = { date: string; count: number; level: number };
const dateLabel = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

// Keep weeks intact when splitting the rolling year into three pages.
function splitWeeks(days: Day[]) {
  const offset = new Date(days[0].date).getUTCDay();
  const weeks = Math.ceil((days.length + offset) / 7);
  const boundary = (i: number) =>
    Math.max(0, Math.round((i * weeks) / 3) * 7 - offset);
  return [0, 1, 2]
    .map((i) => days.slice(boundary(i), boundary(i + 1)))
    .filter((group) => group.length);
}
export default function Activity() {
  const [pages, setPages] = useState<Day[][]>([]);
  const [error, setError] = useState(false);
  const [index, setIndex] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/activity", { signal: controller.signal })
      .then((r) => r.json())
      .then((days: Day[]) => {
        const groups = splitWeeks(days);
        setIndex(groups.length - 1);
        setPages(groups);
      })
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, []);
  function go(i: number) {
    const el = rail.current;
    if (!el) return;
    el.scrollTo({
      left: el.clientWidth * Math.max(0, Math.min(i, pages.length - 1)),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  const startLatest = useCallback((node: HTMLDivElement | null) => {
    rail.current = node;
    if (node) node.scrollLeft = node.scrollWidth;
  }, []);
  const current = pages[index];
  if (!current)
    return (
      <div className="activity" role="status">
        {error
          ? "Activity is temporarily unavailable. Visit GitHub for the latest contributions."
          : "Loading activity…"}
      </div>
    );
  const label = (day: Day) => dateLabel.format(new Date(day.date));
  return (
    <div className="activity">
      <div className="activity-bar">
        <button
          aria-label="Earlier contributions"
          disabled={index === 0}
          onClick={() => go(index - 1)}
        >
          <ChevronLeft />
        </button>
        <span aria-live="polite">
          {label(current[0])} – {label(current[current.length - 1])}
        </span>
        <button
          aria-label="Later contributions"
          disabled={index === pages.length - 1}
          onClick={() => go(index + 1)}
        >
          <ChevronRight />
        </button>
      </div>
      <div
        className="activity-rail"
        ref={startLatest}
        tabIndex={0}
        role="group"
        aria-label="GitHub contributions. Use left and right arrow keys to change date ranges."
        onScroll={(e) => {
          const el = e.currentTarget;
          setIndex(
            Math.max(
              0,
              Math.min(
                pages.length - 1,
                Math.round(el.scrollLeft / el.clientWidth),
              ),
            ),
          );
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            go(index + (e.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        {pages.map((days) => (
          <div key={days[0].date} className="activity-grid">
            {days.map((day, i) => (
              <span
                key={day.date}
                data-level={day.level}
                style={
                  i === 0
                    ? { gridRowStart: new Date(day.date).getUTCDay() + 1 }
                    : undefined
                }
                title={label(day) + " · " + day.count + " contributions"}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="activity-summary">
        <span>{current.reduce((n, d) => n + d.count, 0)} contributions</span>
        <span className="scale">
          Less{" "}
          {[0, 1, 2, 3, 4].map((level) => (
            <i key={level} data-level={level} />
          ))}{" "}
          More
        </span>
      </div>
    </div>
  );
}

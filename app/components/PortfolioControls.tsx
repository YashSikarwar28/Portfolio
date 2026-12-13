"use client";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon, Eye } from "lucide-react";
import dynamic from "next/dynamic";

const Calendar = dynamic(
  () => import("react-github-calendar").then((m) => m.GitHubCalendar),
  { ssr: false, loading: () => <p>Loading activity…</p> },
);
const sections = [
  "About",
  "Contact",
  "Projects",
  "GitHub",
  "Skills",
  "Education",
  "Certifications",
  "Tools",
];

export function Index() {
  const [active, setActive] = useState("About");
  useEffect(() => {
    const nodes = sections.map((label) =>
      document.getElementById(label.toLowerCase()),
    );
    function sync() {
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 3;
      const marker = Math.min(window.innerHeight * 0.27, 220);
      let index = 0;
      nodes.forEach((node, i) => {
        if (node && node.getBoundingClientRect().top <= marker) index = i;
      });
      setActive(atEnd ? "Tools" : sections[index]);
    }
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, []);
  return (
    <nav aria-label="Page index" className="page-index">
      <span>Index</span>
      {sections.map((label) => (
        <a
          key={label}
          href={"#" + label.toLowerCase()}
          aria-current={active === label ? "location" : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Toggle color theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <Sun />
      <Moon />
    </button>
  );
}
export function Activity() {
  const [pitch, setPitch] = useState(11.8);
  useEffect(() => {
    const resize = () =>
      setPitch(Math.min(11.8, (window.innerWidth - 42) / 53));
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);
  const gap = pitch < 9 ? 1.5 : 2.5;
  const { resolvedTheme } = useTheme();
  return (
    <div className="activity">
      <Calendar
        username="YashSikarwar28"
        blockSize={pitch - gap}
        blockMargin={gap}
        fontSize={pitch < 8 ? 10 : 12}
        showColorLegend={pitch >= 7}
        colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
        errorMessage="Activity is temporarily unavailable. Check GitHub for the latest contributions."
      />
    </div>
  );
}
const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});
function ChennaiTime({ now }: { now?: Date }) {
  const [hours, minutes, seconds] = now
    ? clock.format(now).split(":").map(Number)
    : [0, 0, 0];
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="local-time">
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
      >
        <circle cx="20" cy="20" r="18" strokeOpacity=".22" />
        {[0, 90, 180, 270].map((angle) => (
          <path
            key={angle}
            d="M20 5v2"
            transform={"rotate(" + angle + " 20 20)"}
          />
        ))}
        <path
          d="M20 20V12"
          strokeWidth="2.4"
          transform={"rotate(" + (hours * 30 + minutes / 2) + " 20 20)"}
        />
        <path
          d="M20 20V8"
          strokeWidth="1.7"
          transform={"rotate(" + minutes * 6 + " 20 20)"}
        />
        <circle cx="20" cy="20" r="2" fill="var(--accent)" stroke="none" />
      </svg>
      <div>
        <span>Chennai · IST</span>
        <time dateTime={now?.toISOString()}>
          {now ? pad(hours % 12 || 12) + ":" + pad(minutes) : "--:--"}
          <em>{now ? ":" + pad(seconds) : ":--"}</em>{" "}
          {now ? (hours % 24 < 12 ? "AM" : "PM") : ""}
        </time>
      </div>
    </div>
  );
}
export function SiteFooter() {
  const [now, setNow] = useState<Date>();
  const [count, setCount] = useState<number>();
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_VISITOR_COUNTER !== "enabled") return;
    fetch("/api/visitors", { method: "POST" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (Number.isSafeInteger(data?.count)) setCount(data.count);
      })
      .catch(() => {});
  }, []);
  return (
    <footer>
      <div className="signoff">
        <div>
          Designed and developed by <strong>Yash Sikarwar</strong>
          <p>
            ©{" "}
            {now?.toLocaleDateString("en-US", {
              timeZone: "Asia/Kolkata",
              year: "numeric",
            })}{" "}
            All rights reserved.
          </p>
        </div>
        <ChennaiTime now={now} />
      </div>
      <div className="pills">
        {count !== undefined && (
          <span>
            <Eye />
            {count.toLocaleString("en-US")} visitors
          </span>
        )}
      </div>
    </footer>
  );
}

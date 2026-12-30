import { useEffect, useState, useRef } from "react";
import { gsap } from "gsap";
import initial from "../leetcode.json";

const url = "https://leetcode.com/u/saketrock018/";
const live = "https://alfa-leetcode-api.onrender.com/saketrock018/solved";
const backup =
  "https://raw.githubusercontent.com/saketaj018/saketaj018.github.io/leetcode-data/leetcode.json";
const interval = 300000;
const key = "saketrock018:solved";
type Sample = typeof initial;
function valid(s: Sample) {
  return (
    Array.isArray(s?.values) &&
    s.values.length === 4 &&
    s.values.every((n) => Number.isSafeInteger(n) && n >= 0) &&
    s.values[0] > 0 &&
    s.values[0] === s.values[1] + s.values[2] + s.values[3] &&
    Number.isSafeInteger(s.timestamp) &&
    s.timestamp > 0 &&
    s.timestamp <= Date.now() + 60000
  );
}
function cached() {
  try {
    const s = JSON.parse(localStorage.getItem(key) || "null");
    if (valid(s) && s.timestamp > initial.timestamp) return s;
  } catch {}
  return initial;
}
async function read(link: string) {
  const r = await fetch(link, {
    cache: "no-store",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    signal: AbortSignal.timeout(10000),
  });
  if (!r.ok) throw Error("Stats unavailable");
  return r.json();
}
export default function Practice({ still }: { still: boolean }) {
  const [sample, setSample] = useState<Sample>(cached);
  const [state, setState] = useState("Checking");
  const [retry, refresh] = useState(0);
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    let active = true,
      pending = false,
      checked = 0;
    function store(s: Sample) {
      if (!active) return;
      setSample(s);
      try {
        localStorage.setItem(key, JSON.stringify(s));
      } catch {}
    }
    async function update() {
      if (pending || document.hidden || Date.now() - checked < interval) return;
      pending = true;
      checked = Date.now();
      setState("Checking");
      try {
        const x = await read(live);
        const s = {
          values: [x.solvedProblem, x.easySolved, x.mediumSolved, x.hardSolved],
          timestamp: Date.now(),
        };
        if (!valid(s)) throw Error("Inconsistent stats");
        store(s);
        if (active) setState("Checked");
      } catch {
        try {
          const b = await read(backup);
          if (valid(b) && b.timestamp > cached().timestamp) store(b);
        } catch {}
        if (active) setState("Saved totals");
      } finally {
        pending = false;
      }
    }
    update();
    const id = setInterval(update, interval);
    document.addEventListener("visibilitychange", update);
    return () => {
      active = false;
      clearInterval(id);
      document.removeEventListener("visibilitychange", update);
    };
  }, [retry]);
  const numbers = sample.values.join(",");
  useEffect(() => {
    const nodes = section.current!.querySelectorAll("strong");
    const ctx = gsap.context(() => {
      nodes.forEach((el, i) => {
        const goal = sample.values[i];
        if (still) {
          el.textContent = goal.toLocaleString("en-US");
          return;
        }
        const counter = {
          n: el.dataset.previous ? Number(el.dataset.previous) : 0,
        };
        gsap.to(counter, {
          n: goal,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(counter.n).toLocaleString("en-US");
          },
        });
        el.dataset.previous = String(goal);
      });
    });
    return () => ctx.revert();
  }, [numbers, still]);
  return (
    <section ref={section} className="frame block" id="practice">
      <div className="kicker">04 / Problem solving</div>
      <div className="row">
        <h2 className="reveal">
          LeetCode<em>.</em>
        </h2>
        <a href={url}>@saketrock018 ↗</a>
      </div>
      <div className="stats">
        {["Solved", "Easy", "Medium", "Hard"].map((name, i) => (
          <div key={name}>
            <strong>{sample.values[i].toLocaleString("en-US")}</strong>
            <small>{name}</small>
          </div>
        ))}
      </div>
      <div className="row">
        <p role="status">
          {state === "Checking"
            ? "Checking LeetCode…"
            : state +
              " · " +
              new Date(sample.timestamp).toLocaleString("en-IN", {
                dateStyle: "medium",
                timeStyle: "short",
                timeZone: "Asia/Kolkata",
              }) +
              " IST"}
        </p>
        <button
          disabled={state === "Checking"}
          onClick={() => refresh((n) => n + 1)}
        >
          ↻ Refresh stats
        </button>
      </div>
    </section>
  );
}

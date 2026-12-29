import React, { useEffect, useState, useRef } from "react";
import { createRoot } from "react-dom/client";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import projects from "./projects.json";
gsap.registerPlugin(ScrollTrigger);
const gh = "https://github.com/saketaj018",
  li = "https://www.linkedin.com/in/saket-kumar-943095123/",
  lc = "https://leetcode.com/u/saketrock018/";
const pipeline = [
  [
    "Provision",
    "Cloud infrastructure",
    "I use Terraform and Ansible to provision cloud environments and manage production Kubernetes clusters on Amazon EKS and Google GKE.",
    "Terraform · Ansible · AWS · GCP",
  ],
  [
    "Deploy",
    "Continuous delivery",
    "I automate builds and tests in Jenkins and GitHub Actions. I use Helm and Argo CD to roll out changes to Kubernetes and detect drift.",
    "Jenkins · GitHub Actions · Helm · Argo CD",
  ],
  [
    "Observe",
    "Incident response",
    "On call, I follow a symptom from a Prometheus alert to Grafana dashboards and Datadog traces. After an incident, I update the runbook with the team.",
    "Prometheus · Grafana · Datadog",
  ],
];
function Brand() {
  return (
    <a className="brand" aria-label="Home" href="#home">
      <svg
        width="48"
        height="36"
        viewBox="0 0 48 36"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
      >
        <path d="M22 5H9L3 16h16L11 31H1M31 4L17 32M46 4L26 18l8 13h10" />
      </svg>
    </a>
  );
}
function Hero() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const done = () => document.body.classList.add("loaded");
    const timer = setTimeout(done, 1800);
    import("./scene")
      .then((m) => m.launch(ref.current!))
      .catch(() => ref.current?.classList.add("fallback"))
      .finally(() => {
        clearTimeout(timer);
        done();
      });
    gsap.fromTo(
      ".headline span",
      { yPercent: 110 },
      {
        yPercent: 0,
        delay: 0.15,
        stagger: 0.09,
        duration: 0.95,
        ease: "power4.out",
      },
    );
  }, []);
  return (
    <section className="hero" id="home">
      <div className="sky" />
      <div className="frame">
        <div className="portrait">
          <div className="sun" />
          <canvas
            ref={ref}
            aria-label="Rotating three-dimensional engineer helmet. Drag horizontally to rotate."
          />
          <div className="badge">
            SK — 01 <i /> <span>DRAG TO ROTATE</span>
          </div>
        </div>
        <div className="bio">
          <div className="label">
            <b />
            Pune, India &nbsp; / &nbsp; DevOps &amp; Cloud Engineer
          </div>
          <h1>
            <span className="headline">
              <span>SAKET</span>
            </span>
            <span className="headline">
              <span>
                KUMAR<em>.</em>
              </span>
            </span>
          </h1>
          <p>
            I run Kubernetes in production and build tools to explore how cloud
            systems respond under pressure.
          </p>
          <div className="actions">
            <a className="button" href="#work">
              Explore work <span>↓</span>
            </a>
            <a href={gh}>GitHub ↗</a>
          </div>
        </div>
        <div className="base">
          <a href="#experience">↓ &nbsp; Scroll to explore</a>
          <span>01 / 04</span>
        </div>
      </div>
    </section>
  );
}
function Systems() {
  const [active, select] = useState(1);
  const item = pipeline[active];
  return (
    <section id="experience" className="frame block">
      <div className="kicker">02 / PRODUCTION EXPERIENCE</div>
      <h2 className="reveal">
        From cloud to <em>cluster.</em>
      </h2>
      <p>DevOps Engineer II · Offshore IT Mitra · June 2024 – Present</p>
      <div className="systems">
        <div className="network">
          <svg
            viewBox="0 0 600 360"
            aria-label="Deployment flow between cloud, cluster and monitoring"
            role="img"
          >
            <defs>
              <pattern
                id="mesh"
                width="48"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 12L24 0 48 12 24 24Z"
                  fill="none"
                  stroke="#ffffff16"
                />
              </pattern>
            </defs>
            <rect width="600" height="360" fill="url(#mesh)" />
            <path
              d="M97 210L300 109 503 210 300 312Z"
              fill="none"
              stroke="#ff773f"
              strokeWidth="2"
              strokeDasharray="6 6"
              className="packets"
            />
            {pipeline.map(([name], i) => (
              <g
                key={name}
                transform={
                  "translate(" +
                  (97 + i * 203) +
                  " " +
                  (i === 1 ? 115 : 215) +
                  ")"
                }
                onClick={() => select(i)}
                style={{ cursor: "pointer" }}
              >
                {[0, 1, 2].map((j) => (
                  <g
                    key={j}
                    transform={"translate(0 " + -j * 23 + ")"}
                    stroke={i === active ? "#ffa070" : "#817e8d"}
                    strokeLinejoin="round"
                  >
                    <path
                      fill={i === active ? "#803c2b" : "#34313c"}
                      d="M-71 0L0 35V55L-71 20Z"
                    />
                    <path fill="#17151d" d="M0 35L71 0V20L0 55Z" />
                    <path
                      fill={i === active ? "#ff6a34" : "#535362"}
                      d="M-71 0L0 -35 71 0 0 35Z"
                    />
                    <path
                      stroke="#ffddbd"
                      strokeWidth="4"
                      strokeDasharray="3 4"
                      d="M24 34l36 -18"
                    />
                  </g>
                ))}
                <text
                  textAnchor="middle"
                  y="85"
                  fontSize="17"
                  fill="white"
                  fontFamily="monospace"
                >
                  {name}
                </text>
              </g>
            ))}
          </svg>
        </div>
        <div>
          <div className="filters">
            {pipeline.map(([name], i) => (
              <button
                key={i}
                aria-pressed={i === active}
                onClick={() => select(i)}
              >
                {name}
              </button>
            ))}
          </div>
          <div key={active} className="appear">
            <h3>{item[1]}</h3>
            <p>{item[2]}</p>
            <small>{item[3]}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
function Work() {
  const [tag, setTag] = useState("All"),
    [index, setIndex] = useState(0);
  const filtered = projects.filter(
    (p) => tag === "All" || [p.cat, p.tag].includes(tag),
  );
  const project = filtered[index] || filtered[0];
  const move = (d: number) =>
    setIndex((v) => (v + d + filtered.length) % filtered.length);
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef<number | null>(null);
  return (
    <section id="work">
      <div className="frame block">
        <div className="kicker">03 / INTERACTIVE LABS</div>
        <div className="row">
          <h2 className="reveal">
            Selected <em>work.</em>
          </h2>
          <div className="filters">
            {["All", "Rust", "Kubernetes", "SRE", "AIOps", "MLOps"].map((t) => (
              <button
                key={t}
                aria-pressed={tag === t}
                onClick={() => {
                  setIndex(0);
                  setTag(t);
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
        <div
          className="exhibit"
          role="region"
          aria-label="Project gallery"
          tabIndex={0}
          onKeyDown={(e) => {
            if (
              !ref.current?.open &&
              e.key.startsWith("Arrow") &&
              filtered.length > 1
            ) {
              if (e.key === "ArrowRight") move(1);
              if (e.key === "ArrowLeft") move(-1);
            }
          }}
        >
          <div
            className="slide appear"
            key={project.slug}
            onTouchStart={(e) => (start.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (start.current !== null) {
                const d = e.changedTouches[0].clientX - start.current;
                if (Math.abs(d) > 70) move(d < 0 ? 1 : -1);
              }
              start.current = null;
            }}
          >
            <a
              className={"shot " + project.slug}
              href={"/" + project.slug + "/"}
            >
              <img
                src={"/" + project.slug + ".jpg"}
                width="1360"
                height="900"
                alt={"Launch " + project.title}
              />
            </a>
            <div className="case" aria-live="polite">
              <small>{project.stack}</small>
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
              <div className="actions">
                <a className="button" href={"/" + project.slug + "/"}>
                  Live demo ↗
                </a>
                <a href={gh + "/" + project.slug}>Source ↗</a>
              </div>
              <button
                className="detail"
                onClick={() => ref.current?.showModal()}
              >
                How it works ＋
              </button>
            </div>
          </div>
          <div className="controls">
            <span>
              0{index + 1} / 0{filtered.length}
            </span>
            <div className="tracks">
              {filtered.map((p, i) => (
                <button
                  key={p.slug}
                  onClick={() => setIndex(i)}
                  aria-pressed={index === i}
                  aria-label={p.title}
                  title={p.title}
                />
              ))}
            </div>
            <button
              disabled={filtered.length === 1}
              aria-label="Previous project"
              onClick={() => move(-1)}
            >
              ←
            </button>
            <button
              disabled={filtered.length === 1}
              aria-label="Next project"
              onClick={() => move(1)}
            >
              →
            </button>
          </div>
          <dialog ref={ref}>
            <form method="dialog">
              <button aria-label="Close">×</button>
            </form>
            <small>{project.title}</small>
            <h3>{project.question}</h3>
            <p>{project.why}</p>
            <p>{project.trial}</p>
            <a className="button" href={"/" + project.slug + "/"}>
              Open lab ↗
            </a>
          </dialog>
        </div>
      </div>
    </section>
  );
}
function Practice() {
  return (
    <section className="frame block" id="practice">
      <div className="kicker">04 / PROBLEM SOLVING</div>
      <div className="row">
        <h2 className="reveal">
          LeetCode<em>.</em>
        </h2>
        <a href={lc}>@saketrock018 ↗</a>
      </div>
      <div className="stats">
        {[
          [1412, "Solved"],
          [329, "Easy"],
          [795, "Medium"],
          [288, "Hard"],
        ].map(([v, k]) => (
          <div key={k}>
            <strong data-goal={v}>{v}</strong>
            <small>{k}</small>
          </div>
        ))}
      </div>
      <p>
        Profile snapshot · <a href={lc}>View current totals ↗</a>
      </p>
    </section>
  );
}
function App() {
  const [still, setStill] = useState(
    matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    document.body.classList.toggle("still", still);
    const ctx = gsap.context(() => {
      if (still) {
        gsap.set(".headline span,.reveal", { clearProps: "all" });
        return;
      }
      gsap.utils
        .toArray<HTMLElement>(".reveal")
        .forEach((el) =>
          gsap.from(el, {
            scrollTrigger: { trigger: el, start: "top 94%", once: true },
            y: 42,
            opacity: 0,
            duration: 0.75,
            ease: "power3.out",
          }),
        );
      gsap.utils.toArray<HTMLElement>("[data-goal]").forEach((el) => {
        const data = { n: 0 },
          goal = Number(el.dataset.goal);
        gsap.to(data, {
          n: goal,
          duration: 1.35,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 95%", once: true },
          onUpdate: () =>
            (el.textContent = Math.round(data.n).toLocaleString("en-US")),
        });
      });
    });
    return () => {
      ctx.revert();
      document
        .querySelectorAll<HTMLElement>("[data-goal]")
        .forEach(
          (e) =>
            (e.textContent = Number(e.dataset.goal).toLocaleString("en-US")),
        );
    };
  }, [still]);
  useEffect(() => {
    const cursor = document.getElementById("cursor")!;
    window.addEventListener("pointermove", (e) => {
      cursor.style.transform =
        "translate(" + e.clientX + "px," + e.clientY + "px)";
      cursor.classList.toggle(
        "hot",
        !!(e.target as Element)?.closest?.("a,button,canvas"),
      );
    });
  }, []);
  return (
    <>
      <div id="cursor" />
      <div className="load">
        SK<em>.</em>
      </div>
      <header>
        <div className="frame row">
          <Brand />
          <nav>
            <a href="#experience">Experience</a>
            <a href="#work">Work</a>
            <a href="#practice">LeetCode</a>
          </nav>
          <div className="actions">
            <button
              className="motion"
              aria-label={still ? "Enable motion" : "Pause motion"}
              onClick={() => setStill(!still)}
            >
              {still ? "▷" : "Ⅱ"}
            </button>
            <a className="talk" href={li}>
              Let’s talk ↗
            </a>
          </div>
        </div>
      </header>
      <main>
        <Hero />
        <Systems />
        <Work />
        <Practice />
      </main>
      <footer>
        <div className="frame block">
          <small>PUNE, INDIA / CONTACT</small>
          <h2>
            Let’s <em>connect.</em>
          </h2>
          <div className="actions">
            <a className="button" href={li}>
              LinkedIn ↗
            </a>
            <a href={gh}>GitHub ↗</a>
            <a href="#home">Top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);

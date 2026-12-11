import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Braces, Database, Wrench, Users, Server, Layout } from "lucide-react";
import {
  BookOpen,
  Medal,
  Award,
  GraduationCap,
  Trophy,
  Star,
  Crown,
  Code2,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  RotateCcw,
} from "lucide-react";
import { Engine, Bodies, Composite, Body, Runner } from "matter-js";
import { Modal } from "./UI";
import {
  certificates,
  achievements,
  projects,
  minorProjects,
} from "./data/portfolioData";
import "./collection.css";

const drawers = {
  Frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "Bootstrap",
    "React",
    "Tailwind",
    "React Native",
    "Redux",
  ],
  Backend: ["Node.js", "Express", "REST", "Prisma", "JWT"],
  Languages: ["C", "C++", "Java", "PHP", "Python", "JavaScript", "TypeScript"],
  Databases: ["MySQL", "PostgreSQL", "MongoDB", "Supabase"],
  Tools: [
    "Git",
    "GitHub",
    "Vercel",
    "Render",
    "Netlify",
    "Railway",
    "phpMyAdmin",
    "WAMP / XAMPP",
    "Canva",
    "Claude",
    "ChatGPT",
    "Gemini",
  ],
  "Soft skills": [
    "Communication",
    "Problem solving",
    "Teamwork",
    "Leadership",
    "Adaptability",
    "Time management",
  ],
};
const matches: Record<string, string[]> = {
  React: ["Portfolio Website v2", "shop.com"],
  Tailwind: ["Portfolio Website v2"],
  JavaScript: ["Portfolio Website v2", "shop.com"],
  CSS: ["Portfolio Website v2"],
  HTML: ["Portfolio Website v2"],
  "Node.js": ["Portfolio Website v2", "shop.com"],
  Express: ["Portfolio Website v2", "shop.com"],
  PostgreSQL: ["Portfolio Website v2", "shop.com"],
  REST: ["Crypto Price Tracker", "Portfolio Website v2"],
  Vercel: ["Simon Game", "Memory Card Game", "Crypto Price Tracker"],
  Render: ["Portfolio Website v2", "Deadline Zero", "Convene", "shop.com"],
  GitHub: ["Memory Card Game", "Crypto Price Tracker", "Simon Game"],
  TypeScript: ["Aman in Motion"],
  Leadership: ["CodeGeeks"],
  Teamwork: ["CodeGeeks"],
  Communication: ["Wordsmith"],
};
type Drawer = keyof typeof drawers;
const symbols = {
  Frontend: Layout,
  Backend: Server,
  Languages: Braces,
  Databases: Database,
  Tools: Wrench,
  "Soft skills": Users,
};
function Stickers({
  drawer,
  add,
  pick,
}: {
  drawer: Drawer;
  add: (s: string) => void;
  pick: (s: string) => void;
}) {
  const field = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const keys = drawers[drawer],
    Symbol = symbols[drawer];
  useEffect(() => {
    const parent = field.current!;
    const elements = Array.from(parent.querySelectorAll("button"));
    const engine = Engine.create({ enableSleeping: true });
    const runner = Runner.create();
    let frame = 0;
    let active: {
      id: number;
      index: number;
      dx: number;
      dy: number;
      start: number;
      top: number;
      dragged: boolean;
    } | null = null;
    let bodies: Body[] = [];
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    function setup() {
      const w = parent.clientWidth;
      Composite.clear(engine.world, false);
      let width = 0,
        rows = 1;
      for (const el of elements) {
        if (width + el.offsetWidth + 10 > w) {
          rows++;
          width = 0;
        }
        width += el.offsetWidth + 9;
      }
      parent.style.minHeight = Math.max(205, rows * 60 + 50) + "px";
      const h = parent.clientHeight;
      const wall = { isStatic: true };
      Composite.add(engine.world, [
        Bodies.rectangle(w / 2, h + 25, w + 80, 50, wall),
        Bodies.rectangle(-25, h / 2, 50, h * 3, wall),
        Bodies.rectangle(w + 25, h / 2, 50, h * 3, wall),
      ]);
      let left = 6,
        top = 6;
      bodies = elements.map((el, i) => {
        const bw = el.offsetWidth,
          bh = el.offsetHeight;
        if (left + bw > w - 4) {
          top += bh + 9;
          left = 6;
        }
        const body = Bodies.rectangle(left + bw / 2, top + bh / 2, bw, bh, {
          restitution: 0.38,
          friction: 0.55,
          angle: reduced ? 0 : ((i % 3) - 1) * 0.065,
        });
        left += bw + 9;
        Body.setInertia(body, Infinity);
        return body;
      });
      Composite.add(engine.world, bodies);
      if (reduced) engine.gravity.y = 0;
      render();
    }
    function render() {
      elements.forEach((el, i) => {
        const body = bodies[i];
        if (!body) return;
        el.style.transform =
          "translate(" +
          (body.position.x - el.offsetWidth / 2) +
          "px," +
          (body.position.y - el.offsetHeight / 2) +
          "px) rotate(" +
          body.angle +
          "rad)";
      });
    }
    function loop() {
      render();
      frame = requestAnimationFrame(loop);
    }
    const resize = new ResizeObserver(setup);
    resize.observe(parent);
    setup();
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !reduced) {
        Runner.run(runner, engine);
        loop();
      } else {
        Runner.stop(runner);
        cancelAnimationFrame(frame);
      }
    });
    observer.observe(parent);
    elements.forEach((el, index) => {
      el.addEventListener(
        "pointerdown",
        (e) => {
          if (active) return;
          el.setPointerCapture(e.pointerId);
          const b = bodies[index],
            bounds = parent.getBoundingClientRect();
          active = {
            id: e.pointerId,
            index,
            dx: e.clientX - bounds.left - b.position.x,
            dy: e.clientY - bounds.top - b.position.y,
            start: e.clientX,
            top: e.clientY,
            dragged: false,
          };
          Body.setStatic(b, true);
          el.style.zIndex = "5";
        },
        options,
      );
      el.addEventListener(
        "pointermove",
        (e) => {
          if (!active || active.id !== e.pointerId) return;
          const bounds = parent.getBoundingClientRect();
          if (Math.hypot(e.clientX - active.start, e.clientY - active.top) > 5)
            active.dragged = true;
          Body.setPosition(bodies[index], {
            x: e.clientX - bounds.left - active.dx,
            y: e.clientY - bounds.top - active.dy,
          });
          if (reduced) render();
        },
        options,
      );
      function release(e: PointerEvent) {
        if (!active || active.id !== e.pointerId) return;
        const body = bodies[index],
          box = parent.getBoundingClientRect(),
          target = document.querySelector(".stack")!.getBoundingClientRect();
        const drop =
          e.clientX >= target.left &&
          e.clientX <= target.right &&
          e.clientY >= target.top &&
          e.clientY <= target.bottom;
        if (e.type === "pointerup") {
          if (drop) add(keys[index]);
          if (drop || !active.dragged) pick(keys[index]);
        }
        if (
          drop ||
          e.clientX < box.left ||
          e.clientX > box.right ||
          e.clientY > box.bottom ||
          e.clientY < box.top ||
          reduced
        )
          Body.setPosition(body, {
            x: active.start - box.left - active.dx,
            y: active.top - box.top - active.dy,
          });
        Body.setStatic(body, false);
        Body.setVelocity(body, { x: 0, y: 0 });
        el.style.zIndex = "";
        active = null;
        if (reduced) render();
      }
      el.addEventListener("pointerup", release, options);
      el.addEventListener("pointercancel", release, options);
    });
    return () => {
      listeners.abort();
      resize.disconnect();
      observer.disconnect();
      Runner.stop(runner);
      cancelAnimationFrame(frame);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
    };
  }, [drawer, reduced]);
  return (
    <div className="stickers" ref={field}>
      {keys.map((name) => (
        <button
          key={name}
          data-drag
          onClick={(e) => {
            if (e.detail === 0) pick(name);
          }}
        >
          <Symbol size={16} /> {name}
        </button>
      ))}
    </div>
  );
}
export function Toolbox() {
  const [drawer, open] = useState<Drawer>("Frontend"),
    [stack, setStack] = useState<string[]>([]),
    [skill, select] = useState("React");
  const [shuffle, reset] = useState(0);
  const related = matches[skill] ?? [];
  function highlight(name: string) {
    const project = [...projects, ...minorProjects].find(
      (p) => p.title === name,
    );
    const target = project
      ? "work-" + project.id
      : name === "Aman in Motion"
        ? "home"
        : "leadership";
    const el = document.getElementById(target)!;
    if (target === "leadership" || project?.id.startsWith("mp-")) el.click();
    el.scrollIntoView({ block: "center" });
    el.focus({ preventScroll: true });
  }
  function add(name: string) {
    setStack((old) => (old.includes(name) ? old : [...old, name]));
  }
  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>("[data-project]"),
    );
    cards.forEach((c) =>
      c.classList.toggle("matched", related.includes(c.dataset.project!)),
    );
    return () => cards.forEach((c) => c.classList.remove("matched"));
  }, [skill]);
  return (
    <section id="skills" className="chapter wrap">
      <h2>The toolbox.</h2>
      <div className="bench">
        <div className="drawers">
          {(Object.keys(drawers) as Drawer[]).map((k) => (
            <button
              key={k}
              onClick={() => {
                open(k);
                select(drawers[k][0]);
              }}
              aria-pressed={drawer === k}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="tray">
          <div className="between">
            <strong>Pick a sticker or drag it into your stack.</strong>
            <button
              aria-label="Reset stickers"
              onClick={() => reset(shuffle + 1)}
            >
              <RotateCcw />
            </button>
          </div>
          <Stickers
            key={drawer + shuffle}
            drawer={drawer}
            add={add}
            pick={select}
          />
          <div className="stack">
            <strong>Your stack</strong>
            {stack.length === 0
              ? "Drop here"
              : stack.map((k) => (
                  <button
                    key={k}
                    aria-label={"Remove " + k}
                    onClick={() => setStack(stack.filter((v) => v !== k))}
                  >
                    {k} ×
                  </button>
                ))}
          </div>
          <div className="between skillInfo">
            <div aria-live="polite">
              <b>{skill}</b>
              <br />
              {related.length
                ? related.map((name) => (
                    <button
                      key={name}
                      className="related"
                      onClick={() => highlight(name)}
                    >
                      {name} ↗
                    </button>
                  ))
                : drawer}
            </div>
            <button
              className="chip"
              disabled={stack.includes(skill)}
              onClick={() => add(skill)}
            >
              {stack.includes(skill) ? "Added ✓" : "+ Add"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
const items = [
  Trophy,
  Code2,
  Medal,
  Crown,
  Award,
  BookOpen,
  GraduationCap,
  Star,
];
const labels = [
  "Contests",
  "Coding",
  "Hackathon",
  "Prefect",
  "Challenge",
  "Writing",
  "Academics",
  "Olympiad",
];
export function Shelf() {
  const [selected, pick] = useState(0);
  return (
    <section id="achievements" className="wrap chapter">
      <h2>Trophy shelf.</h2>
      <div className="shelf">
        {items.map((Icon, i) => (
          <button key={i} aria-pressed={selected === i} onClick={() => pick(i)}>
            <Icon strokeWidth={1.35} />
            <b>{labels[i]}</b>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <motion.p
          className="script prize"
          key={selected}
          initial={{ rotate: 4, scale: 0.85 }}
          animate={{ rotate: -2, scale: 1 }}
        >
          {achievements[selected]}
        </motion.p>
      </div>
    </section>
  );
}
export function Certificates() {
  const [display, set] = useState("Deck"),
    [current, show] = useState(0),
    [preview, view] = useState(false);
  const count = certificates.length,
    card = certificates[current];
  function next(dir: number) {
    show((v) => (v + count + dir) % count);
  }
  function inspect(i: number) {
    show(i);
    view(true);
  }
  return (
    <section className="chapter wrap" id="certificates">
      <h2>Certificates.</h2>
      <div className="row choices">
        {["Deck", "Fan", "List"].map((k) => (
          <button key={k} aria-pressed={display === k} onClick={() => set(k)}>
            {k}
          </button>
        ))}
      </div>
      {display === "Deck" ? (
        <div className="deck">
          <div className="pile">
            {[2, 1, 0].map((i) => {
              const c = certificates[(current + i) % count];
              return (
                <motion.button
                  className="sheet"
                  key={c.id}
                  aria-hidden={!!i}
                  tabIndex={i ? -1 : 0}
                  data-drag
                  drag={i === 0 ? "x" : false}
                  dragSnapToOrigin
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 55)
                      next(info.offset.x < 0 ? 1 : -1);
                  }}
                  animate={{
                    rotate: i === 1 ? -7 : i * 3,
                    scale: 1 - i * 0.025,
                  }}
                  onTap={() => inspect(current)}
                >
                  <img loading="lazy" src={c.image} alt={c.title} />
                </motion.button>
              );
            })}
          </div>
          <div>
            <small>
              {current + 1} / {count} · {card.date}
            </small>
            <h3>{card.title}</h3>
            <p>{card.issuer}</p>
            <div className="row">
              <button
                className="chip"
                aria-label="Previous certificate"
                onClick={() => next(-1)}
              >
                <ArrowLeft />
              </button>
              <button
                className="chip"
                aria-label="Next certificate"
                onClick={() => next(1)}
              >
                <ArrowRight />
              </button>
              <button className="textLink" onClick={() => view(true)}>
                Inspect <ExternalLink size={17} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className={display === "Fan" ? "fan" : "list"}>
          {certificates.map((c, i) => (
            <motion.button
              key={c.id}
              onClick={() => inspect(i)}
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ delay: i * 0.035 }}
              style={{ "--n": i - (count - 1) / 2 } as React.CSSProperties}
            >
              {display === "Fan" ? (
                <img src={c.image} alt={c.title} />
              ) : (
                <>
                  {c.title}
                  <small>{c.date} ↗</small>
                </>
              )}
            </motion.button>
          ))}
        </div>
      )}
      {preview && (
        <Modal label={card.title} close={() => view(false)}>
          <h3>{card.title}</h3>
          <a href={card.image} target="_blank" rel="noreferrer">
            <img className="archive" src={card.image} alt={card.title} />
          </a>
          <p>{card.description}</p>
          <a
            className="textLink"
            href={card.image}
            target="_blank"
            rel="noreferrer"
          >
            Open original ↗
          </a>
        </Modal>
      )}
    </section>
  );
}

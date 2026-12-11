import { useEffect, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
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
} from "lucide-react";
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
export function Toolbox() {
  const [drawer, open] = useState<Drawer>("Frontend");
  const [pinned, pin] = useState<string[]>([]);
  const [skill, select] = useState("HTML");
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
          {(Object.keys(drawers) as Drawer[]).map((category) => (
            <button
              key={category}
              onClick={() => {
                open(category);
                select(drawers[category][0]);
              }}
              aria-pressed={drawer === category}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="tray">
          <strong className="pinboardHeading">
            Pick a note to pin it to the board.
          </strong>
          <div className="pinboard">
            {drawers[drawer].map((name, i) => {
              const Symbol = symbols[drawer];
              const isPinned = pinned.includes(name);
              return (
                <button
                  key={name}
                  className="skillNote"
                  aria-pressed={isPinned}
                  onClick={() => {
                    select(name);
                    pin((old) =>
                      old.includes(name)
                        ? old.filter((item) => item !== name)
                        : [...old, name],
                    );
                  }}
                  style={
                    { "--tilt": `${i % 2 ? 3 : -3}deg` } as React.CSSProperties
                  }
                >
                  <span className="pin" aria-hidden="true" />
                  <Symbol size={20} />
                  <b>{name}</b>
                </button>
              );
            })}
          </div>
          <div className="pinboardDetails" aria-live="polite">
            <div>
              <strong>{skill}</strong>
              <p>
                {pinned.includes(skill)
                  ? "Pinned to your board"
                  : "Click the note to pin it"}
              </p>
            </div>
            {related.length > 0 && (
              <div className="pinboardLinks">
                {related.map((name) => (
                  <button key={name} onClick={() => highlight(name)}>
                    {name} ↗
                  </button>
                ))}
              </div>
            )}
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
  const [hovered, hover] = useState<{ index: number; shift: number } | null>(
    null,
  );
  const [pinned, pin] = useState<{ index: number; shift: number } | null>(null);
  const active = hovered ?? pinned;
  function target(index: number, button: HTMLButtonElement) {
    const bounds = button.getBoundingClientRect();
    const shelf = button.parentElement!.getBoundingClientRect();
    const cardWidth = Math.min(330, window.innerWidth * 0.82);
    const center = bounds.left + bounds.width / 2;
    const safeCenter = Math.max(
      shelf.left + cardWidth / 2,
      Math.min(center, shelf.right - cardWidth / 2),
    );
    return { index, shift: safeCenter - center };
  }
  return (
    <section id="achievements" className="wrap chapter">
      <h2>Trophy shelf.</h2>
      <div className="shelf">
        {items.map((Icon, i) => (
          <button
            key={i}
            aria-pressed={active?.index === i}
            aria-label={`${labels[i]}: ${achievements[i].replaceAll("|", " ")}`}
            style={
              {
                "--trophy-shift": `${active?.index === i ? active.shift : 0}px`,
              } as CSSProperties
            }
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse")
                hover(target(i, event.currentTarget));
            }}
            onPointerLeave={() => hover(null)}
            onClick={(event) => {
              const next = target(i, event.currentTarget);
              pin(pinned?.index === i ? null : next);
            }}
          >
            <span className="trophyFlip">
              <span className="trophyFront">
                <Icon aria-hidden="true" strokeWidth={1.35} />
              </span>
              <span
                className="trophyBack script"
                aria-hidden={active?.index !== i}
              >
                {achievements[i].split("|").map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </span>
            </span>
            <b>{labels[i]}</b>
          </button>
        ))}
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
            <p className="swipeHint">Swipe left or right</p>
          </div>
          <div className="certificateInfo">
            <small>
              {current + 1} / {count} · {card.date}
            </small>
            <h3>{card.title}</h3>
            <p>{card.issuer}</p>
            <p className="certificateDescription">{card.description}</p>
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

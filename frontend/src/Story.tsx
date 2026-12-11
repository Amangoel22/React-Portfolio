import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Gamepad2,
  Headphones,
  Keyboard,
  NotebookPen,
  Coffee,
  RotateCw,
  MapPin,
  Github,
  Linkedin,
} from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import gsap from "gsap";
import {
  education,
  personalInfo as me,
  positionsOfResponsibility,
  workExperience,
} from "./data/portfolioData";
const objects = [
  { name: "Keyboard", Icon: Keyboard, message: 'console.log("hello!")' },
  { name: "Controller", Icon: Gamepad2, message: "+1 life!" },
  { name: "Coffee", Icon: Coffee, message: "Energy restored!" },
  { name: "Notebook", Icon: NotebookPen, message: "Once upon a line of code…" },
  { name: "Headphones", Icon: Headphones, message: "Focus mode activated." },
];
function Portrait() {
  const face = useRef<HTMLDivElement>(null);
  const [active, set] = useState(-1);
  const timeout = useRef<number>();
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return;
    const node = face.current!;
    const follow = (e: PointerEvent) => {
      const b = node.getBoundingClientRect();
      if (b.bottom < 0) return;
      const x = e.clientX - b.x - b.width * 0.48,
        y = e.clientY - b.y - b.height * 0.28;
      const distance = Math.max(120, Math.hypot(x, y));
      node.style.setProperty("--dx", (x / distance) * 16 + "px");
      node.style.setProperty("--dy", (y / distance) * 8 + "px");
    };
    window.addEventListener("pointermove", follow);
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".prop").forEach((el, i) =>
        gsap.to(el, {
          xPercent: i % 2 ? -110 : 110,
          yPercent: i % 2 ? -145 : 130,
          rotation: i % 2 ? -48 : 56,
          scrollTrigger: {
            trigger: node.parentElement!,
            start: "top top",
            end: "75% top",
            scrub: true,
          },
        }),
      );
    }, node);
    return () => {
      context.revert();
      window.removeEventListener("pointermove", follow);
    };
  }, [reduced]);
  useEffect(() => () => clearTimeout(timeout.current), []);
  function act(i: number) {
    clearTimeout(timeout.current);
    set(i);
    timeout.current = window.setTimeout(() => set(-1), 2300);
  }
  return (
    <div className="studio" ref={face}>
      <div className="sunburst" />
      <div className={"avatar reaction" + active}>
        <img
          src="/aman.png"
          alt="Illustrated Aman in an orange hoodie, working at his laptop"
        />
        <svg className="eyes" viewBox="0 0 1254 1254" aria-hidden="true">
          {[
            [524, 366],
            [677, 340],
          ].map(([x, y]) => (
            <g key={x} transform={"translate(" + x + " " + y + ") rotate(-11)"}>
              <ellipse rx="30" ry="26" fill="#fff2d2" />
              <g className="gaze">
                <ellipse rx="14" ry="20" fill="#160f0e" />
                <circle r="4.8" cx="-3" cy="-10" fill="white" />
              </g>
            </g>
          ))}
        </svg>
      </div>
      {objects.map(({ name, Icon }, i) => (
        <div key={name} className={"prop prop" + i}>
          <motion.button
            data-drag
            drag
            dragSnapToOrigin
            dragElastic={0.6}
            dragTransition={{ bounceStiffness: 340, bounceDamping: 17 }}
            whileDrag={{ scale: 1.22 }}
            whileHover={{ scale: 1.12 }}
            aria-label={name}
            onTap={() => act(i)}
          >
            <Icon />
            {i === 0 && <span className="keyCaps" aria-hidden="true" />}
            {i === 1 && <span className="padButtons" aria-hidden="true" />}
            {active === 2 && i === 2 && <span className="steam">⌇⌇⌇</span>}
          </motion.button>
        </div>
      ))}
      <span className="spark">✦</span>
      <span className="spark star2">✧</span>
      <span role="status" className="bubble">
        {objects[active]?.message}
      </span>
    </div>
  );
}
export function Hero() {
  return (
    <section id="home" className="wrap front">
      <div className="intro">
        <div className="script hello">
          Hey, I’m{" "}
          <svg viewBox="0 0 96 48" width="88" aria-hidden="true">
            <path
              d="M3 15Q55 -4 81 38l-22 -7M81 38l-2 -20"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <h1 className="name" aria-label="Aman Goel">
          {["AMAN", "GOEL"].map((word, i) => (
            <span key={word}>
              {[...word].map((l, j) => (
                <motion.b
                  key={j}
                  whileHover={{ rotate: j % 2 ? 6 : -6, y: -12 }}
                  whileTap={{ scale: 0.88 }}
                >
                  {l}
                </motion.b>
              ))}
              {i === 1 && <i>.</i>}
            </span>
          ))}
        </h1>
        <p>
          Full-stack developer. Curious human.
          <br />
          Occasional gamer.
        </p>
        <div className="row">
          <a href="#projects" className="pill orange magnet">
            View projects <ArrowUpRight />
          </a>
          <a href="#about" className="textLink">
            About me <ArrowDown size={18} />
          </a>
        </div>
      </div>
      <Portrait />
      <div className="heroFoot">
        <span>
          <MapPin size={16} /> Delhi, India
        </span>
        <a href="#about" className="scrollDown">
          <ArrowDown size={16} /> Scroll to explore
        </a>
        <span>
          <a href={me.githuburl} aria-label="GitHub">
            <Github size={20} />
          </a>
          <a href={me.linkedinUrl} aria-label="LinkedIn">
            <Linkedin size={20} />
          </a>
        </span>
      </div>
    </section>
  );
}
const bios = [
  [
    "Developer",
    "I’m a curious developer who enjoys turning messy ideas into simple, useful experiences. I care about the little details that make something feel good to use.",
  ],
  [
    "Writer",
    "I love finding the right words for an idea. Writing helps me slow down, notice more, and tell stories that people actually want to read.",
  ],
  [
    "Gamer",
    "I love playing games, getting lost in new worlds, and figuring out how they work. A good game always gives me one more reason to keep exploring.",
  ],
];
export function About() {
  const [side, setSide] = useState(0),
    [flip, turn] = useState(false);
  const x = useMotionValue(0),
    rotate = useTransform(x, [-95, 0, 95], [-21, -7, 16]);
  return (
    <section id="about" className="wrap chapter bio">
      <div className="polaroidZone">
        <motion.button
          data-drag
          drag
          dragMomentum={false}
          dragConstraints={{ top: -45, left: -55, right: 55, bottom: 45 }}
          style={{ x, rotate }}
          className="polaroid"
          aria-label="Flip portrait"
          onTap={() => turn(!flip)}
        >
          <span className={"photo " + (flip ? "back" : "")}>
            <img src={me.portfolioImage} alt="Aman Goel" />
            <span className="script">
              Curious mind. Many stories. Always building.
            </span>
          </span>
          <span className="script">
            {flip ? "Back to me" : "That’s me!"} <RotateCw size={20} />
          </span>
        </motion.button>
        <button className="note script" onClick={() => setSide((side + 1) % 3)}>
          P.S. There’s more ↗
        </button>
      </div>
      <div>
        <h2>
          A little
          <br />
          about me.
        </h2>
        <div className="row choices">
          {bios.map(([name], i) => (
            <button
              key={name}
              aria-pressed={side === i}
              onClick={() => setSide(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <motion.p
          aria-live="polite"
          className="bioCopy"
          key={side}
          initial={{ x: 15, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
        >
          {bios[side][1]}
        </motion.p>
        <a
          className="textLink"
          href={["#projects", "#achievements", "#playground"][side]}
        >
          {
            ["Explore my projects", "Visit the trophy shelf", "Play a round"][
              side
            ]
          }{" "}
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}
const stops = [
  ...[...education].reverse().map((e, i) => ({
    name: i ? "GGSIPU" : "Goodley Public School",
    period: e.period,
    title: e.title,
    body: [e.institution, e.grade],
  })),
  ...[...workExperience].reverse().map((e, i) => ({
    name: ["DRDO", "Airports Authority of India (AAI)", "TO THE NEW"][i],
    period: e.period,
    title: e.title,
    body: [
      e.organisation,
      e.id === "we-1" ? "Noida" : "Delhi",
      e.description,
    ].filter(Boolean),
  })),
  {
    name: "Leadership",
    title: "Beyond the classroom",
    period: "Campus roles",
    body: [],
  },
];
export function Journey() {
  const [selected, select] = useState(() =>
    window.innerWidth <= 760 ? stops.length - 2 : 0,
  );
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    function arrive() {
      if (innerWidth <= 760) return;
      const b = ref.current!.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, -b.top / (b.height - innerHeight)),
      );
      select(
        Math.max(
          0,
          Math.min(stops.length - 1, Math.round(progress * (stops.length - 1))),
        ),
      );
    }
    arrive();
    window.addEventListener("scroll", arrive);
    return () => window.removeEventListener("scroll", arrive);
  }, []);
  function choose(index: number) {
    select(index);
    if (innerWidth <= 760) return;
    const section = ref.current!;
    const top = scrollY + section.getBoundingClientRect().top;
    const distance = section.offsetHeight - innerHeight;
    window.scrollTo({
      top: top + (distance * index) / (stops.length - 1),
      behavior: "instant",
    });
  }
  const stop = stops[selected];
  return (
    <section id="experience" className="journeyTrack" ref={ref}>
      <div className="journeySticky wrap">
        <h2>
          Experience &amp;
          <br />
          Education.
        </h2>
        <div className="route">
          <div className="stations">
            <div className="rail">
              <motion.div
                className="timelineMarker"
                animate={{ top: (selected * 100) / (stops.length - 1) + "%" }}
              />
            </div>
            {stops.map((station, i) => (
              <button
                id={station.name === "Leadership" ? "leadership" : undefined}
                key={station.name}
                aria-pressed={i === selected}
                onClick={() => choose(i)}
              >
                {station.name}
              </button>
            ))}
          </div>
          <motion.article
            key={selected}
            className="ticket"
            initial={{ rotate: -4, y: 15 }}
            animate={{ rotate: 1, y: 0 }}
          >
            <div className="between">
              <small>CHAPTER {String(selected + 1).padStart(2, "0")}</small>
            </div>
            <h3>{stop.title}</h3>
            <b>{stop.period}</b>
            <div className="ticketBody" data-lenis-prevent>
              {stop.name === "Leadership"
                ? positionsOfResponsibility.map((role) => (
                    <div className="leadershipRole" key={role.id}>
                      <h4>{role.title}</h4>
                      <p>{role.organisation}</p>
                      <small>{role.period}</small>
                      <ul>
                        {(role.bullets || role.description || []).map(
                          (item) => (
                            <li key={item}>{item}</li>
                          ),
                        )}
                      </ul>
                    </div>
                  ))
                : stop.body.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="stub">
              <i />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  ArrowRight,
  ScanFace,
  Plane,
  Cloud,
  Users,
  Timer,
  Ticket,
  Files,
  Check,
  ShoppingCart,
  Shirt,
  Trees,
  RotateCcw,
  MousePointer2,
  FolderOpen,
} from "lucide-react";
import { projects, minorProjects, type Project } from "./data/portfolioData";
import { Modal } from "./UI";
import "./projects.css";

const studies = [
  {
    index: 1,
    kind: "trace",
    line: "Video forensics",
    problem: "How can you examine a suspicious video beyond a single verdict?",
    approach:
      "DeepTrace pairs deepfake detection with a closer look at the video evidence.",
    challenge:
      "Communicating uncertainty while keeping the result easy to understand.",
    tech: "AI · Video analysis",
    action: "Compare the frames",
  },
  {
    index: 4,
    kind: "clock",
    line: "Focus & planning",
    problem: "A deadline tells you when to finish. When should you start?",
    approach:
      "Deadline Zero breaks work into scheduled focus sessions with progress reports and recommendations.",
    challenge:
      "Keeping detailed analytics out of the way during a focus session.",
    tech: "Scheduling · Productivity analytics",
    action: "Try a focus sprint",
  },
  {
    index: 5,
    kind: "event",
    line: "Event operations",
    problem: "Who has the room keys, and who is handling check-in?",
    approach:
      "Convene puts participants, responsibilities, equipment and issue tracking on one event board.",
    challenge: "Keeping ownership clear when plans change during an event.",
    tech: "Web application · Task management",
    action: "Run the event board",
  },
  {
    index: 3,
    kind: "air",
    line: "Runway safety",
    problem: "A small object on a runway can be difficult to spot.",
    approach:
      "During my AAI internship I built a web app that flags potential hazards and alerts controllers.",
    challenge:
      "Making an alert immediately visible without obscuring the runway view.",
    tech: "Computer vision · Real-time alerts",
    action: "Explore the runway",
  },
  {
    index: 2,
    kind: "files",
    line: "Complaint management",
    problem: "How can staff follow a complaint from intake to resolution?",
    approach:
      "At DRDO I built a responsive dashboard for logging, assigning and tracking complaints.",
    challenge: "Making the next action clear for every status.",
    tech: "Full-stack application · Workflow tracking",
    action: "Resolve a sample issue",
  },
  {
    index: 0,
    kind: "browser",
    line: "Personal website",
    problem: "My projects and contact details needed a single home.",
    approach:
      "I built a React portfolio with theme switching and a form that saves messages through a backend.",
    challenge:
      "Keeping a long list of work and qualifications easy to navigate on mobile.",
    tech: "React · Express · PostgreSQL",
    action: "Explore the old site",
  },
];
type Study = (typeof studies)[number];
function Scene({ kind }: { kind: string }) {
  return (
    <div className={"scene " + kind} aria-hidden="true">
      {kind === "trace" && (
        <>
          <div className="facePlate">
            <ScanFace />
            <i />
          </div>
          <span className="crosshair">+</span>
        </>
      )}
      {kind === "clock" && (
        <>
          <div className="taskList">
            {[0, 1, 2].map((n) => (
              <span key={n}>
                <Check /> ━━━
              </span>
            ))}
          </div>
          <div className="clockFace">
            <Timer />
            <i />
          </div>
        </>
      )}
      {kind === "event" && (
        <>
          <Users />
          <div className="pass">
            <Ticket /> ADMIT ONE <i />
          </div>
          <div className="pass second">CONVENE ✳</div>
        </>
      )}
      {kind === "air" && (
        <>
          <Cloud />
          <Cloud />
          <svg className="trail" viewBox="0 0 400 200">
            <path
              d="M-4 160C124 120 206 208 184 101S85 167 243 114Q277 100 328 32"
              stroke="currentColor"
              strokeWidth="3"
              strokeDasharray="6 7"
              fill="none"
            />
          </svg>
          <Plane />
        </>
      )}
      {kind === "files" && (
        <>
          <FolderOpen />
          <Files />
          <span>RESOLVED</span>
        </>
      )}
      {kind === "browser" && (
        <>
          {[1, 2, 3].map((n) => (
            <div className="window" key={n}>
              <small>● ● ●</small>
              <strong>AG.</strong>
            </div>
          ))}
          <MousePointer2 />
        </>
      )}
    </div>
  );
}
function Focus() {
  const [left, set] = useState(60),
    [running, run] = useState(false);
  useEffect(() => {
    if (!running) return;
    const end = Date.now() + left * 1000;
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      set(seconds);
      if (!seconds) run(false);
    }, 200);
    return () => clearInterval(timer);
  }, [running]);
  return (
    <div className="row">
      <strong className="digits">
        {left
          ? left === 60
            ? "01:00"
            : "00:" + String(left).padStart(2, "0")
          : "Done!"}
      </strong>
      <button className="chip" disabled={!left} onClick={() => run(!running)}>
        {running ? "Pause" : left === 60 ? "Start" : "Resume"}
      </button>
      <button
        aria-label="Reset timer"
        onClick={() => {
          run(false);
          set(60);
        }}
      >
        <RotateCcw />
      </button>
    </div>
  );
}
function Runway() {
  const [hazard, toggle] = useState(false),
    [flying, setFly] = useState(false);
  return (
    <>
      <div className={"runway " + (flying ? "takeoff" : "")}>
        <Plane />
        {hazard && <span>◆</span>}
      </div>
      <div className="row">
        <button
          className="chip"
          onClick={() => {
            toggle(!hazard);
            setFly(false);
          }}
        >
          {hazard ? "Clear debris" : "Add debris"}
        </button>
        <button
          disabled={hazard}
          className="chip"
          onClick={() => setFly(!flying)}
        >
          {flying ? "Reset flight" : "Take off"}
        </button>
        <strong role="status">
          {hazard ? "Object flagged · Hold" : "Runway clear"}
        </strong>
      </div>
    </>
  );
}
function ProjectDemo({ study }: { study: Study }) {
  const [level, set] = useState(50),
    [stage, advance] = useState(0),
    [tasks, assign] = useState([false, false, false]);
  switch (study.kind) {
    case "trace":
      return (
        <>
          <div className="compare">
            <img src="/profile/profile.jpeg" alt="Portrait comparison" />
            <div style={{ clipPath: "inset(0 0 0 " + level + "%)" }} />
            <i style={{ left: level + "%" }} />
          </div>
          <label>
            Original / simulated analysis
            <input
              aria-label="Compare frames"
              type="range"
              value={level}
              onChange={(e) => set(+e.target.value)}
            />
          </label>
        </>
      );
    case "clock":
      return <Focus />;
    case "event":
      return (
        <>
          <strong>{tasks.filter(Boolean).length} / 3 ready</strong>
          {[
            "Set up stage · Production",
            "Open check-in · Hosts",
            "Test projector · AV",
          ].map((label, i) => (
            <label key={label} className="check">
              <input
                type="checkbox"
                checked={tasks[i]}
                onChange={() => assign(tasks.map((v, k) => (i === k ? !v : v)))}
              />
              {label}
            </label>
          ))}
        </>
      );
    case "files":
      return (
        <>
          <p>Ticket #104 · Projector offline</p>
          <div className="row">
            <strong aria-live="polite">
              {
                ["Received", "Assigned to IT", "In progress", "Resolved ✓"][
                  stage
                ]
              }
            </strong>
            <button className="chip" onClick={() => advance((stage + 1) % 4)}>
              {["Assign", "Start work", "Resolve", "New ticket"][stage]} →
            </button>
          </div>
        </>
      );
    case "air":
      return <Runway />;
    default:
      return (
        <>
          <div className="row">
            {["Home", "Projects", "About"].map((v, i) => (
              <button
                className="chip"
                key={v}
                aria-pressed={stage === i}
                onClick={() => advance(i)}
              >
                {v}
              </button>
            ))}
          </div>
          {stage === 0 ? (
            <img
              className="archive"
              alt="Original landing page"
              src="/projects/portfoliov2.png"
            />
          ) : stage === 1 ? (
            <div className="oldGrid">
              {projects.map((p) => (
                <img key={p.id} src={p.image} alt={p.title} />
              ))}
            </div>
          ) : (
            <p>
              Aman Goel · Full-Stack Developer &amp; AI Enthusiast · Delhi,
              India
            </p>
          )}
        </>
      );
  }
}
function Links({ project }: { project: Project }) {
  return (
    <div className="row">
      {project.liveUrl && (
        <a
          className="textLink"
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
        >
          Live site <ArrowUpRight size={18} />
        </a>
      )}
      {project.codeUrl && (
        <a
          className="textLink"
          href={project.codeUrl}
          target="_blank"
          rel="noreferrer"
        >
          Source code <ArrowUpRight size={18} />
        </a>
      )}
    </div>
  );
}
function CaseStudy({ study, close }: { study: Study; close: () => void }) {
  const project = projects[study.index];
  return (
    <Modal label={project.title} close={close}>
      <div className="case">
        <small>{study.line}</small>
        <h3>{project.title}</h3>
        <p>{study.problem}</p>
        <div className={"demo " + study.kind + "Demo"}>
          <h4>{study.action}</h4>
          <ProjectDemo study={study} />
        </div>
        <h4>How I approached it</h4>
        <p>{study.approach}</p>
        <h4>The challenge</h4>
        <p>{study.challenge}</p>
        <strong>{study.tech}</strong>
        {study.kind !== "browser" && (
          <img
            className="archive"
            src={project.image}
            alt={project.title + " screenshot"}
          />
        )}
        <Links project={project} />
      </div>
    </Modal>
  );
}
export function Projects() {
  const [open, choose] = useState<Study | null>(null);
  return (
    <section className="wrap chapter" id="projects">
      <h2>Featured work.</h2>
      <div className="projectGrid">
        {studies.map((s) => (
          <button
            id={"work-" + projects[s.index].id}
            data-project={projects[s.index].title}
            className="projectCard"
            key={s.kind}
            onClick={() => choose(s)}
          >
            <Scene kind={s.kind} />
            <div className="between">
              <div>
                <small>{s.line}</small>
                <h3>{projects[s.index].title}</h3>
              </div>
              <ArrowUpRight />
            </div>
          </button>
        ))}
      </div>
      {open && <CaseStudy study={open} close={() => choose(null)} />}
    </section>
  );
}

function shuffle() {
  const cards = ["✿", "✿", "★", "★", "☀", "☀", "♥", "♥"];
  for (let i = 7; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}
function Memory() {
  const [cards, deal] = useState(shuffle),
    [turned, flip] = useState<number[]>([]),
    [done, match] = useState<number[]>([]);
  useEffect(() => {
    if (turned.length !== 2) return;
    const id = setTimeout(() => {
      if (cards[turned[0]] === cards[turned[1]])
        match((prev) => prev.concat(turned));
      flip([]);
    }, 650);
    return () => clearTimeout(id);
  }, [turned, cards]);
  return (
    <>
      <div className="between">
        <b>
          {done.length === 8
            ? "You found them all!"
            : done.length / 2 + " / 4 pairs"}
        </b>
        <button
          onClick={() => {
            deal(shuffle());
            flip([]);
            match([]);
          }}
        >
          Shuffle ↻
        </button>
      </div>
      <div className="memory">
        {cards.map((v, i) => {
          const up = done.includes(i) || turned.includes(i);
          return (
            <button
              key={i}
              aria-label={"Card " + (i + 1) + (up ? " " + v : "")}
              className={up ? "up" : ""}
              disabled={up || turned.length === 2}
              onClick={() => flip([...turned, i])}
            >
              {up ? v : "?"}
            </button>
          );
        })}
      </div>
    </>
  );
}
function Pattern() {
  const [seq, set] = useState<number[]>([]),
    [lit, light] = useState(-1),
    [mode, status] = useState("Start"),
    [step, advance] = useState(0);
  function play(next: number[]) {
    status("Watch");
    advance(0);
    set(next);
  }
  useEffect(() => {
    if (!seq.length) return;
    const timers = seq.flatMap((v, i) => [
      setTimeout(() => light(v), 350 + i * 710),
      setTimeout(
        () => {
          light(-1);
          if (i === seq.length - 1) status("Your turn");
        },
        820 + i * 710,
      ),
    ]);
    return () => timers.forEach(clearTimeout);
  }, [seq]);
  function press(i: number) {
    if (seq[step] !== i) {
      status("Try again");
      return;
    }
    if (step + 1 === seq.length) {
      if (seq.length === 6) status("You win! Play again");
      else play([...seq, Math.floor(Math.random() * 4)]);
    } else advance(step + 1);
  }
  const busy = mode === "Watch" || mode === "Your turn";
  return (
    <>
      <div className="between">
        <b>Round {seq.length} / 6</b>
        <button
          aria-live="polite"
          className="chip"
          disabled={busy}
          onClick={() => play([Math.floor(Math.random() * 4)])}
        >
          {mode}
        </button>
      </div>
      <div className="pads">
        {["◆", "♥", "★", "●"].map((v, i) => (
          <button
            key={i}
            disabled={mode !== "Your turn"}
            className={i === lit ? "lit" : ""}
            onClick={() => press(i)}
          >
            {v}
          </button>
        ))}
      </div>
    </>
  );
}
const values = [36, 54, 51, 62, 57, 31, 46, 68, 74, 61, 84, 75, 88];
function Market() {
  const [i, set] = useState(6);
  return (
    <>
      <div className="between">
        Sample prices · {i + 8}:00 <strong>${values[i]}</strong>
      </div>
      <svg viewBox="0 0 260 110" width="100%" aria-label="Sample price changes">
        <polyline
          points={values.map((v, k) => k * 20 + 10 + "," + (105 - v)).join(" ")}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        />
        <circle cx={i * 20 + 10} cy={105 - values[i]} r="6" fill="#ff5128" />
      </svg>
      <input
        type="range"
        aria-label="Scrub sample prices"
        max={12}
        value={i}
        onChange={(e) => set(+e.target.value)}
      />
    </>
  );
}
function Air() {
  const [aqi, set] = useState(70);
  return (
    <>
      <label>
        Simulated AQI · {aqi}
        <div
          className="forest"
          style={{ filter: "grayscale(" + aqi / 300 + ")" }}
        >
          <Trees />
          <Trees />
          <Cloud />
          <div style={{ opacity: aqi / 360 }} />
        </div>
        <input
          type="range"
          max="300"
          value={aqi}
          onChange={(e) => set(+e.target.value)}
        />
      </label>
    </>
  );
}
function Shop() {
  const [count, set] = useState(0);
  const cart = useRef<HTMLDivElement>(null);
  function add() {
    set((n) => n + 1);
  }
  return (
    <>
      <div>Drag or tap a shirt to add it.</div>
      <div className="between store">
        <motion.button
          aria-label="Add shirt"
          data-drag
          drag
          dragSnapToOrigin
          onTap={(_, info) => {
            if (!info.point) return;
            const b = cart.current!.getBoundingClientRect();
            if (
              info.point.x < b.left ||
              info.point.x > b.right ||
              info.point.y < b.top ||
              info.point.y > b.bottom
            )
              add();
          }}
          onDragEnd={(_, info) => {
            const b = cart.current!.getBoundingClientRect();
            if (
              info.point.x - scrollX >= b.left &&
              info.point.x - scrollX <= b.right &&
              info.point.y - scrollY >= b.top &&
              info.point.y - scrollY <= b.bottom
            )
              add();
          }}
        >
          <Shirt />
        </motion.button>
        <ArrowRight />
        <div ref={cart}>
          <ShoppingCart />
          <strong aria-live="polite">{count}</strong>
        </div>
      </div>
      <button onClick={() => set(0)}>Empty cart</button>
    </>
  );
}
const arcade = [
  { index: 2, Demo: Memory },
  { index: 3, Demo: Pattern },
  { index: 4, Demo: Market },
  { index: 0, Demo: Air },
  { index: 1, Demo: Shop },
];
export function Playground() {
  const [game, select] = useState(0);
  const [imageOpen, showImage] = useState(false);
  useEffect(() => {
    function jump() {
      const index = arcade.findIndex(
        (entry) => "#work-" + minorProjects[entry.index].id === location.hash,
      );
      if (index !== -1) select(index);
    }
    jump();
    window.addEventListener("hashchange", jump);
    return () => window.removeEventListener("hashchange", jump);
  }, []);
  const { Demo, index } = arcade[game],
    project = minorProjects[index];
  return (
    <section className="arcade chapter" id="playground">
      <div className="wrap">
        <h2>The playground.</h2>
        <div className="cabinet">
          <div>
            {arcade.map(({ index }, i) => (
              <button
                id={"work-" + minorProjects[index].id}
                data-project={minorProjects[index].title}
                key={index}
                aria-pressed={game === i}
                onClick={() => {
                  select(i);
                  showImage(false);
                }}
              >
                {minorProjects[index].title}
                <ArrowRight />
              </button>
            ))}
            <Links project={project} />
          </div>
          <div className="playgroundWork">
            <div className="playgroundInfo" key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <button
                className="chip"
                aria-pressed={imageOpen}
                onClick={() => showImage(!imageOpen)}
              >
                {imageOpen ? "Back to game" : "View project image"}{" "}
                <ArrowUpRight size={17} />
              </button>
            </div>
            <div className="machine">
              <div className="screen" key={project.id + String(imageOpen)}>
                {imageOpen ? (
                  <img
                    className="playgroundImage"
                    src={project.image}
                    alt={project.title + " project screenshot"}
                  />
                ) : (
                  <Demo />
                )}
              </div>
              <div className="between">
                <span>✜</span>
                <span>● ●</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

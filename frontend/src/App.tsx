import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowUp,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Hero, About, Journey } from "./Story";
import { Projects, Playground } from "./Projects";
import { Toolbox, Shelf, Certificates } from "./Collection";
import Letter from "./Letter";

gsap.registerPlugin(ScrollTrigger);
const chapters = [
  "Home",
  "About",
  "Experience",
  "Projects",
  "Playground",
  "Skills",
  "Achievements",
  "Certificates",
  "Contact",
];
function Navigation() {
  const [menu, toggle] = useState(false),
    [dark, night] = useState(
      document.documentElement.classList.contains("dark"),
    );
  const [current, set] = useState(0);
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const sections = chapters.map((id) =>
      document.getElementById(id.toLowerCase())!,
    );
    function update() {
      let i = 0;
      sections.forEach((el, n) => {
        if (el.getBoundingClientRect().top < innerHeight * 0.42) i = n;
      });
      set(i);
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") toggle(false);
    };
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("keydown", escape);
    };
  }, []);
  function theme() {
    night(!dark);
    document.documentElement.classList.toggle("dark", !dark);
    try {
      localStorage.theme = dark ? "light" : "dark";
    } catch {}
  }
  return (
    <>
      <header className={"mast " + (current ? "compact" : "")}>
        <div className="wrap bar">
          <a className="logo" href="#home" onClick={() => toggle(false)}>
            <img src="/mark.svg" alt="" />
            Aman Goel
          </a>
          <nav>
            {[1, 2, 3, 4].map((i) => (
              <a
                key={i}
                href={"#" + chapters[i].toLowerCase()}
                aria-current={current === i ? "location" : undefined}
                onClick={() => toggle(false)}
              >
                {chapters[i]}
              </a>
            ))}
            <button aria-expanded={menu} onClick={() => toggle(!menu)}>
              More <ChevronDown size={15} />
            </button>
          </nav>
          <button
            className="theme"
            onClick={theme}
            aria-label="Toggle day and night"
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a
            className="pill ink magnet"
            href="#contact"
            onClick={() => toggle(false)}
          >
            Let's talk <ArrowUpRight size={18} />
          </a>
          <button
            className="hamb"
            aria-expanded={menu}
            aria-label="Section index"
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
      </header>
      {menu && (
        <div className="indexLayer" onClick={() => toggle(false)}>
          <motion.div
            className="index"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {chapters.map((name, i) => (
              <a
                key={name}
                aria-current={current === i ? "location" : undefined}
                href={"#" + name.toLowerCase()}
              >
                <small>0{i + 1}</small>
                {name}
                <ArrowUpRight />
              </a>
            ))}
          </motion.div>
        </div>
      )}
    </>
  );
}
// Recalculate the ink path from real element positions whenever the layout changes.
function Thread() {
  const line = useRef<SVGPathElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const pen = line.current!,
      canvas = pen.ownerSVGElement!,
      page = canvas.parentElement!;
    let trigger: ScrollTrigger | undefined;
    function measure() {
      const bounds = page.getBoundingClientRect(),
        w = bounds.width,
        x = Math.max(9, w * 0.027);
      const rect = (selector: string) => {
        const r = document.querySelector(selector)!.getBoundingClientRect();
        return {
          x: r.x - bounds.x,
          y: r.y - bounds.y,
          w: r.width,
          h: r.height,
        };
      };
      const name = rect(".name"),
        photo = rect(".polaroidZone"),
        train = rect(".rail"),
        wire = rect(".bench"),
        post = rect(".paperArea");
      canvas.setAttribute("height", String(bounds.height));
      const y = name.y + name.h + 4,
        mid = photo.y + photo.h / 2,
        r = photo.w / 2 + 12,
        c = photo.x + photo.w / 2;
      const railX = train.x + train.w / 2;
      let d = `M ${name.x + name.w} ${y - 7}
        Q ${name.x + name.w * 0.54} ${y + 12} ${name.x - 5} ${y}
        C ${x - 20} ${y} ${x} ${y + 120} ${x} ${y + 145}
        L ${x} ${mid - 105} Q ${x} ${mid} ${c - r} ${mid}
        a ${r} ${photo.h * 0.49} -12 1 1 .1 1
        Q ${x} ${mid} ${x} ${mid + 110}
        V ${train.y - 42} Q ${x} ${train.y} ${railX} ${train.y}
        v ${train.h} Q ${railX} ${train.y + train.h + 34} ${x} ${train.y + train.h + 34}`;
      document.querySelectorAll(".projectCard").forEach((el, i) => {
        const b = el.getBoundingClientRect();
        const py = b.y - bounds.y + b.height * 0.48;
        if (i % 2 === 0 || w <= 760) d += ` V ${py - 55} q 0 45 24 50 t -24 50`;
      });
      const wy = wire.y + wire.h * 0.5;
      const end = post.y + post.h * 0.73;
      d += ` V ${wy - 88} C ${x} ${wy} ${wire.x} ${wy - 12} ${wire.x + 6} ${wy}
        S ${x} ${wy + 15} ${x} ${wy + 95}
        V ${end - 100} Q ${x} ${end + 80} ${post.x + post.w * 0.5} ${end}`;
      pen.setAttribute("d", d);
      trigger?.kill();
      const len = pen.getTotalLength();
      pen.style.strokeDasharray = String(len);
      const draw = (progress: number) => {
        pen.style.strokeDashoffset = String(len * (1 - progress));
      };
      if (reduced) {
        draw(1);
        return;
      }
      // Map scroll height to path distance, including the portrait loop.
      const samples = Array.from(
        { length: 601 },
        (_, i) => pen.getPointAtLength((len * i) / 600).y,
      );
      const paint = () => {
        const edge = scrollY + innerHeight * 0.92;
        let i = 0;
        while (i < 600 && samples[i] < edge) i++;
        draw(Math.max(0.035, i / 600));
      };
      trigger = ScrollTrigger.create({ start: 0, end: "max", onUpdate: paint });
      paint();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(page);
    measure();
    return () => {
      observer.disconnect();
      trigger?.kill();
    };
  }, [reduced]);
  return (
    <svg className="thread" aria-hidden="true" width="100%">
      <path
        ref={line}
        stroke="var(--fire)"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
function Effects() {
  const reduced = useReducedMotion();
  const cursor = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (reduced || !matchMedia("(pointer:fine)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      duration: 0.75,
      prevent: (el) => el.closest("dialog,.indexLayer") !== null,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tip = cursor.current!;
    function move(e: PointerEvent) {
      const el = (e.target as Element).closest(
        "a,button,[data-drag],input,textarea,dialog",
      );
      tip.style.transform =
        "translate(" + e.clientX + "px," + e.clientY + "px)";
      tip.dataset.mode = el?.closest("[data-drag]")
        ? "drag"
        : el?.matches("a,button")
          ? "click"
          : el
            ? "hide"
            : "";
    }
    const magnets = Array.from(
      document.querySelectorAll<HTMLElement>(".magnet"),
    );
    function attract(e: PointerEvent) {
      const el = e.currentTarget as HTMLElement,
        b = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - b.left - b.width / 2) * 0.16,
        y: (e.clientY - b.top - b.height / 2) * 0.24,
        duration: 0.22,
        overwrite: true,
      });
    }
    function release(e: PointerEvent) {
      gsap.to(e.currentTarget, {
        x: 0,
        y: 0,
        ease: "elastic.out(1,.45)",
        duration: 0.7,
      });
    }
    magnets.forEach((el) => {
      el.addEventListener("pointermove", attract);
      el.addEventListener("pointerleave", release);
    });
    window.addEventListener("pointermove", move);
    return () => {
      lenis.destroy();
      window.removeEventListener("pointermove", move);
      magnets.forEach((el) => {
        el.removeEventListener("pointermove", attract);
        el.removeEventListener("pointerleave", release);
      });
    };
  }, [reduced]);
  return <span ref={cursor} className="cursor" aria-hidden="true" />;
}
export default function App() {
  return (
    <>
      <Navigation />
      <main>
        <Thread />
        <Hero />
        <About />
        <Journey />
        <Projects />
        <Playground />
        <Toolbox />
        <Shelf />
        <Certificates />
        <Letter />
      </main>
      <footer className="wrap">
        <b>© {new Date().getFullYear()} Aman Goel</b>
        <a href="#home">
          Back to top <ArrowUp size={17} />
        </a>
      </footer>
      <Effects />
    </>
  );
}

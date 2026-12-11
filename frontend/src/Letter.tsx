import { useState, useRef, type FormEvent } from "react";
import { useReducedMotion } from "motion/react";
import {
  Github,
  Linkedin,
  Mail,
  Code2,
  Send,
  PenTool,
  Sun,
} from "lucide-react";
import { personalInfo as me } from "./data/portfolioData";
import "./letter.css";

const flightPath = "M250 175 C362 66 455 214 325 199 Q235 149 550 -35";
const stamps = [
  { title: "Email", url: "mailto:" + me.email, Icon: Mail },
  { title: "GitHub", url: me.githuburl, Icon: Github },
  { title: "LinkedIn", url: me.linkedinUrl, Icon: Linkedin },
  { title: "LeetCode", url: me.leetcodeUrl, Icon: Code2 },
];
function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}
export default function Letter() {
  const [state, change] = useState<"ready" | "fold" | "fly" | "sent" | "error">(
    "ready",
  );
  const reduced = useReducedMotion(),
    locked = useRef(false);
  const busy = state === "fold" || state === "fly";
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (locked.current) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(
      Array.from(new FormData(form), ([k, v]) => [k, String(v).trim()]),
    );
    if (!data.name || !data.email || !data.message) {
      change("error");
      return;
    }
    locked.current = true;
    change("fold");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 45000);
    try {
      const [res] = await Promise.all([
        fetch(
          import.meta.env.VITE_CONTACT_URL ||
            "https://react-portfolio-backend-nge7.onrender.com/contact",
          {
            method: "POST",
            body: JSON.stringify(data),
            headers: { "Content-Type": "application/json" },
            signal: controller.signal,
          },
        ),
        wait(reduced ? 0 : 1400),
      ]);
      if (!res.ok || !(await res.json()).success)
        throw new Error("Delivery failed");
      change("fly");
      await wait(reduced ? 0 : 1550);
      form.reset();
      change("sent");
    } catch {
      change("error");
    } finally {
      clearTimeout(timeout);
      locked.current = false;
    }
  }
  return (
    <section className="post chapter" id="contact">
      <div className="wrap desk">
        <div>
          <h2>
            Let’s make
            <br />
            something<span>.</span>
          </h2>
          <a className="textLink" href={"mailto:" + me.email}>
            {me.email}
          </a>
          <div className="stamps">
            {stamps.map(({ title, url, Icon }) => (
              <a key={title} href={url} aria-label={title}>
                <Icon />
                {title}
              </a>
            ))}
          </div>
        </div>
        <div className={"paperArea " + state}>
          <form
            onSubmit={submit}
            className="letterPaper"
            aria-label="Send Aman a letter"
            aria-busy={busy}
            ref={(node) => {
              if (node) node.inert = busy || state === "sent";
            }}
            style={{ visibility: state === "sent" ? "hidden" : undefined }}
          >
            <div className="between">
              <strong className="script">Hey Aman,</strong>
              <Sun className="seal" />
            </div>
            <textarea
              required
              name="message"
              aria-label="Message"
              placeholder="I came across your profile and …"
              rows={4}
              maxLength={4000}
            />
            <label>
              From
              <input
                required
                name="name"
                placeholder="Your name"
                autoComplete="name"
                maxLength={120}
              />
            </label>
            <label>
              Email
              <input
                required
                name="email"
                placeholder="you@example.com"
                type="email"
                autoComplete="email"
              />
            </label>
            <button disabled={busy} className="pill orange magnet">
              Fold &amp; send <Send size={18} />
            </button>
            <PenTool className="pen" />
          </form>
          {state === "fold" && (
            <div className="envelope" aria-hidden="true">
              <i />
              <b>
                <Sun />
              </b>
            </div>
          )}
          {state === "fly" && (
            <div className="flight">
              <svg viewBox="0 0 500 340" aria-hidden="true">
                <path
                  d="M0 260 Q180 315 250 175"
                  fill="none"
                  stroke="var(--fire)"
                  strokeWidth="4"
                />
                <path
                  d={flightPath}
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  fill="none"
                  stroke="var(--fire)"
                  strokeWidth="4"
                >
                  <animate
                    attributeName="stroke-dashoffset"
                    from="1"
                    to="0"
                    dur="1.4s"
                    fill="freeze"
                  />
                </path>
                <g>
                  <animateMotion
                    path={flightPath}
                    dur="1.4s"
                    rotate="auto"
                    fill="freeze"
                  />
                  <path
                    d="M40 0 L-32 -26 L-19 0 L-32 26 Z M40 0H-19"
                    fill="var(--yellow)"
                    stroke="#191916"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>
            </div>
          )}
          <div role="status">
            {state === "fold" && (
              <p className="sending">Sending your letter…</p>
            )}
            {state === "error" && (
              <p className="error">
                Couldn’t send your letter. Check the fields and try again, or
                email me directly.
              </p>
            )}
            {state === "sent" && (
              <div className="thanks">
                <p className="script">
                  Thanks for writing!
                  <br />
                  Your letter reached me.
                </p>
                <button className="chip" onClick={() => change("ready")}>
                  Write another letter
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

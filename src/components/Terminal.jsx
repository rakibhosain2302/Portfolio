"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";
import { scrollToTarget } from "./SmoothScroll";
import "../styles/Terminal.css";

/* ---------------- Data ---------------- */

const EMAIL = "rakibhosain.webdev@gmail.com";
const PHONE = "+880 1648-306577";
const GITHUB = "https://github.com/rakibhosain2302";
const RESUME_URL = "/Rakib-Hosain-Resume.pdf";

const SECTIONS = {
  home: "#home",
  about: "#about",
  skills: "#skills",
  experience: "#milestones",
  projects: "#project",
  services: "#services",
  workflow: "#workflow",
  faq: "#faq",
  contact: "#contact",
};

const PROMPT_USER = "rakib@portfolio";

/* ---------------- Output helpers ----------------
   A line is an array of segments: [text, tone?, href?]
   tone: "accent" | "muted" | "ok" | "warn" | "err" | "key" | "link"   */

const L = (...segs) => segs.map((s) => (typeof s === "string" ? [s] : s));
const blank = () => L("");

const COMMANDS = {
  help: {
    desc: "Show all commands",
    run: () => [
      L(["Available commands:", "accent"]),
      ...Object.entries(COMMANDS)
        .filter(([, c]) => !c.hidden)
        .map(([name, c]) => L(["  " + name.padEnd(12), "key"], [c.desc, "muted"])),
      blank(),
      L(["Tip: ", "muted"], "Tab autocompletes, ↑/↓ browse history, Esc closes."),
    ],
  },

  whoami: {
    desc: "Who is Rakib?",
    run: () => [
      L(["Rakib Hosain", "accent"], " — Full Stack Software Developer"),
      L("Software Developer at ", ["Notore IT Ltd.", "ok"], " · Dhaka, Bangladesh"),
      L(["I build fast, clean web apps with Laravel, React.js & Next.js.", "muted"]),
    ],
  },

  about: {
    desc: "A little more about me",
    run: () => [
      L("I'm a full stack developer who enjoys turning ideas into"),
      L("well-structured, production-ready web applications."),
      blank(),
      L(["  role      ", "key"], "Software Developer @ Notore IT Ltd."),
      L(["  based in  ", "key"], "Dhaka, Bangladesh"),
      L(["  study     ", "key"], "BSc in CSE (ongoing)"),
      L(["  work      ", "key"], "Remote · Onsite · Hybrid"),
    ],
  },

  skills: {
    desc: "My tech stack",
    run: () => [
      L(["languages ", "key"], "PHP  JavaScript (ES6)  SQL"),
      L(["frontend  ", "key"], "React.js  Next.js  jQuery  HTML5  CSS3  Tailwind  Bootstrap 5"),
      L(["backend   ", "key"], "Laravel  REST APIs  Eloquent ORM  Redis  WebSocket  Queues & Caching"),
      L(["database  ", "key"], "MySQL  MariaDB  Database Design  Query Optimization"),
      L(["devops    ", "key"], "Git/GitHub  Linux  cPanel  VS Code  Copilot  Deployment"),
      L(["practices ", "key"], "MVC  OOP  Unit & Feature Testing  Code Review  Debugging"),
    ],
  },

  experience: {
    desc: "Where I've worked",
    run: () => [
      L(["● ", "ok"], ["Software Developer", "accent"], " @ Notore IT Ltd."),
      L(["  Jul 2026 — Present · Full-time · Onsite · Dhaka", "muted"]),
      L(["○ ", "muted"], ["Laravel Developer", "accent"], " @ Isotope IT Ltd."),
      L(["  May 2025 — Jun 2026 · Full-time · Hybrid · Dhaka", "muted"]),
    ],
  },

  education: {
    desc: "Academic background",
    run: () => [
      L(["● ", "ok"], ["BSc in Computer Science & Engineering", "accent"]),
      L(["  Northern University Bangladesh · 2025 — Present", "muted"]),
      L(["○ ", "muted"], ["Diploma in Engineering", "accent"]),
      L(["  Chattogram Polytechnic Institute · CGPA 3.43", "muted"]),
    ],
  },

  projects: {
    desc: "Selected work",
    run: () => [
      L(["full stack", "key"]),
      L("  TaxBridge (taxpayer–lawyer marketplace)  ", ["tax.prachurja.com", "link", "https://tax.prachurja.com"]),
      L("  Travel Agency ERP  ", ["agranimanpower.com", "link", "https://agranimanpower.com"]),
      L("  Garments ERP · Picofast Courier"),
      L("  Blog · Invoice · Smart Product Ordering systems"),
      L(["front-end", "key"]),
      L(["  ★ ", "warn"], "Aytor E-Commerce · Ziker App · Restaurant · Bizzency"),
      blank(),
      L(["→ ", "muted"], "Run ", ["goto projects", "key"], " or browse ", ["GitHub", "link", GITHUB]),
    ],
  },

  services: {
    desc: "What I can do for you",
    run: () => [
      L(["  ▸ ", "key"], "Frontend Development"),
      L(["  ▸ ", "key"], "Laravel Web Applications"),
      L(["  ▸ ", "key"], "Responsive Web Design"),
      L(["  ▸ ", "key"], "API Development & Integration"),
      L(["  ▸ ", "key"], "Website Maintenance"),
      L(["  ▸ ", "key"], "UI Implementation"),
      L(["→ ", "muted"], "Run ", ["goto services", "key"], " for details."),
    ],
  },

  contact: {
    desc: "How to reach me",
    run: () => [
      L(["  email   ", "key"], [EMAIL, "link", `mailto:${EMAIL}`]),
      L(["  phone   ", "key"], [PHONE, "link", "tel:+8801648306577"]),
      L(["  github  ", "key"], ["github.com/rakibhosain2302", "link", GITHUB]),
      L(["→ ", "muted"], "Or try ", ["sudo hire-rakib", "key"], " 😉"),
    ],
  },

  github: {
    desc: "Open my GitHub",
    run: () => {
      window.open(GITHUB, "_blank", "noopener,noreferrer");
      return [L(["✓ ", "ok"], "Opening ", ["github.com/rakibhosain2302", "link", GITHUB], " …")];
    },
  },

  resume: {
    desc: "Download my resume",
    run: () => {
      const a = document.createElement("a");
      a.href = RESUME_URL;
      a.download = "";
      a.click();
      return [L(["✓ ", "ok"], "Downloading resume …")];
    },
  },

  ls: {
    desc: "List page sections",
    run: () => [
      L(
        ...Object.keys(SECTIONS).flatMap((s) => [[s + "/", "key"], "  "])
      ),
    ],
  },

  goto: {
    desc: "Jump to a section (goto projects)",
    run: (args, ctx) => {
      const name = (args[0] || "").replace(/\/$/, "").toLowerCase();
      if (!name) return [L(["usage: ", "muted"], "goto <section>  ·  run ", ["ls", "key"], " to see sections")];
      const target = SECTIONS[name];
      if (!target) return [L(["✗ ", "err"], `no such section: ${name}`)];
      ctx.close();
      setTimeout(() => scrollToTarget(target), 180);
      return [L(["✓ ", "ok"], `Navigating to ${name} …`)];
    },
  },

  neofetch: {
    desc: "System info, developer edition",
    run: () => {
      const art = ["  ____  _   _ ", " |  _ \\| | | |", " | |_) | |_| |", " |  _ <|  _  |", " |_| \\_\\_| |_|", "              "];
      const info = [
        [["rakib", "accent"], ["@", "muted"], ["portfolio", "accent"]],
        [["-----------------", "muted"]],
        [["OS      ", "key"], ["Ubuntu (dev machine)"]],
        [["Role    ", "key"], ["Full Stack Software Developer"]],
        [["Stack   ", "key"], ["Laravel · React.js · Next.js"]],
        [["Status  ", "key"], ["Open to work", "ok"]],
      ];
      return art.map((row, i) => [[row, "accent"], ["   "], ...(info[i] || [])]);
    },
  },

  date: {
    desc: "Current date & time",
    run: () => [L(new Date().toString())],
  },

  echo: {
    desc: "Print some text",
    run: (args) => [L(args.join(" "))],
  },

  history: {
    desc: "Commands you've typed",
    run: (args, ctx) =>
      ctx.history.length
        ? ctx.history.map((h, i) => L([String(i + 1).padStart(3) + "  ", "muted"], h))
        : [L(["(empty)", "muted"])],
  },

  clear: {
    desc: "Clear the screen",
    run: (args, ctx) => {
      ctx.clear();
      return [];
    },
  },

  exit: {
    desc: "Close the terminal",
    run: (args, ctx) => {
      ctx.close();
      return [];
    },
  },

  /* ---- hidden easter eggs ---- */
  sudo: {
    hidden: true,
    run: (args, ctx) => {
      const what = args.join(" ");
      if (/hire/.test(what)) {
        ctx.close();
        setTimeout(() => scrollToTarget(SECTIONS.contact), 180);
        return [
          L(["[sudo] ", "muted"], "password for visitor: ********"),
          L(["✓ ", "ok"], "Permission granted. Great choice! Taking you to contact …"),
        ];
      }
      return [L(["✗ ", "err"], "visitor is not in the sudoers file. This incident will be reported 👀")];
    },
  },
  hire: { hidden: true, run: (a, ctx) => COMMANDS.sudo.run(["hire"], ctx) },
  cd: { hidden: true, run: (args, ctx) => COMMANDS.goto.run(args, ctx) },
  rm: { hidden: true, run: () => [L(["✗ ", "err"], "Nice try 😄 This portfolio is protected by unit tests.")] },
  coffee: { hidden: true, run: () => [L("☕ Brewing … done. Fuel level: 100%. Ready to ship features.")] },
  hello: { hidden: true, run: () => [L("👋 Hey there! Type ", ["help", "key"], " to look around.")] },
  hi: { hidden: true, run: () => COMMANDS.hello.run() },
};

const WELCOME = [
  L(["Welcome to rakib's portfolio terminal ", "accent"], ["v1.0.0", "muted"]),
  L("Type ", ["help", "key"], " to see what you can do. Try ", ["neofetch", "key"], " 😉"),
  blank(),
];

const visibleNames = Object.keys(COMMANDS);

/* ---------------- Component ---------------- */

let lineId = 0;
const withIds = (lines) => lines.map((segs) => ({ id: ++lineId, segs }));

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState(() => withIds(WELCOME));
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [hIndex, setHIndex] = useState(-1);
  const [seen, setSeen] = useState(true);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  // Show the "new" dot until the visitor opens it once
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSeen(localStorage.getItem("terminal-seen") === "1");
    } catch {
      /* storage blocked */
    }
  }, []);

  const toggle = useCallback((next) => {
    setOpen((prev) => {
      const value = typeof next === "boolean" ? next : !prev;
      if (value) {
        setSeen(true);
        try {
          localStorage.setItem("terminal-seen", "1");
        } catch {
          /* ignore */
        }
      }
      return value;
    });
  }, []);

  // ` toggles, Esc closes (ignored while typing in page forms)
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      const typingElsewhere =
        (tag === "INPUT" || tag === "TEXTAREA" || e.target?.isContentEditable) &&
        e.target !== inputRef.current;
      if (e.key === "`" && !typingElsewhere && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        toggle();
      } else if (e.key === "Escape") {
        toggle(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  // Focus input when opened; keep output scrolled to the bottom
  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 60);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, open]);

  const run = (raw) => {
    const text = raw.trim();
    const echo = { id: ++lineId, segs: [], cmd: raw };
    if (!text) {
      setLines((prev) => [...prev, echo]);
      return;
    }

    const [nameRaw, ...args] = text.split(/\s+/);
    const name = nameRaw.toLowerCase();
    const cmd = COMMANDS[name];

    let cleared = false;
    const ctx = {
      history,
      close: () => toggle(false),
      clear: () => {
        cleared = true;
      },
    };

    const out = cmd
      ? cmd.run(args, ctx)
      : [L(["✗ ", "err"], "command not found: ", [nameRaw, "warn"], ["  — type ", "muted"], ["help", "key"])];

    setHistory((h) => [...h, text]);
    setHIndex(-1);
    setLines((prev) => (cleared ? [] : [...prev, echo, ...withIds(out)]));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    run(input);
    setInput("");
  };

  const onInputKey = (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!history.length) return;
      const next = hIndex === -1 ? history.length - 1 : Math.max(0, hIndex - 1);
      setHIndex(next);
      setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (hIndex === -1) return;
      const next = hIndex + 1;
      if (next >= history.length) {
        setHIndex(-1);
        setInput("");
      } else {
        setHIndex(next);
        setInput(history[next]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const parts = input.split(" ");
      if (parts.length === 1) {
        const matches = visibleNames.filter((n) => !COMMANDS[n].hidden && n.startsWith(parts[0].toLowerCase()));
        if (matches.length === 1) setInput(matches[0] + " ");
        else if (matches.length > 1)
          setLines((prev) => [...prev, { id: ++lineId, segs: [], cmd: input }, ...withIds([L([matches.join("  "), "muted"])])]);
      } else if (["goto", "cd"].includes(parts[0].toLowerCase()) && parts.length === 2) {
        const matches = Object.keys(SECTIONS).filter((s) => s.startsWith(parts[1].toLowerCase()));
        if (matches.length === 1) setInput(`${parts[0]} ${matches[0]}`);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <>
      <motion.button
        type="button"
        className={`term-launcher ${open ? "is-open" : ""}`}
        aria-label={open ? "Close terminal" : "Open terminal"}
        aria-expanded={open}
        onClick={() => toggle()}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
      >
        {open ? (
          <FiX size={20} />
        ) : (
          <svg className="term-launcher__icon" viewBox="0 0 24 24" aria-hidden="true">
            <polyline className="term-launcher__chevron" points="5 7 10 12 5 17" />
            <line className="term-launcher__caret" x1="12.5" y1="17" x2="19" y2="17" />
          </svg>
        )}
        {!seen && !open && <span className="term-launcher__dot" aria-hidden="true" />}
        {!open && (
          <span className="term-launcher__hint" aria-hidden="true">
            Open terminal <kbd>`</kbd>
          </span>
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="term"
            role="dialog"
            aria-label="Portfolio terminal"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
          >
            <div className="term__bar">
              <span className="term__dots" aria-hidden="true">
                <button type="button" className="term__dot term__dot--red" onClick={() => toggle(false)} tabIndex={-1} />
                <span className="term__dot term__dot--yellow" />
                <span className="term__dot term__dot--green" />
              </span>
              <span className="term__title">{PROMPT_USER}: ~</span>
              <button type="button" className="term__close" aria-label="Close terminal" onClick={() => toggle(false)}>
                <FiX size={15} />
              </button>
            </div>

            <div
              className="term__body"
              ref={bodyRef}
              data-lenis-prevent
              onClick={() => {
                if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
              }}
            >
              {lines.map((line) =>
                line.cmd !== undefined ? (
                  <div key={line.id} className="term__line">
                    <Prompt />
                    <span>{line.cmd}</span>
                  </div>
                ) : (
                  <div key={line.id} className="term__line">
                    {line.segs.map(([text, tone, href], i) =>
                      href ? (
                        <a
                          key={i}
                          href={href}
                          className="term__seg--link"
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel="noopener noreferrer"
                        >
                          {text}
                        </a>
                      ) : (
                        <span key={i} className={tone ? `term__seg--${tone}` : undefined}>
                          {text || "\u00a0"}
                        </span>
                      )
                    )}
                  </div>
                )
              )}

              <form className="term__line term__input-row" onSubmit={onSubmit}>
                <Prompt />
                <input
                  ref={inputRef}
                  className="term__input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onInputKey}
                  aria-label="Terminal command"
                  autoComplete="off"
                  autoCapitalize="off"
                  autoCorrect="off"
                  spellCheck={false}
                />
              </form>
            </div>

            <div className="term__chips">
              {["help", "whoami", "skills", "projects", "contact", "neofetch"].map((c) => (
                <button key={c} type="button" className="term__chip" onClick={() => run(c)}>
                  {c}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Prompt() {
  return (
    <span className="term__prompt" aria-hidden="true">
      <span className="term__seg--ok">{PROMPT_USER}</span>
      <span className="term__seg--muted">:</span>
      <span className="term__seg--accent">~</span>
      <span className="term__seg--muted">$&nbsp;</span>
    </span>
  );
}

import { useEffect, useRef, useState } from "react";

/* Video guide card on /docs. At rest: thumbnail + chapter list. Pressing play
   (or a chapter) opens a full-width YouTube player in place; Close shrinks it.
   Styles live in styles/docs.css under "VIDEO GUIDE". */

const YOUTUBE_ID = "6P0Dzfds2-U";
/** Where the main play button starts (seconds). Chapters use their own times. */
const PLAY_FROM = 10;
/** Running time shown on the thumbnail and in the label, e.g. "15:40". Empty hides it. */
const DURATION = "15:34";

type Chapter = { at: number; title: string; section?: string };

const t = (m: number, s: number) => m * 60 + s;

/* `section` is the id of the matching step on this page (adds a "Read" link). */
const CHAPTERS: Chapter[] = [
  { at: t(0, 0), title: "What we're building (and how it works)", section: "overview" },
  { at: t(1, 18), title: "The Candleweb n8n bot guide", section: "actions" },
  { at: t(1, 46), title: "Add your bot", section: "bot" },
  { at: t(2, 50), title: "Create a demo trade", section: "trade" },
  { at: t(4, 17), title: "Copy your trade links & developer key", section: "connect" },
  { at: t(4, 37), title: "The workflow at a glance", section: "template" },
  { at: t(5, 3), title: "Node 1 · Schedule Trigger", section: "schedule" },
  { at: t(5, 22), title: "Node 2 · Get Candles", section: "candles" },
  { at: t(6, 26), title: "Node 3 · Has Data?", section: "has-data" },
  { at: t(7, 24), title: "Node 4 · Prepare for AI", section: "prepare" },
  { at: t(8, 32), title: "Node 5 · AI Decision", section: "ai" },
  { at: t(10, 58), title: "Common errors & how to fix them", section: "errors" },
  { at: t(12, 26), title: "Node 6 · Send Decision", section: "send" },
  { at: t(14, 12), title: "Test run: the AI places a trade", section: "test" },
  { at: t(14, 58), title: "Go live", section: "test" },
];

const stamp = (s: number) => {
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
};

/** Index of the chapter playing at time `s`. */
const chapterAt = (s: number) => {
  let best = 0;
  CHAPTERS.forEach((c, i) => {
    if (c.at <= s) best = i;
  });
  return best;
};

/* Small decorative candle chart behind the play button (deterministic). */
const SPARK = (() => {
  const n = 30;
  const W = 300;
  const H = 90;
  const step = W / n;
  const bw = step * 0.5;
  const y = (v: number) => H - v * H * 0.95;
  let seed = 11;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  let p = 0.45;
  const out: { x: number; hi: number; lo: number; top: number; h: number; up: boolean }[] = [];
  for (let i = 0; i < n; i++) {
    const trend = 0.35 + 0.2 * Math.sin(i / 5) + i * 0.008;
    const o = p;
    const c = trend + (rnd() - 0.5) * 0.12;
    const hi = Math.max(o, c) + rnd() * 0.06;
    const lo = Math.min(o, c) - rnd() * 0.06;
    out.push({
      x: i * step + step / 2,
      hi: y(hi),
      lo: y(lo),
      top: y(Math.max(o, c)),
      h: Math.max(1.5, Math.abs(y(o) - y(c))),
      up: c >= o,
    });
    p = c;
  }
  return { W, H, bw, out };
})();

const PlayIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 4.5v15l13-7.5z" />
  </svg>
);

export default function DocsVideoGuide() {
  const rootRef = useRef<HTMLElement>(null);
  /** Start time of the current play, or null when closed. `n` forces a reload on repeat clicks. */
  const [play, setPlay] = useState<{ from: number; n: number } | null>(null);

  const open = play !== null;
  const active = open ? chapterAt(play.from) : -1;

  const start = (from: number) => setPlay((cur) => ({ from, n: (cur?.n ?? 0) + 1 }));
  const close = () => setPlay(null);

  /* Bring the player into view when it opens, just below the sticky site header. */
  useEffect(() => {
    if (!open || !rootRef.current) return;
    const header = document.querySelector(".pub-nav-wrap");
    const offset = (header ? header.getBoundingClientRect().height : 0) + 16;
    const top = rootRef.current.getBoundingClientRect().top;
    if (top < offset || top > window.innerHeight * 0.4) {
      const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({
        top: window.scrollY + top - offset,
        behavior: reduce ? "auto" : "smooth",
      });
    }
    // only on open, not on every chapter jump
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const rows2 = Math.ceil(CHAPTERS.length / 2);
  const rows3 = Math.ceil(CHAPTERS.length / 3);

  return (
    <section
      ref={rootRef}
      className={`cwm${open ? " is-open is-playing" : ""}`}
      id="video-guide"
      aria-labelledby="cwm-title"
    >
      <div className="cwm-card">
        <div className="cwm-media">
          {open ? (
            <iframe
              key={play.n}
              title="Video guide: connect your trade to an n8n AI bot"
              src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&playsinline=1&start=${play.from}&origin=${encodeURIComponent(window.location.origin)}`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="cwm-cover" onClick={() => start(PLAY_FROM)}>
              <div className="cwm-spark" aria-hidden="true">
                <svg viewBox={`0 0 ${SPARK.W} ${SPARK.H}`} preserveAspectRatio="none">
                  <g>
                    {SPARK.out.map((c, i) => (
                      <g key={i} className={c.up ? "u" : "d"}>
                        <line x1={c.x} x2={c.x} y1={c.hi} y2={c.lo} />
                        <rect x={c.x - SPARK.bw / 2} y={c.top} width={SPARK.bw} height={c.h} rx={1} />
                      </g>
                    ))}
                  </g>
                </svg>
              </div>
              <button
                type="button"
                className="cwm-pb"
                aria-label="Play the video guide"
                onClick={(e) => {
                  e.stopPropagation();
                  start(PLAY_FROM);
                }}
              >
                <PlayIcon />
              </button>
              {DURATION && <span className="cwm-dur">{DURATION}</span>}
            </div>
          )}
        </div>

        <div className="cwm-body">
          <div className="cwm-top">
            <div>
              <p className="cwm-label">
                <i />
                Video guide{DURATION ? ` · ${DURATION}` : ""} · {CHAPTERS.length} chapters
              </p>
              <h2 className="cwm-title" id="cwm-title">
                Prefer to watch? <span>Follow the whole setup in one video.</span>
              </h2>
            </div>
            {open && (
              <div className="cwm-actions">
                <a
                  className="cwm-yt"
                  href={`https://www.youtube.com/watch?v=${YOUTUBE_ID}&t=${play.from}s`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Watch on YouTube ↗
                </a>
                <button type="button" className="cwm-close" onClick={close}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                  Close
                </button>
              </div>
            )}
          </div>

          <ol
            className="cwm-list"
            aria-label="Video chapters"
            style={{ ["--cwm-rows" as string]: rows2, ["--cwm-rows3" as string]: rows3 }}
          >
            {CHAPTERS.map((c, i) => (
              <li key={c.at} className={`cwm-ch${i === active ? " is-on" : ""}`}>
                <button
                  type="button"
                  className="cwm-go"
                  title={c.title}
                  aria-label={`Play from ${stamp(c.at)}: ${c.title}`}
                  onClick={() => start(c.at)}
                >
                  <span className="cwm-n">
                    <b>{String(i + 1).padStart(2, "0")}</b>
                    <PlayIcon />
                    <span className="cwm-eq" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  </span>
                  <span className="cwm-t">{c.title}</span>
                  <span className="cwm-tm">{stamp(c.at)}</span>
                </button>
                {c.section && (
                  <a
                    className="cwm-read"
                    href={`#${c.section}`}
                    aria-label={`Read this step: ${c.title}`}
                  >
                    Read
                  </a>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

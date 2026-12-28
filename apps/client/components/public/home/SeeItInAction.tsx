import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/**
 * "See it in action": a silent, looping walkthrough, one caption per scene.
 * It stands in for a screen recording. When there is one, put a muted, looping
 * <video> inside `.hs-stage` and drop the scenes.
 */

const SCENE_MS = 5000;

const EXCHANGES = [
  { name: "KuCoin", logo: "/kucoin-logo.png" },
  { name: "Binance", logo: "/binance-logo.png" },
  { name: "Bybit", logo: "/bybit-logo-wide.png" },
  { name: "BitMart", logo: "/bitmart-logo.png" },
];

/* open, close, high, low, as y positions in a 0-200 box (lower is higher). */
const CANDLES = [
  [150, 132, 124, 158], [132, 140, 126, 150], [140, 118, 110, 146],
  [118, 124, 108, 132], [124, 100, 92, 130], [100, 108, 94, 118],
  [108, 88, 80, 114], [88, 94, 78, 104], [94, 72, 62, 98],
  [72, 80, 66, 90], [80, 58, 48, 86], [58, 42, 34, 66],
];

function ConnectScene() {
  return (
    <div className="hs-connect">
      <div className="hs-exchanges">
        {EXCHANGES.map((e, i) => (
          <div key={e.name} className={i === 0 ? "on" : ""}>
            <Image src={e.logo} alt="" width={84} height={34} loading="eager" />
            <span>{i === 0 ? "Connected" : "Connect"}</span>
          </div>
        ))}
      </div>
      <ul className="hs-perms">
        <li>
          Read balance <b>Allowed</b>
        </li>
        <li>
          Place trades <b>Allowed</b>
        </li>
        <li className="no">
          Withdraw funds <b>Never needed</b>
        </li>
      </ul>
    </div>
  );
}

function DecideScene() {
  return (
    <div className="hs-chart">
      <svg viewBox="0 0 600 200" preserveAspectRatio="none">
        {CANDLES.map(([open, close, high, low], i) => {
          const up = close < open;
          const x = 28 + i * 48;
          return (
            <g
              key={i}
              className={`hs-candle ${up ? "up" : "dn"}`}
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              <path d={`M${x} ${high}V${low}`} />
              <rect
                x={x - 11}
                y={Math.min(open, close)}
                width="22"
                height={Math.abs(open - close)}
                rx="2"
              />
            </g>
          );
        })}
      </svg>
      <div className="hs-pop" style={{ animationDelay: "1.8s" }}>
        <small>Your bot</small>
        <b>Buy BTC/USDT</b>
        <span>15% of balance</span>
      </div>
    </div>
  );
}

function ProtectScene() {
  return (
    <div className="hs-chart">
      <svg viewBox="0 0 600 200" preserveAspectRatio="none">
        <path
          className="hs-price"
          pathLength={1}
          d="M10 160 L70 140 L120 150 L190 108 L250 120 L320 78 L380 92 L460 48 L520 60 L590 30"
        />
        <path
          className="hs-stop"
          d="M10 186 H190 V150 H320 V118 H460 V86 H590"
        />
      </svg>
      <span className="hs-tag price">Price</span>
      <span className="hs-tag stop">Your stop, moving up</span>
    </div>
  );
}

function ReviewScene() {
  return (
    <div className="hs-review">
      {[
        ["What your bot saw", "RSI 61, price above its 50 average"],
        ["What it decided", "Buy, 15% of balance"],
        ["What happened", "Filled in full, closed by the trailing stop"],
      ].map(([label, text], i) => (
        <div key={label} style={{ animationDelay: `${0.2 + i * 0.5}s` }}>
          <small>{label}</small>
          <b>{text}</b>
        </div>
      ))}
      <div className="tip" style={{ animationDelay: "1.9s" }}>
        <small>Suggested edit</small>
        <b>Ask your bot to skip trades when volume is low</b>
      </div>
    </div>
  );
}

const SCENES = [
  { title: "Connect your exchange", text: "Trade-only keys. No withdrawals.", Scene: ConnectScene },
  { title: "Your bot makes the call", text: "It gets every candle the moment it closes.", Scene: DecideScene },
  { title: "Every trade gets a stop", text: "It follows the price up while you sleep.", Scene: ProtectScene },
  { title: "Learn from every trade", text: "See what your bot saw, and what to change.", Scene: ReviewScene },
];

export default function SeeItInAction() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = playing && visible;
  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(
      () => setActive((a) => (a + 1) % SCENES.length),
      SCENE_MS,
    );
    return () => window.clearTimeout(t);
  }, [running, active]);

  const { Scene } = SCENES[active];

  return (
    <section className="landing-wrap hs-section" id="see-it">
      <div className="hs-head landing-rise">
        <h2>See it in action</h2>
        <p>From connecting your exchange to learning from the result.</p>
      </div>
      <div className="hs-player landing-rise" ref={ref}>
        <div className="hs-captions">
          {SCENES.map((s, i) => (
            <button
              key={s.title}
              type="button"
              aria-pressed={active === i}
              onClick={() => {
                setActive(i);
                setPlaying(false);
              }}
            >
              <b>{s.title}</b>
              <span>{s.text}</span>
              {active === i && running && <i key={active} />}
            </button>
          ))}
        </div>
        <div className="hs-stage">
          <div className="hs-stage-bar">
            <span>Example</span>
            <button type="button" onClick={() => setPlaying((p) => !p)}>
              {playing ? "Pause" : "Play"}
            </button>
          </div>
          {/* Keyed, so each scene's entrance replays every time it comes round. */}
          <div className="hs-scene" key={active} aria-hidden="true">
            <Scene />
          </div>
        </div>
      </div>
    </section>
  );
}

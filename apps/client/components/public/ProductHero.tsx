import Image from "next/image";
import Link from "next/link";
import MarketTicker from "./MarketTicker";
import HeroChart from "../dashboard/focus/HeroChart";
import { HERO_PROFITS } from "../../lib/heroProfits";
import {
  AcademyIcon,
  BellIcon,
  BotIcon,
  ChartIcon,
  GearIcon,
  GridIcon,
  LedgerIcon,
  MoreIcon,
  SwapIcon,
  TasksIcon,
} from "../dashboard/focus/icons";

/**
 * TEST home hero: show the product, make it feel live.
 *
 * To go back to the previous hero, render <WaterlineHero /> in pages/index.tsx
 * again; that component and its styles are untouched.
 *
 * The preview uses the dashboard's own `fx-*` classes and chart, so it follows
 * the product's styling and the light/dark switch. Its account is invented.
 */

const EQUITY_PATH =
  "M0 210 L60 198 L120 205 L180 176 L240 188 L300 150 L360 162 L420 120 L480 138 L540 96 L600 104 L660 70 L720 82 L780 52 L840 60 L900 30";

const RAIL = [GridIcon, ChartIcon, BotIcon, LedgerIcon, SwapIcon, TasksIcon];
const RAIL_FOOT = [AcademyIcon, GearIcon];
/* The same five tabs the dashboard shows on a phone. */
const TABS = [
  { label: "Overview", Icon: GridIcon },
  { label: "Trades", Icon: ChartIcon },
  { label: "Bots", Icon: BotIcon },
  { label: "Exchanges", Icon: SwapIcon },
  { label: "More", Icon: MoreIcon },
];

const BOTS = [
  { name: "Momentum v3", via: "n8n · push", state: "Running", dot: "run2" },
  { name: "EMA cross", via: "Python · push", state: "Running", dot: "run2" },
  { name: "Range fader", via: "Make · push", state: "Paused", dot: "idle2" },
];

/* Logos in public/coins. A coin without one shows its short name. */
const COIN_LOGOS = ["BTC", "ETH", "SOL", "XRP", "BNB", "ADA", "AVAX", "LINK", "DOGE"];

function CoinMark({ coin }: { coin: string }) {
  return COIN_LOGOS.includes(coin) ? (
    <Image
      className="ph-coin"
      src={`/coins/${coin.toLowerCase()}.png`}
      alt=""
      width={26}
      height={26}
    />
  ) : (
    <i>{coin}</i>
  );
}

const STATS = [
  { label: "Open PnL", value: "+38.20 USDT", note: "3 positions", tone: "up3" },
  { label: "Realised · 30d", value: "+2.14%", note: "41 closed", tone: "up3" },
  { label: "Max drawdown", value: "-3.60%", note: "peak to trough", tone: "dn3" },
  { label: "At risk now", value: "1.80%", note: "armed stops", tone: "" },
];

const POSITIONS = [
  { pair: "BTC/USDT", side: "buy", bot: "Momentum v3", stop: 72, pnl: "+1.42%", tone: "up3" },
  { pair: "ETH/USDT", side: "buy", bot: "EMA cross", stop: 58, pnl: "+0.61%", tone: "up3" },
  { pair: "SOL/USDT", side: "buy", bot: "Range fader", stop: 24, pnl: "-0.94%", tone: "dn3" },
];

/* Where and in what order the labels appear, and the example profit each shows until
   there are real ones (see lib/heroProfits.ts).
   `at` is [side, inset from that side, top], as a share of the layer. The copy
   layer keeps to the margins beside the headline; the stage layer keeps to the
   dashboard's edges. Order is the order they appear, so neighbours alternate
   sides and layers. */
type Label = {
  coin: string;
  /** Invented amount for the local preview. Never shown on the live site. */
  usdt: number;
  layer: "copy" | "stage";
  at: ["left" | "right", string, string];
  /** Also shown on narrow screens, where the margins have no room. */
  small?: boolean;
};
const LABELS: Label[] = [
  { coin: "BTC", usdt: 24.1, layer: "copy", at: ["left", "7%", "14%"], small: true },
  { coin: "ETH", usdt: 38.2, layer: "copy", at: ["right", "5%", "30%"] },
  { coin: "SOL", usdt: 12.65, layer: "stage", at: ["right", "3%", "36%"], small: true },
  { coin: "XRP", usdt: 9.4, layer: "copy", at: ["left", "3%", "50%"] },
  { coin: "BNB", usdt: 31.75, layer: "copy", at: ["right", "9%", "12%"], small: true },
  { coin: "BTC", usdt: 56.3, layer: "stage", at: ["left", "1%", "-3%"], small: true },
  { coin: "ADA", usdt: 7.85, layer: "copy", at: ["right", "4%", "66%"] },
  { coin: "AVAX", usdt: 18.9, layer: "copy", at: ["left", "10%", "82%"] },
  { coin: "ETH", usdt: 42.15, layer: "stage", at: ["right", "2%", "95%"], small: true },
  { coin: "LINK", usdt: 15.2, layer: "copy", at: ["left", "4%", "31%"] },
  { coin: "SOL", usdt: 27.6, layer: "copy", at: ["right", "13%", "85%"] },
  { coin: "XRP", usdt: 11.05, layer: "stage", at: ["left", "2%", "95%"], small: true },
  { coin: "BTC", usdt: 63.4, layer: "copy", at: ["left", "9%", "66%"] },
  { coin: "DOGE", usdt: 8.7, layer: "copy", at: ["right", "8%", "48%"] },
];
const SMALL = LABELS.filter((l) => l.small);

/* The example amounts are invented and nothing on the page says so, so the
   built site leaves the labels out until HERO_PROFITS has real trades. */
const SHOW_LABELS =
  HERO_PROFITS.length > 0 || process.env.NODE_ENV === "development";

function Labels({ layer }: { layer: Label["layer"] }) {
  if (!SHOW_LABELS) return null;
  return (
    <div className="ph-labels" aria-hidden="true">
      {LABELS.map((l, i) => {
        if (l.layer !== layer) return null;
        const real = HERO_PROFITS.length > 0;
        const profit = real ? HERO_PROFITS[i % HERO_PROFITS.length] : l;
        return (
          <span
            key={i}
            className={`ph-label ${l.small ? "" : "wide-only"}`}
            style={
              {
                [l.at[0]]: l.at[1],
                top: l.at[2],
                "--i": i,
                "--si": SMALL.indexOf(l),
              } as React.CSSProperties
            }
          >
            <CoinMark coin={profit.coin} />
            {`+${profit.usdt.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })} USDT`}
            {/* {!real && <small>example</small>} */}
          </span>
        );
      })}
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="fx-root ph-dash">
      <div className="fx-app">
        <div className="fx-rail">
          <div className="fx-rail-in">
            <span className="fx-mark-link">
              <Image src="/brand/icon-dark-bg.png" alt="" width={28} height={16} className="fx-mark-img fx-mark-dark" />
              <Image src="/brand/icon-light-bg.png" alt="" width={28} height={16} className="fx-mark-img fx-mark-light" />
            </span>
            {RAIL.map((Icon, i) => (
              <span key={i} className={`fx-ic ${i === 0 ? "on" : ""}`}>
                <Icon />
              </span>
            ))}
            <span className="sp" />
            {RAIL_FOOT.map((Icon, i) => (
              <span key={i} className="fx-ic">
                <Icon />
              </span>
            ))}
          </div>
        </div>

        <div className="fx-main">
          {/* Phone only: status bar and the page's own top bar. */}
          <div className="ph-status">
            <span>9:41</span>
            <svg viewBox="0 0 44 12">
              <path d="M1 8h2v3H1zM5 6h2v5H5zM9 3.5h2V11H9zM13 1h2v10h-2z" />
              <rect x="22" y="1.5" width="18" height="9" rx="2.5" />
              <path d="M41.5 4.5v3" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="fx-top">
            <div>
              <p className="fx-crumb">3 running</p>
              <p className="fx-title">Overview</p>
            </div>
            <div className="fx-tools">
              <span className="fx-btn">
                <BellIcon />
              </span>
              <span className="ph-me">CW</span>
            </div>
          </div>
          <div className="fx-hero">
            <div className="fx-chips">
              <span className="fx-chip ok4">
                <i />
                KuCoin connected
              </span>
              <span className="fx-chip ok4">
                <i />
                Monitoring on
              </span>
            </div>
            <div className="fx-hero-chart">
              <HeroChart path={EQUITY_PATH} />
            </div>
            <div className="fx-hero-in">
              <p className="fx-eqlab">Account equity · KuCoin</p>
              <p className="fx-eq">$8,412.60</p>
              <span className="fx-delta">↗ +$38.20 today · +0.46%</span>
              <div className="fx-substat">
                {STATS.map((s) => (
                  <div className="fx-ss" key={s.label}>
                    <span>{s.label}</span>
                    <b className={s.tone}>{s.value}</b>
                    <i>{s.note}</i>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ph-positions">
            <p className="ph-positions-title">
              Open positions <span>stops enforced by Candleweb</span>
            </p>
            {POSITIONS.map((p) => (
              <div className="ph-position" key={p.pair}>
                <b>
                  <CoinMark coin={p.pair.split("/")[0]} />
                  {p.pair}
                </b>
                <span className="ph-side">{p.side}</span>
                <span className="ph-bot">{p.bot}</span>
                <span className="ph-track">
                  <i className={p.tone} style={{ width: `${p.stop}%` }} />
                </span>
                <strong className={p.tone}>{p.pnl}</strong>
              </div>
            ))}
          </div>

          {/* Runs past the bottom of the frame on purpose: the price strip cuts
              it off, so the dashboard reads as carrying on underneath. */}
          <div className="ph-bots">
            <p className="ph-positions-title">Your bots</p>
            <div className="fx-bots">
              {BOTS.map((b) => (
                <div className="fx-bot" key={b.name}>
                  <div className="bh2">
                    <span className={`pl2 ${b.dot}`} />
                    <b>{b.name}</b>
                  </div>
                  <span className="bl2">{b.via}</span>
                  <div className="bn2">
                    <span>{b.state}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="fx-tabs">
        {TABS.map(({ label, Icon }, i) => (
          <a key={label} className={i === 0 ? "on" : ""}>
            <Icon />
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function ProductHero() {
  return (
    <section className="ph" id="top">
      <div className="ph-top">
        <Labels layer="copy" />
        <div className="landing-wrap ph-copy">
          <Link className="ph-pill landing-rise" href="/docs">
            <b>Now live</b>
            <span>KuCoin, Binance, Bybit and BitMart</span>
            <i aria-hidden="true">→</i>
          </Link>
          <h1 className="landing-rise">
            Put your <span>AI agent</span> to work
          </h1>
          <p className="landing-sub landing-rise">
            Connect your bot and your exchange. Candleweb places the trades, sets
            the stops and watches the market 24/7. Your funds stay in your own
            account.
          </p>
          <div className="landing-rise">
            <Link className="landing-btn landing-btn-amber ph-cta" href="/register">
              Get Started <span>↗</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="landing-wrap ph-stage">
        <div
          className="ph-frame"
          role="img"
          aria-label="Preview of the Candleweb dashboard with sample data: account equity, open positions and their stops."
        >
          <div aria-hidden="true">
            <DashboardPreview />
          </div>
        </div>
        <Labels layer="stage" />
      </div>

      <MarketTicker />
    </section>
  );
}

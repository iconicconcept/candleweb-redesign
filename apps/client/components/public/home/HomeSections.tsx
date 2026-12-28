import Image from "next/image";
import Link from "next/link";
import {
  BookIcon,
  ChartIcon,
  LockIcon,
  RefreshIcon,
  ShieldIcon,
  SwapIcon,
  WalletIcon,
} from "../../dashboard/focus/icons";

/* One section, one message, with a raised rounded card marking the chapter in
   the middle. */

const STEPS = [
  {
    title: "We send the market data",
    text: "Your coin, your timeframe, your indicators, sent the moment a candle closes.",
    visual: (
      <div className="hs-bars">
        {[34, 52, 42, 66, 58, 84].map((h, i) => (
          <i key={i} style={{ height: `${h}%` }} />
        ))}
      </div>
    ),
  },
  {
    title: "Your bot decides",
    text: "Use an AI prompt, simple rules or your own model. It just answers buy, sell or hold.",
    visual: (
      <div className="hs-choice">
        <span className="on">Buy</span>
        <span>Sell</span>
        <span>Hold</span>
      </div>
    ),
  },
  {
    title: "We run the trade",
    text: "We place the order, set the stop and watch it until it closes.",
    visual: (
      <div className="hs-done">
        <span>Order placed</span>
        <span>Stop set</span>
        <span>Watching 24/7</span>
      </div>
    ),
  },
];

export function HowItWorks() {
  return (
    <section className="landing-wrap hs-section" id="how">
      <div className="hs-head landing-rise">
        <h2>How it works</h2>
        <p>You bring the bot. We do everything around it.</p>
      </div>
      <ol className="hs-steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className="landing-rise">
            <div className="hs-visual" aria-hidden="true">
              {s.visual}
            </div>
            <small>Step {i + 1}</small>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="hs-more landing-rise">
        Building it yourself? <Link href="/docs">See the code in the docs</Link>
      </p>
    </section>
  );
}

const HANDLED = [
  { Icon: ChartIcon, title: "Market data", text: "Price history and indicators for every coin you trade, always ready." },
  { Icon: SwapIcon, title: "Orders", text: "One connection for four exchanges, including orders that only fill part way." },
  { Icon: ShieldIcon, title: "Stops", text: "Set on every trade and moved up as the price rises, even at 3am." },
  { Icon: BookIcon, title: "Records", text: "What your bot saw, what it chose and how it ended, saved every time." },
];

export function WhatWeHandle() {
  return (
    <section className="hs-card" id="handled">
      <div className="hs-head landing-rise">
        <h2>The signal is the easy part. We handle the rest.</h2>
        <p>Most bots never go live because of everything that comes after the idea.</p>
      </div>
      <div className="hs-points four">
        {HANDLED.map(({ Icon, title, text }) => (
          <div key={title} className="landing-rise">
            <Icon />
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const SAFE = [
  { Icon: WalletIcon, title: "It stays on your exchange", text: "There is no Candleweb wallet and nothing to deposit with us." },
  { Icon: LockIcon, title: "We can trade, not withdraw", text: "Your keys only allow placing and closing orders." },
  { Icon: RefreshIcon, title: "Stop any time", text: "Delete the key on your exchange and our access ends." },
];

const VENUES = [
  { name: "KuCoin", logo: "/kucoin-logo.png" },
  { name: "Binance", logo: "/binance-logo.png" },
  { name: "Bybit", logo: "/bybit-logo-wide.png" },
  { name: "BitMart", logo: "/bitmart-logo.png" },
];

export function MoneyStaysYours() {
  return (
    <section className="landing-wrap hs-section" id="your-money">
      <div className="hs-head landing-rise">
        <h2>Your money stays yours</h2>
        <p>Candleweb never holds your funds.</p>
      </div>
      <div className="hs-points three">
        {SAFE.map(({ Icon, title, text }) => (
          <div key={title} className="landing-rise">
            <Icon />
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
      {/* Four copies, sliding by two: no gap at the end on wide screens. */}
      <div className="landing-venues hs-venues landing-rise">
        <div className="landing-venues-row">
          {[0, 1, 2, 3].map((set) =>
            VENUES.map((v) => (
              <div
                key={`${set}-${v.name}`}
                className="landing-venue-card"
                aria-hidden={set > 0}
              >
                <span>
                  <Image
                    src={v.logo}
                    alt={v.name}
                    fill
                    sizes="200px"
                    loading="eager"
                    style={{ objectFit: "contain" }}
                  />
                </span>
              </div>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

/* The end of the page asks for one thing only. */
export function ClosingBanner() {
  return (
    <section className="hs-close" id="access">
      <h2 className="landing-rise">Put your bot to work today</h2>
      <p className="landing-rise">
        Create your account, connect your exchange and point your bot at
        Candleweb.
      </p>
      <div className="landing-rise">
        <Link className="landing-btn landing-btn-amber" href="/register">
          Get Started <span>↗</span>
        </Link>
      </div>
      <small className="landing-rise">
        Free to connect. Your funds stay in your own exchange account.
      </small>
    </section>
  );
}

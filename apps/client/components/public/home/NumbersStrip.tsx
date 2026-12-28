import { useEffect, useRef, useState } from "react";
import useSWR from "swr";

/* Every figure here is checkable: users comes from the public API, the rest
   from what the platform supports today. Traded volume is left out on purpose,
   because the API's total is almost entirely demo accounts. */
const USERS_URL = "https://api.candleweb.io/api/user/total/";

/* Plain fetch: a public number needs no signed-in user's token. */
const loadUsers = async (url: string): Promise<number> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`User total returned ${res.status}`);
  return Number((await res.json()).total_users);
};

const COUNT_MS = 1600;

/* Counts up from zero the first time it comes into view. The real figure is
   what gets rendered first, so it is right without JavaScript too. */
function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(to);

  useEffect(() => {
    const el = ref.current;
    setShown(to);
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    let frame = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, Math.max(0, (now - start) / COUNT_MS));
          setShown(Math.round(to * (1 - Math.pow(1 - t, 3))));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        setShown(0);
        frame = requestAnimationFrame(tick);
      },
      /* Same line as the page's reveal, so the count is seen from the start. */
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);

  return (
    <b ref={ref}>
      {shown.toLocaleString("en-US")}
      {suffix}
    </b>
  );
}

const FIXED = [
  { to: 390, suffix: "+", label: "Indicators for your bot" },
  { to: 4, suffix: "", label: "Exchanges supported" },
  { to: 24, suffix: "/7", label: "Trade monitoring" },
];

export default function NumbersStrip() {
  const { data } = useSWR(USERS_URL, loadUsers, {
    revalidateOnFocus: false,
    errorRetryCount: 1,
  });
  /* Rounded down to the nearest 50, so "2,650+" stays true and the exact
     count is not on show. 2650 is the fallback if the API does not answer. */
  const users = data && data >= 50 ? Math.floor(data / 50) * 50 : 2650;

  return (
    <section className="landing-wrap hs-numbers" aria-label="Candleweb in numbers">
      {[{ to: users, suffix: "+", label: "Registered users" }, ...FIXED].map(
        (n) => (
          <div key={n.label} className="landing-rise">
            <CountUp to={n.to} suffix={n.suffix} />
            <span>{n.label}</span>
          </div>
        ),
      )}
    </section>
  );
}

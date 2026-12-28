import useSWR from "swr";

/* Public CoinGecko endpoint, called straight from the browser: the site is a
   static export, so there is no server of ours to proxy it through. */
const URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=bitcoin,ethereum,solana,binancecoin,ripple,cardano,dogecoin,avalanche-2,chainlink,polkadot,litecoin,tron";

type Coin = {
  id: string;
  symbol: string;
  current_price: number | null;
  price_change_percentage_24h: number | null;
};

/* Plain fetch, so no signed-in user's token can travel to a third party. */
const load = async (url: string): Promise<Coin[]> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Price feed returned ${res.status}`);
  return res.json();
};

const price = (n: number) =>
  `$${n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: n < 1 ? 4 : 2,
  })}`;

/** Live prices, or nothing: a failed feed hides the strip, never fakes it. */
export default function MarketTicker() {
  const { data, error } = useSWR(URL, load, {
    refreshInterval: 60_000,
    revalidateOnFocus: false,
    errorRetryCount: 2,
  });
  if (error && !data) return <div className="ph-note" />;

  const coins = (data ?? []).filter((c) => c.current_price != null);

  return (
    <>
      <div className="ph-ticker" role="region" aria-label="Live crypto prices">
        <div className="ph-ticker-view">
          {coins.length > 0 && (
            <div className="ph-ticker-track">
              {/* The second copy is what makes the loop seamless. */}
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1}>
                  {coins.map((c) => {
                    const move = c.price_change_percentage_24h;
                    return (
                      <li key={c.id}>
                        <b>{c.symbol.toUpperCase()}</b>
                        <span>{price(c.current_price as number)}</span>
                        {move != null && (
                          <em className={move < 0 ? "dn" : "up"}>
                            {move < 0 ? "" : "+"}
                            {move.toFixed(2)}%
                          </em>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ))}
            </div>
          )}
        </div>
      </div>
      <p className="ph-note">
        Prices by{" "}
        <a href="https://www.coingecko.com" target="_blank" rel="noopener noreferrer">
          CoinGecko
        </a>
      </p>
    </>
  );
}

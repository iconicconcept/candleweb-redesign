/**
 * Profits shown on the floating labels of the home hero.
 *
 * REAL, CLOSED, LIVE-ACCOUNT trades only: no demo trades and no examples. The
 * home page presents these as results. While the list is empty the labels show
 * example amounts in the local preview only, and are left out of the live site.
 *
 * One line per trade, e.g. a BTC trade that closed 12.40 USDT up:
 *   { coin: "BTC", usdt: 12.4 },
 */
export type HeroProfit = { coin: string; usdt: number };

export const HERO_PROFITS: HeroProfit[] = [];

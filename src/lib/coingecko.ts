export type CoinMarket = {
  id: string;
  symbol: string;
  name: string;
  image: string;
  current_price: number;
  market_cap: number;
  market_cap_rank: number | null;
  total_volume: number;
  price_change_percentage_24h: number | null;
  high_24h: number | null;
  low_24h: number | null;
  last_updated: string;
};

const DEFAULT_BASE = "https://api.coingecko.com/api/v3";

/**
 * Returns the base URL for the CoinGecko API. Allows overriding via environment variable.
 */
export function coingeckoBaseUrl() {
  return process.env.COINGECKO_BASE_URL?.trim() || DEFAULT_BASE;
}

/**
 * Returns any API key headers for CoinGecko. CoinGecko supports demo/pro keys passed via
 * the `x-cg-demo-api-key` header. We attach it only if provided.
 */
export function coingeckoHeaders() {
  const key = process.env.COINGECKO_API_KEY?.trim();
  return key ? { "x-cg-demo-api-key": key } : {};
}

/**
 * Build the markets URL for a given currency and list of coin IDs.
 */
export function buildMarketsUrl(params: {
  vs_currency: string;
  ids: string[];
  per_page?: number;
  page?: number;
}) {
  const { vs_currency, ids, per_page = 50, page = 1 } = params;
  const url = new URL(`${coingeckoBaseUrl()}/coins/markets`);
  url.searchParams.set("vs_currency", vs_currency);
  url.searchParams.set("ids", ids.join(","));
  url.searchParams.set("order", "market_cap_desc");
  url.searchParams.set("per_page", String(per_page));
  url.searchParams.set("page", String(page));
  url.searchParams.set("sparkline", "false");
  url.searchParams.set("price_change_percentage", "24h");
  return url.toString();
}
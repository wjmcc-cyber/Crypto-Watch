"use client";

import * as React from "react";
import { CoinTable, type Coin } from "@/components/CoinTable";
import { WatchlistControls } from "@/components/WatchlistControls";

type ApiOk = { ok: true; data: Coin[]; ts: string };
type ApiErr = { ok: false; error: string; ts: string };
type ApiResp = ApiOk | ApiErr;

export default function Page() {
  // Default watchlist: BTC, ETH, ZEC plus ten more widely used coins.
  const [ids, setIds] = React.useState<string[]>([
    "bitcoin",
    "ethereum",
    "zcash",
    "binancecoin",
    "ripple",
    "cardano",
    "solana",
    "litecoin",
    "polkadot",
    "dogecoin",
    "polygon",
    "avalanche-2",
    "tron",
  ]);
  const [vs, setVs] = React.useState("usd");
  const [data, setData] = React.useState<Coin[] | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  async function fetchData() {
    setLoading(true);
    setError(null);
    try {
      const q = new URLSearchParams();
      q.set("vs", vs);
      q.set("ids", ids.join(","));
      const res = await fetch(`/api/markets?${q.toString()}`);
      const json: ApiResp = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error((json as ApiErr).error || "Request failed");
      }
      setData(json.data);
    } catch (e: any) {
      setError(e.message || "Error fetching data");
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 30_000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids.join(","), vs]);

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <header className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">Crypto Price Tracker</h1>
          <p className="text-sm text-neutral-600">
            Live market snapshot with default watchlist. Add or remove coins by CoinGecko ID. Prices
            refresh every 30&nbsp;seconds.
          </p>
        </div>
        <button
          onClick={() => fetchData()}
          className="w-fit rounded-xl border border-neutral-200 bg-white px-4 py-2 text-sm text-neutral-700 shadow-sm hover:bg-neutral-50"
        >
          Refresh
        </button>
      </header>
      <section className="mb-6">
        <WatchlistControls ids={ids} setIds={setIds} vs={vs} setVs={setVs} />
      </section>
      <section className="space-y-3">
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
            {error}
          </div>
        )}
        {loading && (
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-sm text-neutral-600 shadow-sm">
            Loading market data…
          </div>
        )}
        {data && (
          <>
            <div className="text-xs text-neutral-500">
              Updated: {new Date().toLocaleString()}
            </div>
            <CoinTable
              coins={data}
              onRemove={(id) => setIds((prev) => prev.filter((x) => x !== id))}
            />
          </>
        )}
      </section>
      <footer className="mt-8 text-xs text-neutral-500">
        Data from CoinGecko markets endpoint.
      </footer>
    </main>
  );
}
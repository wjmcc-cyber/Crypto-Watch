"use client";

import * as React from "react";

export type Coin = {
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

/**
 * Format a number with thousands separators and no decimal places.
 */
function fmtNum(n: number) {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 0 }).format(n);
}

/**
 * Format a price with up to six decimal places for small values or two for large.
 */
function fmtPrice(n: number) {
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: n < 1 ? 6 : 2 }).format(n);
}

/**
 * Format a percentage value.
 */
function fmtPct(n: number | null) {
  if (n === null || Number.isNaN(n)) return "—";
  return `${n.toFixed(2)}%`;
}

type SortKey = "rank" | "price" | "change" | "mcap" | "vol";
type SortDir = "asc" | "desc";

export function CoinTable({
  coins,
  onRemove,
}: {
  coins: Coin[];
  onRemove: (id: string) => void;
}) {
  const [sortKey, setSortKey] = React.useState<SortKey>("rank");
  const [sortDir, setSortDir] = React.useState<SortDir>("asc");

  const sorted = React.useMemo(() => {
    const s = [...coins];
    const dir = sortDir === "asc" ? 1 : -1;
    s.sort((a, b) => {
      const av = val(a);
      const bv = val(b);
      if (av < bv) return -1 * dir;
      if (av > bv) return 1 * dir;
      return 0;
    });
    return s;
    function val(c: Coin) {
      switch (sortKey) {
        case "rank":
          return c.market_cap_rank ?? 999999;
        case "price":
          return c.current_price ?? 0;
        case "change":
          return c.price_change_percentage_24h ?? -999999;
        case "mcap":
          return c.market_cap ?? 0;
        case "vol":
          return c.total_volume ?? 0;
      }
    }
  }, [coins, sortKey, sortDir]);

  function toggleSort(k: SortKey) {
    if (k === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(k);
      setSortDir(k === "rank" ? "asc" : "desc");
    }
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <table className="min-w-full text-sm">
        <thead className="bg-neutral-50 text-neutral-700">
          <tr className="text-left">
            <Th onClick={() => toggleSort("rank")} active={sortKey === "rank"}>Rank</Th>
            <Th>Name</Th>
            <Th onClick={() => toggleSort("price")} active={sortKey === "price"}>Price</Th>
            <Th onClick={() => toggleSort("change")} active={sortKey === "change"}>24h %</Th>
            <Th onClick={() => toggleSort("mcap")} active={sortKey === "mcap"}>Market Cap</Th>
            <Th onClick={() => toggleSort("vol")} active={sortKey === "vol"}>24h Volume</Th>
            <Th>24h Range</Th>
            <Th />
          </tr>
        </thead>
        <tbody className="divide-y divide-neutral-100">
          {sorted.map((c) => {
            const pct = c.price_change_percentage_24h ?? null;
            const pctClass =
              pct === null
                ? "text-neutral-500"
                : pct >= 0
                ? "text-emerald-700"
                : "text-red-700";
            return (
              <tr key={c.id} className="hover:bg-neutral-50">
                <td className="px-4 py-3 tabular-nums text-neutral-600">
                  {c.market_cap_rank ?? "—"}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.image} alt="" className="h-7 w-7 rounded-full" />
                    <div className="leading-tight">
                      <div className="font-medium text-neutral-900">{c.name}</div>
                      <div className="text-xs uppercase text-neutral-500">{c.symbol}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 tabular-nums text-neutral-900">${fmtPrice(c.current_price)}</td>
                <td className={`px-4 py-3 tabular-nums ${pctClass}`}>{fmtPct(pct)}</td>
                <td className="px-4 py-3 tabular-nums text-neutral-900">${fmtNum(c.market_cap)}</td>
                <td className="px-4 py-3 tabular-nums text-neutral-900">${fmtNum(c.total_volume)}</td>
                <td className="px-4 py-3 tabular-nums text-neutral-700">
                  {c.low_24h === null || c.high_24h === null
                    ? "—"
                    : `$${fmtPrice(c.low_24h)} – $${fmtPrice(c.high_24h)}`}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onRemove(c.id)}
                    className="rounded-xl border border-neutral-200 px-3 py-1.5 text-neutral-700 hover:bg-neutral-100"
                    title="Remove from watchlist"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            );
          })}
          {sorted.length === 0 && (
            <tr>
              <td className="px-4 py-8 text-center text-neutral-500" colSpan={8}>
                No coins in watchlist.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function Th({
  children,
  onClick,
  active,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  active?: boolean;
}) {
  return (
    <th
      className={[
        "px-4 py-3 font-medium",
        onClick ? "cursor-pointer select-none hover:text-neutral-900" : "",
        active ? "text-neutral-900" : "",
      ].join(" ")}
      onClick={onClick}
    >
      {children}
    </th>
  );
}
"use client";

import * as React from "react";

export function WatchlistControls({
  ids,
  setIds,
  vs,
  setVs,
}: {
  ids: string[];
  setIds: (ids: string[]) => void;
  vs: string;
  setVs: (vs: string) => void;
}) {
  const [input, setInput] = React.useState("");
  function add() {
    const id = input.trim().toLowerCase();
    if (!id) return;
    if (!ids.includes(id)) setIds([...ids, id]);
    setInput("");
  }
  function remove(id: string) {
    setIds(ids.filter((x) => x !== id));
  }
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm text-neutral-600">Quote</span>
          <select
            value={vs}
            onChange={(e) => setVs(e.target.value)}
            className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm"
          >
            <option value="usd">USD</option>
            <option value="cad">CAD</option>
            <option value="eur">EUR</option>
          </select>
        </div>
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => (e.key === "Enter" ? add() : null)}
            placeholder='Add coin id (e.g. "chainlink")'
            className="w-full rounded-xl border border-neutral-200 px-3 py-2 text-sm sm:w-80"
          />
          <button
            onClick={add}
            className="rounded-xl bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
          >
            Add
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {ids.map((id) => (
          <button
            key={id}
            onClick={() => remove(id)}
            className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs text-neutral-700 hover:bg-neutral-100"
            title="Click to remove"
          >
            {id} ✕
          </button>
        ))}
      </div>
      <div className="text-xs text-neutral-500">
        Uses CoinGecko coin IDs (not tickers). Example IDs: bitcoin, ethereum, solana, zcash.
      </div>
    </div>
  );
}
import { NextResponse } from "next/server";
import { buildMarketsUrl, coingeckoHeaders, type CoinMarket } from "@/lib/coingecko";

export const runtime = "nodejs";

type ApiResponse =
  | { ok: true; data: CoinMarket[]; ts: string }
  | { ok: false; error: string; ts: string };

// Simple in-memory cache keyed by query; resets after 30 seconds
let last: { key: string; ts: number; data: CoinMarket[] } | null = null;

function cleanIds(raw: string | null) {
  const fallback = [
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
  ];
  const ids = (raw ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
  const unique = Array.from(new Set(ids));
  return unique.length ? unique : fallback;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const vs_currency = (searchParams.get("vs") || "usd").toLowerCase();
  const ids = cleanIds(searchParams.get("ids"));
  const key = `${vs_currency}:${ids.join(",")}`;
  const now = Date.now();
  if (last && last.key === key && now - last.ts < 30_000) {
    const body: ApiResponse = { ok: true, data: last.data, ts: new Date().toISOString() };
    return NextResponse.json(body, { status: 200 });
  }
  const url = buildMarketsUrl({ vs_currency, ids });
  try {
    const res = await fetch(url, {
      headers: { accept: "application/json", ...coingeckoHeaders() },
      next: { revalidate: 30 },
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      const body: ApiResponse = {
        ok: false,
        error: `CoinGecko error ${res.status}: ${text || res.statusText}`,
        ts: new Date().toISOString(),
      };
      return NextResponse.json(body, { status: 502 });
    }
    const data = (await res.json()) as CoinMarket[];
    last = { key, ts: now, data };
    const body: ApiResponse = { ok: true, data, ts: new Date().toISOString() };
    return NextResponse.json(body, { status: 200 });
  } catch (e: any) {
    const body: ApiResponse = {
      ok: false,
      error: e?.message || "Fetch failed",
      ts: new Date().toISOString(),
    };
    return NextResponse.json(body, { status: 502 });
  }
}
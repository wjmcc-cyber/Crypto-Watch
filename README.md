# Crypto Price Tracker

This is a simple cryptocurrency price dashboard built with **Next.js**, **TypeScript** and **Tailwind CSS**. It uses the public CoinGecko API to fetch live market data and displays a watchlist of popular coins. You can add or remove coins by entering their CoinGecko IDs and switch the quote currency between USD, CAD and EUR.

## Features

- **Default watchlist:** Bitcoin (BTC), Ethereum (ETH), Zcash (ZEC) and ten more widely used coins (BNB, XRP, ADA, SOL, LTC, DOT, DOGE, MATIC, AVAX and TRON)【470845568556600†L201-L210】.
- **Search & edit:** Add any other coin by its CoinGecko ID using the search input, or remove coins by clicking the ❌ next to each ID.
- **Live updates:** Prices, market caps, volumes and 24‑hour changes refresh automatically every 30 seconds. You can also refresh manually.
- **Sortable table:** Click the column headers to sort by market cap rank, price, 24 hour change, market cap or volume.
- **Currency toggle:** View prices in USD, CAD or EUR.

## Getting started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the development server**

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

4. *(Optional)* Rename `.env.example` to `.env.local` and set `COINGECKO_API_KEY` if you have a CoinGecko demo or pro API key; otherwise the public endpoint will be used.

## Notes

- This project uses the [CoinGecko `/coins/markets` endpoint](https://www.coingecko.com/en/api/documentation) to fetch data. Requests are proxied through a Next.js API route at `/api/markets` which also caches results for 30 seconds.
- CoinGecko IDs are lowercase strings (e.g. `bitcoin`, `ethereum`, `cardano`). When adding a coin, you need to enter the ID rather than the ticker symbol.
- The default watchlist includes coins drawn from a current list of the largest cryptocurrencies by market capitalisation: Bitcoin (BTC), Ethereum (ETH), Binance Coin (BNB), Ripple (XRP), Cardano (ADA), Solana (SOL), Polkadot (DOT) and others【470845568556600†L201-L210】.

## License

This project is provided for educational purposes and has no warranty. Use at your own risk.
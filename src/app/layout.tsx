import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Crypto Price Tracker",
  description: "Live cryptocurrency price dashboard",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-100 font-sans">
        {children}
      </body>
    </html>
  );
}
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mauro CL | Champions League voorspeller",
  description: "Voorspel wedstrijden, speel mee met vrienden en ontdek uitgebreide Champions League-statistieken.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="nl"><body>{children}</body></html>;
}

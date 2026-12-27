import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Xnet — Communities grow together", template: "%s | Xnet" },
  description: "Create, discover and join communities. Participate for free and explore optional premium experiences."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

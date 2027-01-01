import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Xnet — Find your people. Make room to grow.", template: "%s | Xnet" },
  description: "A global network of communities built around interests, knowledge, expertise and shared passions. Community participation is free; premium experiences are optional."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

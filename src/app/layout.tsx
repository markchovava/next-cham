import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CHARMTEQ Engineering | Built to solve",
  description: "Engineering, innovation and technology to solve practical problems and contribute to Zimbabwe's growth.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

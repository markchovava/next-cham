import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/_components/footers/Footer";

export const metadata: Metadata = {
  title: "CHARMTEQ Engineering | Built to solve",
  description: `Engineering, innovation and technology to solve practical 
  problems and contribute to Zimbabwe's growth.`,
};


interface Props {
  children: React.ReactNode
}

export default function RootLayout({ children }: Readonly<Props>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        {children}
        <Footer />
      </body>
    </html>

  )
}

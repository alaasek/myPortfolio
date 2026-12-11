import { ReactNode } from "react";
import { Instrument_Sans, Instrument_Serif, Spline_Sans_Mono } from "next/font/google";
import "./globals.css";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--f-sans" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], variable: "--f-mono" });

export const metadata = {
  title: "Alaa Sekiou — AI Engineer & Full-Stack Developer",
  description: "Master 2 student in Intelligent Computer Systems at USTHB, working on AI, data science and full-stack development.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} ${mono.variable} font-sans antialiased`}>{children}</body>
    </html>
  );
}

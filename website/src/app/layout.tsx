import type { Metadata } from "next";
import {
  Radio_Canada_Big,
  Red_Hat_Text,
  Source_Code_Pro,
} from "next/font/google";
import "./globals.css";

const redHatText = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const radioCanadaBig = Radio_Canada_Big({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Connect Four — Minimax & Alpha-Beta Pruning",
  description:
    "Interactive Connect Four game powered by Minimax with Alpha-Beta Pruning and a 69-window heuristic evaluation function.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${redHatText.variable} ${radioCanadaBig.variable} ${sourceCodePro.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-surface font-sans text-on-surface antialiased selection:bg-primary-container selection:text-on-primary-container">
        {children}
      </body>
    </html>
  );
}

import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";

export const displayFont = Sofia_Sans_Extra_Condensed({
  weight: "900",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display-face",
});

export const textFont = Sofia_Sans({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-text-face",
});

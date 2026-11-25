import { Outfit, Plus_Jakarta_Sans, Tajawal } from "next/font/google";

/** Self-hosted via next/font — no render-blocking Google CSS @import */
export const fontTajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
  preload: true,
});

export const fontOutfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const fontJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const fontVariables = `${fontTajawal.variable} ${fontOutfit.variable} ${fontJakarta.variable}`;

import {
  Cormorant_Garamond,
  Noto_Sans_Myanmar,
  Noto_Serif_Myanmar,
  Plus_Jakarta_Sans,
} from "next/font/google";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-jakarta",
});

const notoSerifMyanmar = Noto_Serif_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-noto-serif-myanmar",
});

const notoSansMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-noto-sans-myanmar",
});

export const fontVariables = [
  cormorant.variable,
  jakarta.variable,
  notoSerifMyanmar.variable,
  notoSansMyanmar.variable,
].join(" ");

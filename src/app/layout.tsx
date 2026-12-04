import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_Myanmar } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

const notoMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-myanmar",
});

export const metadata: Metadata = {
  title: "MyanType — Myanmar Unicode Typing Practice",
  description:
    "Minimalist, Monkeytype-inspired Myanmar Unicode typing practice app with syllable-cluster accuracy, Myanmar3/Pyidaungsu virtual keyboard, and live analytics.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="my"
      className={`${inter.variable} ${jetbrainsMono.variable} ${notoMyanmar.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

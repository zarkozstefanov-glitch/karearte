import "./globals.css";
import { Playfair, Montserrat, Caveat } from "next/font/google";
import { themeInitScript } from "@/lib/theme";
import { Preloader, preloaderScript } from "@/components/Preloader";
export { viewport } from "@/lib/meta";

// the event posters' type: a high-contrast didone for headings (Playfair 2, optical sizes + width axis)
// and a clean geometric sans for text and the spaced-out capitals
const display = Playfair({ subsets: ["latin", "cyrillic"], style: ["normal", "italic"], axes: ["opsz", "wdth"], variable: "--f-display", display: "swap" });
const body = Montserrat({ subsets: ["latin", "cyrillic"], weight: ["400", "500", "600", "700", "800"], variable: "--f-body", display: "swap" });
const hand = Caveat({ subsets: ["latin", "cyrillic"], weight: ["500", "700"], variable: "--f-hand", display: "swap" });


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bg" data-theme="night" className={`${display.variable} ${body.variable} ${hand.variable}`} suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#0E1430" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript + preloaderScript }} />
      </head>
      <body>
        <Preloader />
        {children}
      </body>
    </html>
  );
}

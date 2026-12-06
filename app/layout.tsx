import type { Metadata, Viewport } from "next";
import { Funnel_Display, Newsreader, Space_Mono } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Effects from "../components/Effects";
import { BOOT_SCRIPT, DEFAULT_APPEARANCE } from "../lib/appearance-config";
import "./globals.css";

const funnel = Funnel_Display({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-display" });
const serif = Newsreader({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-serif" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: {
    default: "Dr. Soumyashree Kar · PEARL Lab, IIT Bombay",
    template: "%s · Dr. Soumyashree Kar",
  },
  description:
    "Dr. Soumyashree Kar, Assistant Professor at CSRE, IIT Bombay, and PI of PEARL (Precision Analytics and Agri-Intelligence Lab): machine learning for plant phenomics, hyperspectral remote sensing and ocean forecasting.",
  keywords: ["Soumyashree Kar", "PEARL lab", "Precision Analytics and Agri-Intelligence Lab", "IIT Bombay", "CSRE", "plant phenomics", "hyperspectral", "machine learning", "ocean forecasting", "explainable AI"],
};

export const viewport: Viewport = { themeColor: "#0a0c0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${funnel.variable} ${serif.variable} ${mono.variable}`}
      data-bg={DEFAULT_APPEARANCE.bg}
      data-palette={DEFAULT_APPEARANCE.palette}
      data-layout={DEFAULT_APPEARANCE.layout}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip mono">SKIP TO CONTENT</a>
        <Effects />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

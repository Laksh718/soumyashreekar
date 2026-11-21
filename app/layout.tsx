import type { Metadata, Viewport } from "next";
import { Funnel_Display, Space_Mono } from "next/font/google";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Effects from "../components/Effects";
import "./globals.css";

const funnel = Funnel_Display({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-display" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: {
    default: "PEARL · Precision Analytics and Agri-Intelligence Lab · IIT Bombay",
    template: "%s · PEARL Lab, IIT Bombay",
  },
  description:
    "PEARL (Precision Analytics and Agri-Intelligence Lab) at CSRE, IIT Bombay, led by Dr. Soumyashree Kar: machine learning for plant phenomics, hyperspectral remote sensing and ocean forecasting.",
  keywords: ["PEARL lab", "Precision Analytics and Agri-Intelligence Lab", "Soumyashree Kar", "IIT Bombay", "CSRE", "plant phenomics", "hyperspectral", "machine learning", "ocean forecasting", "explainable AI"],
};

export const viewport: Viewport = { themeColor: "#0a0c0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${funnel.variable} ${mono.variable}`}>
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

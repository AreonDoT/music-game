import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Arcadia Vale | Game Soundtrack Composer",
  description:
    "Original game soundtracks, adaptive themes, and cinematic scoring for interactive worlds.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${mono.variable} antialiased`}>
        <div className="page-shell">
          <header className="site-header">
            <div className="site-brand">
              <span className="brand-dot" />
              <div>
                <p className="brand-name">areonDoT</p>
                <p className="brand-role">Композитор саундтреков для игр</p>
              </div>
            </div>
            <nav className="site-nav">
              <Link href="/">Home</Link>
              <Link href="/works">Works</Link>
              <Link href="/about">About</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
          </header>
          <main className="site-main">{children}</main>
          <footer className="site-footer">
            <p>Available for game launches, expansions, and live ops.</p>
            <p className="footer-note">Based in Berlin. Remote friendly.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}

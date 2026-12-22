import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/config";
import "./globals.css";

export const metadata: Metadata = {
  title: SITE.name,
  description: SITE.tagline,
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site">
          <div className="container">
            <Link className="logo" href="/">
              <img src="/favicon.svg" width={28} height={28} alt="" />
              {SITE.name}
            </Link>
            <nav>
              <a href="/#services">Services</a>
              <a href="/#contact">Contact</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer>
          <div className="container">
            © {new Date().getFullYear()} {SITE.name}. Contact form powered by <a href="https://formsubmit.app">FormSubmit</a>.
          </div>
        </footer>
      </body>
    </html>
  );
}

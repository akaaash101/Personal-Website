import type { Metadata } from "next";
import "@fontsource/ibm-plex-sans/latin-400.css";
import "@fontsource/ibm-plex-sans/latin-500.css";
import BackgroundReveal from "@/components/BackgroundReveal";
import Header from "@/components/Header";
import { site } from "@/content";
import "./globals.css";

const description = `${site.headline} ${site.intro}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s · ${site.name}` },
  description,
  openGraph: { title: site.name, description, url: "/", type: "website", images: [{ url: "/og.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <BackgroundReveal />
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:bg-card focus:p-3">
          Skip to content
        </a>
        <div className="mx-auto max-w-3xl px-5">
          <Header />
          <main id="main">{children}</main>
          <footer className="border-t border-line py-8 text-sm text-muted">
            {site.name}, {site.location}
          </footer>
        </div>
      </body>
    </html>
  );
}

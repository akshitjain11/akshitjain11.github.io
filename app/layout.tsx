import type { Metadata } from "next";
import { site } from "@/lib/config";
import "./globals.css";

/*
 * No webfonts. Times New Roman is the typeface this layout is imitating, it is
 * already on every machine, and loading a Google font to approximate it would
 * be both slower and less accurate.
 */

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.affiliation}`,
    template: `%s · ${site.name}`,
  },
  description: site.intro,
  openGraph: {
    title: site.name,
    description: site.intro,
    url: site.url,
    siteName: site.name,
    type: "website",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

/*
 * Resolves the theme before first paint, so a dark-mode visitor never gets a
 * white flash. Runs synchronously in <head>: a stored choice wins, otherwise
 * the OS preference decides. Stamping the attribute either way means the
 * toggle always knows what it is currently showing.
 */
const themeScript = `(function(){try{var s=localStorage.getItem("theme");var d=s==="dark"||s==="light"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=d;}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        {/* A fixed, modest measure; the period never went full-width. */}
        <div className="mx-auto w-full max-w-[920px] flex-1 px-5 pt-8 sm:px-7">
          {children}
        </div>
      </body>
    </html>
  );
}

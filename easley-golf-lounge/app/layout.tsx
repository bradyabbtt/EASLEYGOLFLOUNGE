import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "www.easleygolflounge.com";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");
  const base = new URL(`${protocol}://${host}`);
  const title = "Easley Golf Lounge | Indoor Golf in Easley, SC";
  const description =
    "Indoor golf in Easley, SC. $25 per simulator bay for up to four players. Play, practice, join a league, or host an event—open daily.";

  return {
    metadataBase: base,
    title,
    description,
    keywords: [
      "indoor golf Easley SC",
      "golf simulator Easley",
      "Upstate SC indoor golf",
      "Easley golf lounge",
      "indoor golf leagues",
    ],
    alternates: { canonical: "/" },
    openGraph: {
      title,
      description,
      type: "website",
      locale: "en_US",
      siteName: "Easley Golf Lounge",
      images: [{ url: new URL("/og.png", base).toString(), width: 1200, height: 630, alt: "Easley Golf Lounge — Easley's Home Course" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [new URL("/og.png", base).toString()],
    },
    robots: { index: true, follow: true },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#080A09",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

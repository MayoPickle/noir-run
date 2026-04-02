import type { Metadata, Viewport } from "next";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://noir.run"),
  title: {
    default: "noir.run",
    template: "%s | noir.run",
  },
  description:
    "noir.run turns rough business intent into working AI systems, internal tools, and launch-ready builds in focused shipping cycles.",
  openGraph: {
    title: "noir.run",
    description:
      "AI systems, internal tools, and rapid launch builds for teams that need working software fast.",
    url: "https://noir.run",
    siteName: "noir.run",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "noir.run",
    description:
      "AI systems, internal tools, and rapid launch builds for teams that need working software fast.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

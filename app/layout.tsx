import type { Metadata, Viewport } from "next";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://noir.run"),
  title: {
    default: "noir.run",
    template: "%s | noir.run",
  },
  description:
    "noir.run is an integrated full-stack product studio. Bring the idea and we carry it through scope, design, engineering, AI, deployment, and delivery.",
  openGraph: {
    title: "noir.run",
    description:
      "Integrated full-stack product delivery from rough idea to finished software.",
    url: "https://noir.run",
    siteName: "noir.run",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "noir.run",
    description:
      "Integrated full-stack product delivery from rough idea to finished software.",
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

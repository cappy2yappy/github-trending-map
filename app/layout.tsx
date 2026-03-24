import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GitHub Trending Map - Visualize Trending Repos by Location",
  description: "Discover trending GitHub repositories visualized by contributor location. See what developers around the world are building.",
  keywords: "github, trending, repositories, map, visualization, open source, developers",
  openGraph: {
    title: "GitHub Trending Map",
    description: "Visualize trending GitHub repositories by contributor location",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GitHub Trending Map",
    description: "Visualize trending GitHub repositories by contributor location",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

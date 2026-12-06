import type { Metadata, Viewport } from "next";
import "./globals.css";

const siteUrl = "https://jyotishmanpathak.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jyotishman Pathak · Full Stack & AI Engineer",
  description:
    "Full Stack Developer & AI Enthusiast based in Jorhat, Assam. Building real-time systems, autonomous AI agents, and shipping end-to-end products.",
  keywords: [
    "Jyotishman Pathak",
    "Full Stack Developer",
    "AI Engineer",
    "Real-time Systems",
    "Next.js",
    "TypeScript",
    "AI Agents",
    "Jorhat",
    "Assam",
  ],
  authors: [{ name: "Jyotishman Pathak", url: siteUrl }],
  creator: "Jyotishman Pathak",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/profile.png",
  },
  openGraph: {
    title: "Jyotishman Pathak · Full Stack & AI Engineer",
    description:
      "Building real-time systems, autonomous AI agents, and shipping end-to-end products from Jorhat, Assam.",
    url: siteUrl,
    siteName: "Jyotishman Pathak Portfolio",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/profile.png",
        alt: "Jyotishman Pathak Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jyotishman Pathak · Full Stack & AI Engineer",
    description:
      "Building real-time systems, autonomous AI agents, and shipping end-to-end products.",
    creator: "@jyotishman__dev",
    images: ["/profile.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jyotishman Pathak",
  jobTitle: "Full Stack Developer & AI Engineer",
  description:
    "Full Stack Developer & AI Enthusiast based in Jorhat, Assam. Building real-time systems, autonomous AI agents, and shipping end-to-end products.",
  url: siteUrl,
  image: `${siteUrl}/profile.png`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Jorhat",
    addressRegion: "Assam",
    addressCountry: "IN",
  },
  sameAs: [
    "https://github.com/jyotishman-dev",
    "https://x.com/jyotishman__dev",
    "https://www.linkedin.com/in/jyotishmanpathak",
  ],
};

// 3. Root Layout
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" data-theme="dark" suppressHydrationWarning>
      <body className="antialiased min-h-screen bg-[var(--bg)] text-[var(--text)] selection:bg-[var(--accent)] selection:text-[var(--bg)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

import "../public/styles.css";
import Script from "next/script";
import { SiteProvider } from "../components/site/SiteContext";

export const metadataBase = new URL("https://growoxa.com");

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07110d",
  // The status bar on a phone, and the colour the browser chrome wears.
  colorScheme: "dark",
};

export const metadata = {
  manifest: "/manifest.webmanifest",
  title: {
    template: "%s | Growoxa",
    default: "Growoxa – Best SMM Panel in Bangladesh",
  },
  description:
    "Grow your social presence with fast, affordable and reliable social media services. One simple SMM panel for creators, brands and agencies.",
  keywords: [
    "SMM panel",
    "social media marketing",
    "Bangladesh SMM panel",
    "Growoxa",
    "bKash",
    "Nagad",
    "Instagram followers",
    "YouTube subscribers",
    "TikTok followers",
    "Facebook likes",
  ],
  authors: [{ name: "Growoxa", url: "https://growoxa.com" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Growoxa",
    title: "Growoxa – Best SMM Panel in Bangladesh",
    description:
      "Grow your social presence with fast, affordable and reliable social media services. One simple SMM panel for creators, brands and agencies.",
    images: [
      {
        url: "/assets/growoxa-logo-transparent.png",
        width: 1271,
        height: 291,
        alt: "Growoxa logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Growoxa – Best SMM Panel in Bangladesh",
    description:
      "Grow your social presence with fast, affordable and reliable social media services.",
    images: ["/assets/og-dashboard.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      // Older browsers and crawlers ask for /favicon.ico by name and never
      // read the other entries, so it comes first.
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48 64x64" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: "Growoxa",
    statusBarStyle: "black-translucent",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-night font-sans text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Growoxa",
              "url": "https://growoxa.com",
              "logo": "https://growoxa.com/icon.png",
              "description":
                "Grow your social presence with fast, affordable and reliable social media services. One simple SMM panel for creators, brands and agencies.",
              "address": {
                "@type": "PostalAddress",
                "addressCountry": "BD"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+880-1234-567890",
                "contactType": "customer service",
                "availableLanguage": ["en", "bn"]
              },
              "sameAs": [
                "https://facebook.com/growoxa",
                "https://twitter.com/growoxa",
                "https://instagram.com/growoxa"
              ]
            })
          }}
        />
        <Script src="/scripts/catalog-scroll.js" strategy="beforeInteractive" />
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}

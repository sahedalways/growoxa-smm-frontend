import "../public/styles.css";
import Script from "next/script";
import { SiteProvider } from "../components/site/SiteContext";

export const metadataBase = new URL("https://luminous-fudge-d9f701.netlify.app");

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07110d",
  // The status bar on a phone, and the colour the browser chrome wears.
  colorScheme: "dark",
};

export const metadata = {
  manifest: "/manifest.webmanifest",
  // The icon a phone draws on the home screen, and the one Windows and
  // Android ask for. The tab favicon itself is fixed at 16px by the browser.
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
        <Script src="/scripts/catalog-scroll.js" strategy="beforeInteractive" />
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}

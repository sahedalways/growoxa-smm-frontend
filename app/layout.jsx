import "../public/styles.css";
import Script from "next/script";
import { SiteProvider } from "../components/site/SiteContext";

export const metadataBase = new URL("https://luminous-fudge-d9f701.netlify.app");

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07110d",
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

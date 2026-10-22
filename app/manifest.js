/**
 * The web app manifest.
 *
 * This is what a browser reads when somebody adds the site to their home
 * screen or installs it: the icon it draws, the colour behind it and the
 * name it is filed under. Without it, an installed site gets a tiny
 * screenshot of the page as its icon.
 *
 * The icons are generated from the Growoxa mark, so the installed app wears
 * the same brand as the site.
 */

const SITE_NAME = "Growoxa";

const DESCRIPTION =
  "Fast, affordable and reliable social media services. One simple SMM panel for creators, brands and agencies.";

export default function manifest() {
  return {
    name: `${SITE_NAME} — SMM Panel`,
    short_name: SITE_NAME,
    description: DESCRIPTION,
    start_url: "/dashboard/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#07110d",
    theme_color: "#07110d",
    categories: ["business", "productivity", "shopping"],
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        // Android crops a maskable icon to whatever shape the launcher
        // wants, so the mark is kept well inside the safe zone.
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Add funds",
        short_name: "Add funds",
        url: "/dashboard/funds/",
      },
      {
        name: "New order",
        short_name: "Order",
        url: "/dashboard/new-order/",
      },
      {
        name: "Support",
        short_name: "Support",
        url: "/dashboard/tickets/",
      },
    ],
  };
}

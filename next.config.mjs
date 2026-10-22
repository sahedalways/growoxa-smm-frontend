/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  /* Emit a self-contained server bundle in .next/standalone instead of the
     full project. The deploy ships that folder alone — no node_modules on
     the host, no `npm ci` needing a working package manager over SSH, and
     the transfer drops from ~900MB of build cache to a few MB. */
  output: "standalone",
  // Allow the live-preview proxy to request development assets.
  allowedDevOrigins: ["*.e2b.app", "127.0.0.1", "localhost"],
  images: {
    // Local artwork only. No `search` field is set on purpose: several
    // preserved asset URLs carry query strings, and a restrictive pattern
    // would reject them.
    localPatterns: [{ pathname: "/assets/**" }],
    // Preserve the crisp look of the existing artwork while still allowing
    // Next Image to resize and serve modern formats.
    qualities: [75, 90],
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      {
        source: "/:path+/index.html",
        destination: "/:path+/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

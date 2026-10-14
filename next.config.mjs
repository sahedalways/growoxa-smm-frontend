/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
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

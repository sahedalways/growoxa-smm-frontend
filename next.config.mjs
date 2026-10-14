/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // Allow the live-preview proxy to request development assets.
  allowedDevOrigins: ["*.e2b.app", "127.0.0.1", "localhost"],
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

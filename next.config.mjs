/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
        pathname: "/**",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/archive", destination: "/collections", permanent: false },
      { source: "/drops", destination: "/", permanent: false },
      { source: "/merch", destination: "/", permanent: false },
    ];
  },
  // Required for Sanity Studio embedded in Next.js 14
  experimental: {
    serverComponentsExternalPackages: ["sanity"],
  },
};

export default nextConfig;

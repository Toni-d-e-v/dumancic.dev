/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "js", "jsx"],
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  transpilePackages: ["next-mdx-remote"],
  // Blog je uklonjen; stari URL-ovi trajno vode na najbližu zamjenu.
  async redirects() {
    return [
      {
        source: "/blog/cryptap-non-custodial-placanja-od-pos-a-do-ecommercea",
        destination: "/work/cryptap",
        permanent: true,
      },
      { source: "/blog/:slug*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;

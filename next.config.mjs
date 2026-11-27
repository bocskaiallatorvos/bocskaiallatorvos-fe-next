/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // A szülőmappában másik package-lock.json is lehet; a projekt gyökerét rögzítjük
  outputFileTracingRoot: import.meta.dirname,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.bocskaiallatorvos.hu",
        pathname: "/wp-content/**",
      },
    ],
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Load the small public photos (R2, served from files.dohr.com) directly
    // instead of through /_next/image (optimizing on Workers would need a
    // Cloudflare Images binding).
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "files.dohr.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Load the small public Vercel Blob photos directly instead of through
    // /_next/image, on Vercel and Workers alike (optimizing on Workers would need
    // a Cloudflare Images binding).
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

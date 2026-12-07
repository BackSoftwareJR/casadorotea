/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    const security = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    const immutable = "public, max-age=31536000, immutable";
    return [
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: immutable }] },
      { source: "/icon.png", headers: [{ key: "Cache-Control", value: immutable }] },
      { source: "/og-image.jpg", headers: [{ key: "Cache-Control", value: "public, max-age=86400" }] },
      { source: "/:path*", headers: security },
    ];
  },
};

module.exports = nextConfig;

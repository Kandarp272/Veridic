import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];

const staticCacheHeaders = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // There is an unrelated package-lock.json in the user's home directory, which
  // makes Next infer the workspace root one level too high and trace files from
  // there. Pin it to this project.
  outputFileTracingRoot: process.cwd(),
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/brand/:path*",
        headers: staticCacheHeaders,
      },
      {
        source: "/grain.png",
        headers: staticCacheHeaders,
      },
      {
        source: "/og.png",
        headers: staticCacheHeaders,
      },
      {
        source: "/favicon.ico",
        headers: staticCacheHeaders,
      },
      {
        source: "/apple-icon.png",
        headers: staticCacheHeaders,
      },
      {
        source: "/icon.png",
        headers: staticCacheHeaders,
      },
    ];
  },
};

export default nextConfig;

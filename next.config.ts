import type { NextConfig } from "next";

// Where the NestJS backend listens. The browser never calls it directly:
// /api/* on this site is forwarded there, so the session cookie it sets is
// first-party, and Google's redirect URI stays {APP_URL}/api/auth/google/callback.
const backendUrl = process.env.BACKEND_URL ?? "http://localhost:4000";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${backendUrl}/api/:path*` }];
  },
  turbopack: {
    rules: {
      "*.css": {
        // Leave CSS modules to Next: `as: "*.css"` would rename them to
        // plain global CSS and their class names would come out empty.
        condition: { not: { path: /\.module\.css$/ } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

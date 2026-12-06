import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  async redirects() {
    return [{ source: "/", has: [{ type: "query", key: "order" }], destination: "/admin/dashboard", permanent: false }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/workspace-home.html" },
        { source: "/login", destination: "/login.html" },
        { source: "/signup", destination: "/login.html" },
        { source: "/get-started", destination: "/get-started.html" },
        { source: "/forgot-password", destination: "/login.html" },
        { source: "/client", destination: "/client.html" },
      ],
    };
  },
};

export default nextConfig;

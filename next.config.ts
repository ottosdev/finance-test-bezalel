import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Project instructions live in bezalel/; do not let `next dev` write AGENTS.md.
  agentRules: false,
  // Playwright builds into its own folder so it never touches a running `next dev`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;

import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@deck60/engine", "@deck60/catalog", "@deck60/tokens"],
  poweredByHeader: false,
};

export default config;

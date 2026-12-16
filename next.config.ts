import type { NextConfig } from "next";
const config: NextConfig = {
  reactStrictMode: true,
  images: { loader: "custom", loaderFile: "./src/lib/imageLoader.ts" },
};
export default config;

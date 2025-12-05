import type { NextConfig } from "next";
import * as path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  turbopack: {
    // path.join akan menangani backslash atau forward slash di Windows secara otomatis.
    root: path.join(__dirname, "../../"),
  },
};

export default nextConfig;

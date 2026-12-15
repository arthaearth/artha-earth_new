import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Storybook лежить у public/storybook; без цього /storybook дає 404.
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
  // Keystatic відкриває адмінку за 127.0.0.1 під час входу через GitHub
  allowedDevOrigins: ["127.0.0.1"],
  // кейси читаються з файлів content/work: на Vercel вони мають потрапити у збірку функцій
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

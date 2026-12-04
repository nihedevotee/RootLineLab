/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  ...(process.env.ROOTLINE_DEV_ORIGIN && {
    allowedDevOrigins: [process.env.ROOTLINE_DEV_ORIGIN],
  }),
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

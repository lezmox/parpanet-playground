import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  // Keeps the site out of search engines
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  async redirects() {
    return [
      { source: "/", destination: "/parpanet/", permanent: false },
      // ParpaSpots only lives on the real site
      { source: "/:path(map|parpanet/map)", destination: "https://www.parpa.tech/parpanet/map/", permanent: false },
      // Old links from when Parpanet lived at the domain root
      {
        source: "/:page(junat|bussit|kelikamerat|koululoppuu|kellotikittaa)",
        destination: "/parpanet/:page/",
        permanent: false,
      },
      { source: "/:file([^/]+\\.html|SuperBlobs\\.png)", destination: "/parpanet/:file", permanent: false },
    ];
  },
};

export default nextConfig;

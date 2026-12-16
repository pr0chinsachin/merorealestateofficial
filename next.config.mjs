export default {
  reactStrictMode: false,
  async headers() {
    return ["/search/results", "/contactAgentForm", "/contactToggle", "/footer", "/header"].map((source) => ({
      source,
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }));
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.merorealestate.com.au" }],
        destination: "https://merorealestate.com.au/:path*",
        permanent: true,
      },
      { source: "/dashboard", destination: "/", permanent: true },
    ];
  },
  images: {
    domains: [
      "localhost",
      "testapi.onlinecollegenotes.com",
      "merorealestateapi.swornimgroup.com.np",
    ],
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "5077",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "testapi.onlinecollegenotes.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "merorealestateapi.swornimgroup.com.np",
        pathname: "/**",
      },
    ],
  },
};

import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  // Serveur autonome pour l'image Docker ; Vercel n'en a pas besoin
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined,
  turbopack: { root: __dirname },
  // Adresses de l'ancien site, pour conserver les liens et le référencement
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/a-propos", permanent: true },
      { source: "/services.html", destination: "/formules", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
    ];
  },
};

export default config;

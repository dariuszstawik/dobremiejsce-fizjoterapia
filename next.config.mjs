/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["localhost:3000", "images.ctfassets.net"],
  },
  // Stałe przekierowania 301 (zmiany adresów w ramach redesignu – CLAUDE.md, zasada 3)
  async redirects() {
    return [
      // statyczne kopie wpisów z Contentful usunięte w punkcie 39 planu
      {
        source: "/blog/witamy-na-blogu2",
        destination: "/blog/witamy-na-blogu",
        statusCode: 301,
      },
      {
        source: "/blog/zaburzenia-napiecia-miesniowego-u-niemowlakow2",
        destination: "/blog/zaburzenia-napiecia-miesniowego-u-niemowlakow",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;

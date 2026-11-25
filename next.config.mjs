/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return ["pvc", "embroidered", "woven", "chenille", "leather", "printed"].flatMap(material =>
      ["/patches", "/custom-patches"].map(base => ({
        source: `${base}/${material}`,
        destination: `/custom-patches/${material}-patch`,
        permanent: true,
      }))
    );
  },
};

export default nextConfig;

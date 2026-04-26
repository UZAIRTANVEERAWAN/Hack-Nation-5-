/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/v1/api/:path*',
        destination: 'http://127.0.0.1:4000/v1/api/:path*',
      },
    ]
  },
};

export default nextConfig;

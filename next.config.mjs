 /** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/cintas',
        destination:
          'https://cintas.netlify.app/cintas',
      },
      {
        source: '/cintas/:path*',
        destination:
          'https://cintas.netlify.app/cintas/:path*',
      },
    ]
  },
}

export default nextConfig
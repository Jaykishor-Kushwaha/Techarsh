/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '55mb',
    },
  },
  async redirects() {
    const legacy = [
      ['/index.html', '/'],
      ['/about.html', '/about'],
      ['/contact.html', '/contact'],
      ['/history.html', '/about'],
      ['/team.html', '/about'],
      ['/testimonial.html', '/about'],
      ['/service-2.html', '/products'],
      ['/gallery.html', '/manufacturing#facility'],
      ['/technicaldata.html', '/quality'],
      ['/transformerradiators.html', '/products/transformer-radiators'],
      ['/distributiontransformerradiators.html', '/products/transformer-radiators'],
      ['/powertransformerradiators.html', '/products/transformer-radiators'],
      ['/pressedsteelradiators.html', '/products/transformer-radiators'],
      ['/transformercomponents.html', '/products'],
      ['/corrugatedtanks.html', '/products/corrugated-tanks'],
      ['/copperjumpers.html', '/products/copper-jumpers'],
      ['/automobilesprings.html', '/products/automobile-springs'],
      ['/coilsprings.html', '/products/coil-springs'],
      ['/compressionsprings.html', '/products/compression-springs'],
      ['/spiralsprings.html', '/products/spiral-springs'],
      ['/torsionsprings.html', '/products/torsion-springs'],
    ]
    return legacy.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }))
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default nextConfig

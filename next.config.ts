import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  agentRules: false,
  images: {
    // Miniaturas dos vídeos da seção "Do canal".
    remotePatterns: [{ protocol: 'https', hostname: 'i.ytimg.com' }],
  },
  // A página estática em public/diario-alheio/ precisa da barra final
  // (os links relativos dela dependem disso). Desligamos o redirect
  // automático e refazemos ele abaixo para todas as outras rotas.
  skipTrailingSlashRedirect: true,
  async redirects() {
    return [
      { source: '/:path((?!diario-alheio).+)/', destination: '/:path', permanent: true },
    ]
  },
  async rewrites() {
    return [{ source: '/diario-alheio/', destination: '/diario-alheio/index.html' }]
  },
}

export default nextConfig

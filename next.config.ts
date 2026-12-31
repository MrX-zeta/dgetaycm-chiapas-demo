import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  // Cada ruta sale como carpeta con index.html, así `out/` abre en cualquier servidor
  trailingSlash: true,
  images: { unoptimized: true },
  // Sin esto, `next dev` reescribe AGENTS.md
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;

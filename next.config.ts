import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Raíz fija: evita que Next use un package-lock.json de una carpeta superior
  turbopack: {
    root: __dirname,
  },
  images: {
    // AVIF primero (≈30 % menos que WebP), WebP de respaldo
    formats: ['image/avif', 'image/webp'],
    // Tamaños pensados para móviles: 360–430 px a 2x/3x
    deviceSizes: [360, 414, 640, 828, 1080, 1280, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    qualities: [60, 75],
  },
};

export default nextConfig;

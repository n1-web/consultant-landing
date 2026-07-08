import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    output: 'export',
    images: {
        unoptimized: true, // Это обязательно для GitHub Pages, чтобы картинки не ломались
      },
      basePath: '/consultant-landing',
};


export default nextConfig;



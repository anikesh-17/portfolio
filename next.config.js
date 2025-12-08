/** @type {import('next').NextConfig} */
const nextConfig = {
    // 3D assets can be heavy
    reactStrictMode: true,
    transpilePackages: ['three'],
    output: 'export',
};

module.exports = nextConfig;

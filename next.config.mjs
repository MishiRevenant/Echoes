/** @type {import('next').NextConfig} */
const nextConfig = {
    // ── Static Export for Hostinger ──────────────────────────────
    // Generates a fully static site in the `out/` folder.
    // Run: npm run build
    // Then upload the contents of `out/` to your Hostinger public_html folder.
    //
    // IMPORTANT: After uploading, also copy `public/contact.php` to the root
    // of your Hostinger public_html (alongside the exported files).
    output: 'export',

    // Trailing slash so paths like /blog/ work correctly on static hosts
    trailingSlash: true,

    images: {
        // Static export doesn't support Next.js Image Optimization.
        // Using unoptimized: true allows <img> tags to work normally.
        unoptimized: true,
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**',
            },
        ],
    },
};

export default nextConfig;

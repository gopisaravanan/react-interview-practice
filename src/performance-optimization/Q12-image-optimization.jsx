// Scenario-based question:

// "In your project, an e-commerce application displays hundreds of product images. The page takes too long to load because of large image files. How would you optimize image performance?"

// Interview answer:

// "I would optimize images using compression, modern formats like WebP or AVIF, and lazy loading. I would also use a CDN to improve image delivery and reduce page loading time."

<img src="/images/product.webp" loading="lazy" alt="Product" />;

// Explanation:
// - WebP: Reduces image file size.
// - loading="lazy": Loads images only when they are needed.
// - CDN: Delivers images from servers closer to users.
// - Compression: Reduces image size and network usage.
// Remember: Avoid lazy loading images that are immediately visible when the page opens.

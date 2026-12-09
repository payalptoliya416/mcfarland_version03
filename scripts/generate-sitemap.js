const fs = require("fs");
const path = require("path");
const { loadEnvConfig } = require("@next/env");

const projectDir = path.join(__dirname, "..");

// Load Next.js environment variables
loadEnvConfig(projectDir);

const BASE_URL = (
  process.env.NEXT_PUBLIC_WEBSITE_URL ||
  "https://capital-bids.com"
).replace(/\/$/, "");

const API_BASE =
  process.env.NEXT_PUBLIC_BASE_URL || "https://capital-bids.com/api/api";

const slugify = (text) =>
  String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

async function fetchAllCategories() {
  try {
    const response = await fetch(`${API_BASE}/inventory/categories`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return [];
    }
    if (!data.success || !data.data) return [];
    return data.data;
  } catch (error) {
    console.error("Failed to fetch categories:", error.message);
    return [];
  }
}

async function fetchAllMachinery(categories) {
  try {
    const cats =
      categories && categories.length ? categories : await fetchAllCategories();
    if (!cats.length) {
      console.error("No categories found");
      return [];
    }

    const categoryNames = cats.map((c) => c.category_name);
    console.log(`📦 Fetching machinery for ${categoryNames.length} categories...`);

    const response = await fetch(`${API_BASE}/inventory/machinery/category`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        categoryName: categoryNames,
        sort_by: "id",
        page: 1,
        per_page: 2000,
      }),
    });

    const text = await response.text();
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      console.error("Invalid JSON:", text.slice(0, 200));
      return [];
    }

    if (!data.success || !data.data) {
      console.error("API error:", data?.message || "No data");
      return [];
    }
    return data.data;
  } catch (error) {
    console.error("Failed to fetch machinery:", error.message);
    return [];
  }
}

async function generateSitemap() {
  console.log("🔄 Generating sitemap...");

  const staticPages = [
    { url: "/", priority: "1.0", changefreq: "daily" },
    { url: "/about-us", priority: "0.8", changefreq: "monthly" },
    { url: "/services", priority: "0.8", changefreq: "monthly" },
    { url: "/inventory", priority: "0.9", changefreq: "daily" },
    { url: "/faq", priority: "0.7", changefreq: "monthly" },
    { url: "/contact-us", priority: "0.8", changefreq: "monthly" },
    { url: "/privacy-policy", priority: "0.5", changefreq: "yearly" },
    { url: "/terms-condition", priority: "0.5", changefreq: "yearly" },
  ];

  const categories = await fetchAllCategories();
  console.log(`✅ Fetched ${categories.length} categories`);

  const categoryUrls = categories
    .map((cat) => {
      const catSlug = slugify(cat.category_name);
      if (!catSlug) return null;
      return {
        url: `/inventory/${catSlug}`,
        priority: "0.8",
        changefreq: "daily",
      };
    })
    .filter(Boolean);

  const machinery = await fetchAllMachinery(categories);
  console.log(`✅ Fetched ${machinery.length} machinery items`);

  const machineryUrls = machinery
    .map((item) => {
      const categorySlug = slugify(
        item.category?.category_name || item.category_name || "",
      );
      const makeSlug = slugify(item.make || "");
      const modelSlug = slugify(item.model || "");
      const auctionId = item.auction_id || item.id;

      if (!categorySlug || !makeSlug || !modelSlug || !auctionId) return null;

      return {
        url: `/inventory/${categorySlug}/${makeSlug}/${modelSlug}/${auctionId}`,
        priority: "0.8",
        changefreq: "daily",
      };
    })
    .filter(Boolean);

  const allUrls = [...staticPages, ...categoryUrls, ...machineryUrls];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (page) => `  <url>
    <loc>${BASE_URL}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>`;

  const publicDir = path.join(projectDir, "public");
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const sitemapPublicPath = path.join(publicDir, "sitemap.xml");
  fs.writeFileSync(sitemapPublicPath, sitemap);
  console.log(
    `✅ Sitemap generated with ${allUrls.length} URLs at public/sitemap.xml`,
  );

  const outDir = path.join(projectDir, "out");
  if (fs.existsSync(outDir)) {
    fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemap);
    console.log(`✅ Sitemap copied to out/sitemap.xml`);
  }
}

generateSitemap();

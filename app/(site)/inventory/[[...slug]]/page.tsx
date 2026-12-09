import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import {
  CATEGORIES_DATA,
  CATEGORY_ALIASES,
  unslugify,
  formatProductTitle,
  formatProductDescription,
  DEFAULT_COMPANY,
  DEFAULT_URL,
} from "@/lib/seoMetadata";
import {
  getAllCategories,
  getMachineryByCategory,
  getSingleInventory,
} from "@/api/categoryActions";

type Props = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  try {
    const params = (await props?.params) || {};
    const slugSegments = params?.slug || [];

    let categorySlug = "";
    let makeSlug = "";
    let modelSlug = "";
    let auctionId = "";

    if (slugSegments.length === 4 && !isNaN(Number(slugSegments[3]))) {
      categorySlug = slugSegments[0];
      makeSlug = slugSegments[1];
      modelSlug = slugSegments[2];
      auctionId = slugSegments[3];
    }

  // 1. DETAIL PAGE
  if (auctionId) {
    // const canonicalCat = CATEGORY_ALIASES[categorySlug] || categorySlug;
    // const catName = CATEGORIES_DATA[canonicalCat]?.title || unslugify(decodeURIComponent(categorySlug));
    const makeName = unslugify(decodeURIComponent(makeSlug));
    // const modelName = decodeURIComponent(modelSlug);

    let productData: any = null;
    try {
      const res = await getSingleInventory({
        // category: catName,
        // make: makeName,
        // model: modelName,
        auction_id: auctionId,
      });
      if (res?.success && res.data) {
        productData = res.data;
      }
    } catch (e) {
      // Ignore API errors on server and fallback to URL slugs
    }

    const fallbackMake = makeName;
    const fallbackModel = unslugify(decodeURIComponent(modelSlug));

    const title = productData
      ? `${formatProductTitle(productData)} | ${DEFAULT_COMPANY}`
      : `${[fallbackMake, fallbackModel].filter(Boolean).join(" ")} | ${DEFAULT_COMPANY}`;

    const description = productData
      ? formatProductDescription(productData, DEFAULT_COMPANY, DEFAULT_URL)
      : formatProductDescription(
          { make: fallbackMake, model: fallbackModel },
          DEFAULT_COMPANY,
          DEFAULT_URL
        );

    return {
      title,
      description,
    };
  }

  // 2. CATEGORY FILTER (e.g. /inventory/rollers or /inventory/backhoe-loaders,mini-excavators)
  let catSlugs: string[] = [];
  if (slugSegments.length === 1 && slugSegments[0] !== "all") {
    catSlugs = slugSegments[0]
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter(Boolean);
  }

  if (catSlugs.length === 1) {
    const slug = catSlugs[0];
    const canonical = CATEGORY_ALIASES[slug] || slug;
    if (canonical && CATEGORIES_DATA[canonical]) {
      const item = CATEGORIES_DATA[canonical];
      return {
        title: `${item.title} | ${DEFAULT_COMPANY}`,
        description: item.getDescription(DEFAULT_COMPANY, DEFAULT_URL),
      };
    }
    if (slug && slug !== "all") {
      const prettyCat = unslugify(slug);
      return {
        title: `${prettyCat} | ${DEFAULT_COMPANY}`,
        description: `Explore used ${prettyCat.toLowerCase()} and compare equipment. View listings and bid or buy with ${DEFAULT_COMPANY} on ${DEFAULT_URL}.`,
      };
    }
  } else if (catSlugs.length > 1) {
    const titles = catSlugs.map((slug) => {
      const canonical = CATEGORY_ALIASES[slug] || slug;
      return CATEGORIES_DATA[canonical]?.title || unslugify(slug);
    });
    return {
      title: `${titles.join(", ")} | ${DEFAULT_COMPANY}`,
      description: `Find used ${titles.map((t) => t.toLowerCase()).join(", ")} and compare machine specifications. View listings and bid or buy with ${DEFAULT_COMPANY} on ${DEFAULT_URL}.`,
    };
  }

    // 3. DEFAULT INVENTORY
    return {
      title: `Equipment Inventory | ${DEFAULT_COMPANY}`,
      description: `Browse equipment at ${DEFAULT_COMPANY} on ${DEFAULT_URL}. Compare construction and farm machinery, review specifications, and bid or buy online.`,
    };
  } catch (err) {
    return {
      title: `Equipment Inventory | ${DEFAULT_COMPANY}`,
      description: `Browse equipment at ${DEFAULT_COMPANY} on ${DEFAULT_URL}. Compare construction and farm machinery, review specifications, and bid or buy online.`,
    };
  }
}

export async function generateStaticParams() {
  const categorySlugs = Object.keys(CATEGORIES_DATA);
  const staticParams: { slug: string[] }[] = [
    { slug: [] },
    ...categorySlugs.map((slug) => ({ slug: [slug] })),
  ];

  try {
    const catRes = await getAllCategories();
    const catList = catRes?.data || [];
    const catNames = catList.map((c: any) => c.category_name);

    if (catNames.length > 0) {
      const machineryRes = await getMachineryByCategory(
        catNames,
        "",
        undefined,
        undefined,
        undefined,
        undefined,
        1,
        200
      );
      const items = (machineryRes?.data as any[]) || [];
      if (Array.isArray(items)) {
        for (const item of items) {
          if (item?.auction_id) {
            const catSlug = (item.category?.category_name || "machinery")
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-+|-+$/g, "");
            const makeSlug = (item.make || "make")
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-+|-+$/g, "");
            const modelSlug = (item.model || "model")
              .toLowerCase()
              .trim()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-+|-+$/g, "");
            const id = String(item.auction_id);

            staticParams.push({
              slug: [catSlug, makeSlug, modelSlug, id],
            });
          }
        }
      }
    }
  } catch (err) {
    // API not reachable during offline build, fallback to category list
  }

  return staticParams;
}

export default async function Page(props: Props) {
  const resolvedParams = (await props?.params) || {};
  const slug = resolvedParams?.slug || [];
  return <ClientPage key={slug.join("/")} initialSlug={slug} />;
}

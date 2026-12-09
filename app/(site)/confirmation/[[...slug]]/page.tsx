import type { Metadata } from "next";
import ClientPage from "./ClientPage";
import {
  CATEGORIES_DATA,
  CATEGORY_ALIASES,
  unslugify,
  formatProductTitle,
  DEFAULT_COMPANY,
  DEFAULT_URL,
} from "@/lib/seoMetadata";
import { getSingleInventory } from "@/api/categoryActions";

type Props = {
  params: Promise<{ slug?: string[] }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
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
    } catch (e) {}

    const fallbackMake = makeName;
    const fallbackModel = unslugify(decodeURIComponent(modelSlug));

    const productTitle = productData
      ? formatProductTitle(productData)
      : [fallbackMake, fallbackModel].filter(Boolean).join(" ");

    const hoursValue = productData?.working_hours
      ? String(productData.working_hours).replace(/\s*(hours|hrs)\.?$/i, "").trim()
      : "";
    const hoursPart = hoursValue ? ` ${hoursValue} hours.` : "";

    return {
      title: `Order Confirmation - ${productTitle} | ${DEFAULT_COMPANY}`,
      description: `Order confirmation for ${productTitle} at ${DEFAULT_COMPANY} on ${DEFAULT_URL}.${hoursPart} Review your order details.`,
    };
  }

  return {
    title: `Order Confirmation | ${DEFAULT_COMPANY}`,
    description: `Your order has been placed. Review confirmation details at ${DEFAULT_COMPANY} on ${DEFAULT_URL}.`,
  };
}

export function generateStaticParams() {
  return [{ slug: [] }];
}

export default function Page() {
  return <ClientPage />;
}

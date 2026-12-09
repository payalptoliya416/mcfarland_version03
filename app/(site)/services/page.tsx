import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";

import { DEFAULT_COMPANY, DEFAULT_URL } from "@/lib/seoMetadata";

export const metadata: Metadata = {
  title: `Equipment Services | ${DEFAULT_COMPANY}`,
  description:
    `Explore equipment sales, auctions, sourcing, inspections and logistics with ${DEFAULT_COMPANY} on ${DEFAULT_URL}. Find support for your next purchase.`,
};

export default function Services() {
  return <ServicesClient />;
}

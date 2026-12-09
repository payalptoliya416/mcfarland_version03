import type { Metadata } from "next";
import HomeClient from "./HomeClient";

import { DEFAULT_COMPANY, DEFAULT_URL } from "@/lib/seoMetadata";

export const metadata: Metadata = {
  title: `${DEFAULT_COMPANY} | ${DEFAULT_URL}`,
  description:
    `Buy or bid on construction and farm equipment with ${DEFAULT_COMPANY} at ${DEFAULT_URL}. Browse machinery listings, photos and specifications.`,
};

export default function Home() {
  return <HomeClient />;
}

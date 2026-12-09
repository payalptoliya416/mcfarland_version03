import type { Metadata } from "next";
import TermsClient from "./TermsClient";

import { DEFAULT_COMPANY, DEFAULT_URL } from "@/lib/seoMetadata";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${DEFAULT_COMPANY}`,
  description:
    `Read the ${DEFAULT_COMPANY} terms for using ${DEFAULT_URL}, including account requirements, equipment listings, bidding, payments and delivery.`,
};

export default function TermsCondition() {
  return <TermsClient />;
}

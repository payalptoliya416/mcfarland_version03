import type { Metadata } from "next";
import FaqClient from "./FaqClient";

import { DEFAULT_COMPANY, DEFAULT_URL } from "@/lib/seoMetadata";

export const metadata: Metadata = {
  title: `Buying & Bidding FAQ | ${DEFAULT_COMPANY}`,
  description:
    `Get answers about registration, bidding, payments, inspections and delivery at ${DEFAULT_COMPANY}. Learn how buying on ${DEFAULT_URL} works.`,
};

export default function FAQ() {
  return <FaqClient />;
}

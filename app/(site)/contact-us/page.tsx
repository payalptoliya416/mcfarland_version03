import type { Metadata } from "next";
import ContactUsClient from "./ContactUsClient";

import { DEFAULT_COMPANY, DEFAULT_URL } from "@/lib/seoMetadata";

export const metadata: Metadata = {
  title: `Contact ${DEFAULT_COMPANY} | ${DEFAULT_URL}`,
  description:
    `Contact ${DEFAULT_COMPANY} for help with equipment listings, bidding and delivery on ${DEFAULT_URL}. Find our phone, email and contact form.`,
};

export default function Contact() {
  return <ContactUsClient />;
}

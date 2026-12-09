import type { Metadata } from "next";
import AboutUsClient from "./AboutUsClient";

import { DEFAULT_COMPANY, DEFAULT_URL } from "@/lib/seoMetadata";

export const metadata: Metadata = {
  title: `About ${DEFAULT_COMPANY} | ${DEFAULT_URL}`,
  description:
    `Learn about ${DEFAULT_COMPANY} on ${DEFAULT_URL}, our equipment marketplace, and how we help buyers and sellers trade construction and farm machinery.`,
};

export default function AboutUs() {
  return <AboutUsClient />;
}

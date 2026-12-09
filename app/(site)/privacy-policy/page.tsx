import type { Metadata } from "next";
import PrivacyClient from "./PrivacyClient";

import { DEFAULT_COMPANY, DEFAULT_URL } from "@/lib/seoMetadata";

export const metadata: Metadata = {
  title: `Privacy Policy | ${DEFAULT_COMPANY}`,
  description:
    `Read how ${DEFAULT_COMPANY} collects, uses and protects personal information on ${DEFAULT_URL}, including cookies, data sharing and your rights.`,
};

export default function PrivacyPolicy() {
  return <PrivacyClient />;
}

"use client";

import { useSettings } from "@/contexts/SettingsContext";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";

interface CategoryMeta {
  title: string;
  getDescription: (company: string, url: string) => string;
}

const CATEGORIES_DATA: Record<string, CategoryMeta> = {
  "skid-steer-loaders": {
    title: "Skid Steer Loaders",
    getDescription: (c, u) =>
      `Compare used skid steer loaders for construction and site work. View listings and bid or buy with ${c} on ${u}.`,
  },
  "backhoe-loaders": {
    title: "Backhoe Loaders",
    getDescription: (c, u) =>
      `Find used backhoe loaders and compare machine specifications. View listings and bid or buy with ${c} on ${u}.`,
  },
  "mini-excavators": {
    title: "Mini Excavators",
    getDescription: (c, u) =>
      `Explore compact digging equipment and compare used mini excavators. View listings and bid or buy with ${c} on ${u}.`,
  },
  "telehandlers": {
    title: "Telehandlers",
    getDescription: (c, u) =>
      `Compare used telehandlers for lifting and material handling. View listings and bid or buy with ${c} on ${u}.`,
  },
  "wheel-excavators": {
    title: "Wheel Excavators",
    getDescription: (c, u) =>
      `Explore used wheel excavators and review machine specifications. View listings and bid or buy with ${c} on ${u}.`,
  },
  "track-excavators": {
    title: "Track Excavators",
    getDescription: (c, u) =>
      `Find used track excavators for digging and earthmoving work. View listings and bid or buy with ${c} on ${u}.`,
  },
  "rollers": {
    title: "Rollers",
    getDescription: (c, u) =>
      `Compare used rollers for compaction and construction projects. View listings and bid or buy with ${c} on ${u}.`,
  },
  "farm-tractors": {
    title: "Farm Tractors",
    getDescription: (c, u) =>
      `Explore used farm tractors and compare agricultural equipment. View listings and bid or buy with ${c} on ${u}.`,
  },
  "graders": {
    title: "Graders",
    getDescription: (c, u) =>
      `Browse used graders for roadwork and site preparation. View listings and bid or buy with ${c} on ${u}.`,
  },
  "dumpers": {
    title: "Dumpers",
    getDescription: (c, u) =>
      `Explore used dumpers for moving materials around the jobsite. View listings and bid or buy with ${c} on ${u}.`,
  },
  "dozers": {
    title: "Dozers",
    getDescription: (c, u) =>
      `Compare used dozers for grading and earthmoving projects. View listings and bid or buy with ${c} on ${u}.`,
  },
  "wheel-loaders": {
    title: "Wheel Loaders",
    getDescription: (c, u) =>
      `Browse used wheel loaders for loading and material handling. View listings and bid or buy with ${c} on ${u}.`,
  },
  "harvesters": {
    title: "Harvesters",
    getDescription: (c, u) =>
      `Explore used harvesters and compare agricultural machinery. View listings and bid or buy with ${c} on ${u}.`,
  },
};

const CATEGORY_ALIASES: Record<string, string> = {
  "skid-steer-loader": "skid-steer-loaders",
  "skid-steers": "skid-steer-loaders",
  "backhoe-loader": "backhoe-loaders",
  "backhoes": "backhoe-loaders",
  "mini-excavator": "mini-excavators",
  "telehandler": "telehandlers",
  "wheel-excavator": "wheel-excavators",
  "track-excavator": "track-excavators",
  "roller": "rollers",
  "farm-tractor": "farm-tractors",
  "tractors": "farm-tractors",
  "tractor": "farm-tractors",
  "grader": "graders",
  "motor-graders": "graders",
  "motor-grader": "graders",
  "dumper": "dumpers",
  "dump-trucks": "dumpers",
  "dump-truck": "dumpers",
  "dozer": "dozers",
  "bulldozers": "dozers",
  "bulldozer": "dozers",
  "wheel-loader": "wheel-loaders",
  "harvester": "harvesters",
  "combine-harvesters": "harvesters",
  "combine-harvester": "harvesters",
};

const unslugify = (slug: string) => {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

export default function MetadataUpdater() {
  const { companyName, webUrl } = useSettings();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!companyName) return;

    const updateMetadata = () => {
      if (typeof window === "undefined") return;

      const rawBrowserPath =
        typeof window !== "undefined" ? window.location.pathname : "";
      const currentPath =
        pathname ||
        (rawBrowserPath && rawBrowserPath !== "" ? rawBrowserPath : "/");
      // Normalize path by removing trailing slash (except for home page)
      const path = currentPath.replace(/\/$/, "") || "/";
      const segments = path.split("/").filter(Boolean);

      // Extract domain dynamically from website URL (window.location.hostname)
      const defaultUrl =
        process.env.NEXT_PUBLIC_WEB_URL || "Mcfarland-Bids.com";
      const getActiveWebUrl = () => {
        if (typeof window !== "undefined") {
          const hostname = window.location.hostname
            .replace(/^www\./i, "")
            .trim();
          if (
            hostname &&
            hostname !== "localhost" &&
            hostname !== "127.0.0.1"
          ) {
            if (hostname.toLowerCase() === defaultUrl.toLowerCase()) {
              return defaultUrl;
            }
            return hostname;
          }
        }
        return webUrl || defaultUrl;
      };

      const currentWebUrl = getActiveWebUrl();

      // Check if it's a dynamic machinery detail route:
      // /inventory/[category]/[make]/[model]/[id]
      // /checkout/[category]/[make]/[model]/[id]
      // /confirmation/[category]/[make]/[model]/[id]
      // /sale-agreement/[category]/[make]/[model]/[id]
      const isMachinery5Segments =
        (segments[0] === "inventory" ||
          segments[0] === "checkout" ||
          segments[0] === "confirmation" ||
          segments[0] === "sale-agreement") &&
        segments.length >= 5 &&
        !isNaN(Number(segments[segments.length - 1]));

      let title = `${companyName} | ${currentWebUrl}`;
      let description = `Buy or bid on construction and farm equipment with ${companyName} at ${currentWebUrl}. Browse machinery listings, photos and specifications.`;

      if (isMachinery5Segments) {
        const makeFromUrl = unslugify(decodeURIComponent(segments[2] || ""));
        const modelFromUrl = unslugify(decodeURIComponent(segments[3] || ""));
        const productTitle = `${makeFromUrl} ${modelFromUrl}`.trim() || "Machinery";

        if (segments[0] === "inventory") {
          // If title already has the full product name with year (from InventoryDetail), don't overwrite
          if (
            document.title.toLowerCase().includes(makeFromUrl.toLowerCase()) &&
            /\b(19|20)\d{2}\b/.test(document.title)
          ) {
            return;
          }
          title = `${productTitle} | ${companyName}`;
          description = `Buy or bid on this ${productTitle} at ${companyName} on ${currentWebUrl}. View photos and specifications.`;
        } else if (segments[0] === "checkout") {
          title = `Checkout - ${productTitle} | ${companyName}`;
          description = `Buy or bid on this ${productTitle} at ${companyName} on ${currentWebUrl}. Complete your purchase order.`;
        } else if (segments[0] === "confirmation") {
          title = `Order Confirmation - ${productTitle} | ${companyName}`;
          description = `Order confirmation for ${productTitle} at ${companyName} on ${currentWebUrl}. Review your order details.`;
        } else if (segments[0] === "sale-agreement") {
          title = `Sale Agreement - ${productTitle} | ${companyName}`;
          description = `Review and sign the sale agreement for ${productTitle} at ${companyName} on ${currentWebUrl}.`;
        }
      } else if (path === "/") {
        title = `${companyName} | ${currentWebUrl}`;
        description = `Buy or bid on construction and farm equipment with ${companyName} at ${currentWebUrl}. Browse machinery listings, photos and specifications.`;
      } else if (path.startsWith("/about-us")) {
        title = `About ${companyName} | ${currentWebUrl}`;
        description = `Learn about ${companyName} on ${currentWebUrl}, our equipment marketplace, and how we help buyers and sellers trade construction and farm machinery.`;
      } else if (path.startsWith("/contact-us")) {
        title = `Contact ${companyName} | ${currentWebUrl}`;
        description = `Contact ${companyName} for help with equipment listings, bidding and delivery on ${currentWebUrl}. Find our phone, email and contact form.`;
      } else if (path.startsWith("/faq")) {
        title = `Buying & Bidding FAQ | ${companyName}`;
        description = `Get answers about registration, bidding, payments, inspections and delivery at ${companyName}. Learn how buying on ${currentWebUrl} works.`;
      } else if (path.startsWith("/services")) {
        title = `Equipment Services | ${companyName}`;
        description = `Explore equipment sales, auctions, sourcing, inspections and logistics with ${companyName} on ${currentWebUrl}. Find support for your next purchase.`;
      } else if (path.startsWith("/privacy-policy")) {
        title = `Privacy Policy | ${companyName}`;
        description = `Read how ${companyName} collects, uses and protects personal information on ${currentWebUrl}, including cookies, data sharing and your rights.`;
      } else if (path.startsWith("/terms-condition") || path.startsWith("/terms-conditions")) {
        title = `Terms & Conditions | ${companyName}`;
        description = `Read the ${companyName} terms for using ${currentWebUrl}, including account requirements, equipment listings, bidding, payments and delivery.`;
      } else if (path.startsWith("/signup")) {
        title = `Sign Up | ${companyName}`;
        description = `Create an account with ${companyName} to start bidding and buying high-quality industrial and farm machinery.`;
      } else if (path === "/verify-account") {
        title = `Verify Account | ${companyName}`;
        description = `Verify your account at ${companyName} to complete your registration.`;
      } else if (path === "/tracking") {
        title = `Tracking | ${companyName}`;
        description = `Track your equipment shipment and delivery status at ${companyName} on ${currentWebUrl}.`;
      } else if (path.startsWith("/checkout")) {
        title = `Checkout | ${companyName}`;
        description = `Complete your purchase securely via our payment gateway at ${companyName} on ${currentWebUrl}.`;
      } else if (path.startsWith("/confirmation")) {
        title = `Order Confirmation | ${companyName}`;
        description = `Your order has been placed. Review confirmation details at ${companyName} on ${currentWebUrl}.`;
      } else if (path.startsWith("/sale-agreement")) {
        title = `Sale Agreement | ${companyName}`;
        description = `Review and sign the sale agreement for your machinery purchase at ${companyName} on ${currentWebUrl}.`;
      } else if (path.startsWith("/inventory")) {
        // Detect category slug from path (/inventory/:category) or search params (?category=...)
        let catSlugs: string[] = [];
        if (segments.length === 2 && segments[1] !== "inventory") {
          catSlugs = [segments[1].toLowerCase().trim()];
        } else {
          const paramCat =
            searchParams?.get("category") ||
            (typeof window !== "undefined"
              ? new URLSearchParams(window.location.search).get("category")
              : null);
          if (paramCat) {
            catSlugs = paramCat
              .split(",")
              .map((s) => s.trim().toLowerCase())
              .filter(Boolean);
          }
        }

        if (catSlugs.length === 1) {
          const catSlug = catSlugs[0];
          const canonical = CATEGORY_ALIASES[catSlug] || catSlug;
          if (canonical && CATEGORIES_DATA[canonical]) {
            const item = CATEGORIES_DATA[canonical];
            title = `${item.title} | ${companyName}`;
            description = item.getDescription(companyName, currentWebUrl);
          } else if (catSlug && catSlug !== "all") {
            const prettyCat = unslugify(catSlug);
            title = `${prettyCat} | ${companyName}`;
            description = `Explore used ${prettyCat.toLowerCase()} and compare equipment. View listings and bid or buy with ${companyName} on ${currentWebUrl}.`;
          } else {
            title = `Equipment Inventory | ${companyName}`;
            description = `Browse equipment at ${companyName} on ${currentWebUrl}. Compare construction and farm machinery, review specifications, and bid or buy online.`;
          }
        } else if (catSlugs.length > 1) {
          const titles = catSlugs.map((slug) => {
            const canonical = CATEGORY_ALIASES[slug] || slug;
            return CATEGORIES_DATA[canonical]?.title || unslugify(slug);
          });
          title = `${titles.join(", ")} | ${companyName}`;
          description = `Find used ${titles.map((t) => t.toLowerCase()).join(", ")} and compare machine specifications. View listings and bid or buy with ${companyName} on ${currentWebUrl}.`;
        } else {
          title = `Equipment Inventory | ${companyName}`;
          description = `Browse equipment at ${companyName} on ${currentWebUrl}. Compare construction and farm machinery, review specifications, and bid or buy online.`;
        }
      }
      // Admin routes
      else if (path === "/admin") {
        title = `Admin Login | ${companyName}`;
        description = `Administrator login portal for ${companyName}.`;
      } else if (path === "/admin/dashboard") {
        title = `Admin Dashboard | ${companyName}`;
        description = `Admin dashboard and activity overview for ${companyName}.`;
      } else if (path === "/admin/machinery") {
        title = `Manage Machinery | ${companyName}`;
        description = `Manage machinery inventory list and details at ${companyName}.`;
      } else if (path === "/admin/category") {
        title = `Manage Categories | ${companyName}`;
        description = `Manage categories and classifications at ${companyName}.`;
      } else if (path === "/admin/user-management") {
        title = `User Management | ${companyName}`;
        description = `View and manage registered users at ${companyName}.`;
      } else if (path === "/admin/bidding") {
        title = `Manage Bidding | ${companyName}`;
        description = `Manage bidding settings and active user bids at ${companyName}.`;
      } else if (path === "/admin/orders") {
        title = `Manage Orders | ${companyName}`;
        description = `View and manage orders at ${companyName}.`;
      } else if (path === "/admin/won-user") {
        title = `Won Users | ${companyName}`;
        description = `Manage won auctions and user assignments at ${companyName}.`;
      } else if (path === "/admin/settings") {
        title = `Admin Settings | ${companyName}`;
        description = `Manage administration and site configuration settings for ${companyName}.`;
      }
      // User routes
      else if (path === "/user/signin") {
        title = `User Sign In | ${companyName}`;
        description = `Sign in to your ${companyName} account to manage bids and view orders.`;
      } else if (path === "/user") {
        title = `My Dashboard | ${companyName}`;
        description = `User dashboard and activity overview for ${companyName}.`;
      } else if (path === "/user/profile") {
        title = `My Profile | ${companyName}`;
        description = `Manage your profile, preferences, and personal information at ${companyName}.`;
      } else if (path === "/user/bids") {
        title = `My Bids | ${companyName}`;
        description = `View and track your active bids on auctions at ${companyName}.`;
      } else if (path === "/user/won-bids") {
        title = `Won Bids | ${companyName}`;
        description = `View list of auctions you have won at ${companyName}.`;
      } else if (path === "/user/orders") {
        title = `My Orders | ${companyName}`;
        description = `View and manage your purchases and orders at ${companyName}.`;
      } else if (path === "/user/payments") {
        title = `My Payments | ${companyName}`;
        description = `View your payment history and statements at ${companyName}.`;
      }

      // Safe document title update - no node removal
      if (document.title !== title) {
        document.title = title;
      }

      // Safe meta description update - no node removal
      const descriptionTag = document.querySelector('meta[name="description"]');
      if (descriptionTag) {
        if (descriptionTag.getAttribute("content") !== description) {
          descriptionTag.setAttribute("content", description);
        }
      } else {
        const newMeta = document.createElement("meta");
        newMeta.setAttribute("name", "description");
        newMeta.setAttribute("content", description);
        document.head.appendChild(newMeta);
      }

      // Dynamic Robots meta tag to block search crawlers on admin and user dashboard pages
      const isNoIndex = path.startsWith("/admin") || path.startsWith("/user");
      let robotsTag = document.querySelector('meta[name="robots"]');
      if (isNoIndex) {
        if (!robotsTag) {
          robotsTag = document.createElement("meta");
          robotsTag.setAttribute("name", "robots");
          document.head.appendChild(robotsTag);
        }
        if (robotsTag.getAttribute("content") !== "noindex, nofollow") {
          robotsTag.setAttribute("content", "noindex, nofollow");
        }
      } else if (robotsTag) {
        if (robotsTag.getAttribute("content") !== "index, follow") {
          robotsTag.setAttribute("content", "index, follow");
        }
      }
    };

    // Run immediately and at staggered intervals to prevent Next.js client hydration overrides
    updateMetadata();
    const t1 = setTimeout(updateMetadata, 100);
    const t2 = setTimeout(updateMetadata, 300);
    const t3 = setTimeout(updateMetadata, 500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [companyName, webUrl, pathname, searchParams]);

  return null;
}

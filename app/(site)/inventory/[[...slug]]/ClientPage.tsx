"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import Loader from "@/components/common/Loader";
import InventoryHero from "@/components/inventory/InventoryHero";
import InventoryFilter from "@/components/inventory/InvetoryFilter";
import InventoryDetail from "@/components/inventory/InventoryDetail";

export default function ClientPage({ initialSlug }: { initialSlug?: string[] }) {
  const pathname = usePathname();
  const currentPath =
    pathname ||
    (typeof window !== "undefined" ? window.location.pathname : "") ||
    "";
  const segments = currentPath.split("/").filter(Boolean);

  // If path is /inventory/category/make/model/auctionId, segments = ['inventory', category, make, model, auctionId]
  const isDetailPage =
    (segments.length === 5 && !isNaN(Number(segments[4]))) ||
    (Boolean(initialSlug) && initialSlug!.length === 4 && !isNaN(Number(initialSlug![3])));

  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 flex items-center justify-center bg-white/60 backdrop-blur-sm">
          <Loader />
        </div>
      }
    >
      {isDetailPage ? (
        <InventoryDetail key={currentPath} />
      ) : (
        <>
          <InventoryHero />
          <InventoryFilter />
        </>
      )}
    </Suspense>
  );
}

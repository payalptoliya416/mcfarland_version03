import { Suspense } from "react";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import { getAllCategories, getSettingsByKeysFooter } from "@/api/categoryActions";
import NavigationLoader from "@/components/common/NavigationLoader";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let categories: any[] = [];
  let settings: any = null;

  try {
    const [categoriesRes, settingsRes] = await Promise.allSettled([
      getAllCategories(),
      getSettingsByKeysFooter(),
    ]);

    if (categoriesRes.status === "fulfilled" && categoriesRes.value?.success) {
      categories = categoriesRes.value.data || [];
    }

    if (settingsRes.status === "fulfilled" && settingsRes.value?.success) {
      settings = settingsRes.value.data || null;
    }
  } catch (err) {
    console.error("Layout API fetch error:", err);
  }

  return (
    <>
      <NavigationLoader />
      <Suspense fallback={null}>
        <Header categories={categories} settings={settings} />
      </Suspense>
      <main>{children}</main>
      <Footer />
    </>
  );
}

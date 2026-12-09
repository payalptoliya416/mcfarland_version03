"use client";

import { useEffect } from "react";

export default function VersionCheck() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkVersion = async () => {
      try {
        const res = await fetch(`/version.json?t=${Date.now()}`, {
          cache: "no-store",
          headers: {
            "Cache-Control": "no-cache",
            Pragma: "no-cache",
          },
        });
        if (!res.ok) return;

        const data = await res.json();
        const serverVersion = data?.version;
        if (!serverVersion) return;

        const localVersion = localStorage.getItem("app_build_version");

        if (!localVersion) {
          localStorage.setItem("app_build_version", serverVersion);
        } else if (localVersion !== serverVersion) {
          localStorage.setItem("app_build_version", serverVersion);
          window.location.reload();
        }
      } catch (e) {}
    };

    checkVersion();
  }, []);

  return null;
}


"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { getSettingsByKeysFooter } from "@/api/categoryActions";
import { SettingsData } from "@/api/data";

interface SettingsContextType {
  settings: SettingsData | null;
  companyName: string;
  phoneNumber: string;
  webUrl: string;
  isLoading: boolean;
  refreshSettings: () => Promise<void>;
}

const DEFAULT_COMPANY_NAME =
  process.env.NEXT_PUBLIC_COMPANY_NAME || "Mcfarland Equipment Auctions";
const DEFAULT_WEB_URL = process.env.NEXT_PUBLIC_WEB_URL || "Mcfarland-Bids.com";

const SettingsContext = createContext<SettingsContextType>({
  settings: null,
  companyName: DEFAULT_COMPANY_NAME,
  phoneNumber: "",
  webUrl: DEFAULT_WEB_URL,
  isLoading: true,
  refreshSettings: async () => {},
});

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings must be used within SettingsProvider");
  }
  return context;
};

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [settings, setSettings] = useState<SettingsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSettings = async () => {
    try {
      const res = await getSettingsByKeysFooter();
      if (res.success && res.data) {
        setSettings(res.data);
      }
    } catch (error) {
      console.error("Failed to fetch settings:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  const capitalizeCompanyName = (name: string) => {
    if (!name) return "";
    return name
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const [webUrl, setWebUrl] = useState<string>(DEFAULT_WEB_URL);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hostname = window.location.hostname.replace(/^www\./i, "").trim();
      if (hostname && hostname !== "localhost" && hostname !== "127.0.0.1") {
        if (hostname.toLowerCase() === DEFAULT_WEB_URL.toLowerCase()) {
          setWebUrl(DEFAULT_WEB_URL);
        } else {
          setWebUrl(hostname);
        }
      }
    }
  }, []);

  const companyName = settings?.company_name
    ? capitalizeCompanyName(settings.company_name)
    : DEFAULT_COMPANY_NAME;
  const phoneNumber = settings?.phone_no || "";

  return (
    <SettingsContext.Provider value={{ settings, companyName, webUrl, isLoading, phoneNumber, refreshSettings: fetchSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

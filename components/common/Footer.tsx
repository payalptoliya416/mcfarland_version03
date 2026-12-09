"use client";

import Link from "next/link";
import { useSettings } from "@/contexts/SettingsContext";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { GrLocation } from "react-icons/gr";
import { IoCallOutline, IoTimeOutline } from "react-icons/io5";
import { LuMail } from "react-icons/lu";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Loader from "./Loader";

function Footer() {
  const { settings, companyName } = useSettings();
  const router = useRouter();
  const [redirectLoading, setRedirectLoading] = useState(false);

  const handleRedirect = (path: string) => {
    setRedirectLoading(true);
    router.push(path);
  };
  const pathname = usePathname();
  useEffect(() => {
    setRedirectLoading(false);
  }, [pathname]);

  return (
    <>
      {redirectLoading && (
        <div className="fixed inset-0 bg-white/70 backdrop-blur-sm z-[9999] flex items-center justify-center">
          <Loader />
        </div>
      )}
      <section className="bg-[url(/assets/ready-bg2.png)] lg:bg-[url(/assets/ready-bg01.png)] 2xl:bg-[url(/assets/ready-bg.png)] bg-no-repeat w-full h-full mt-14 sm:mt-20 lg:mt-[110px] py-[60px] bg-position">
        <div className="grid grid-cols-12 container-custom mx-auto">
          <div className="col-span-12 sm:col-span-10 md:col-span-7 xl:col-span-5 2xl:col-span-4">
            <h3 className="text-white text-3xl md:text-[38px] md:leading-[55px] font-bold mb-[15px] mont-text">
              Ready to Buy or Sell Equipment Today?
            </h3>
            <p className=" text-white text-base leading-[26px] mb-[30px] pr-10">
              Join thousands of satisfied customers who trust {companyName}
              for industrial and agricultural machinery.
            </p>
            <Link
              href="/inventory"
              className="text-green bg-white py-[14px] px-[22px] rounded-lg text-base leading-[16px] font-semibold mont-text border border-green transition-all duration-300 hover:bg-green hover:text-white hover:border hover:border-white"
            >
              <span className="">Start Now</span>
            </Link>
          </div>
        </div>
      </section>
      <footer className="bg-gray py-[50px] ">
        <div className="container-custom mx-auto">
          <div className="grid grid-cols-12 pb-[42px] border-b border-para">
            <div className="col-span-12 lg:col-span-4 mb-10 lg:mb-0">
              <Link href="/" className="inline-block">
                {settings?.white_logo && (
                  <img
                    src={`${settings.white_logo}`}
                    alt={settings?.company_name || companyName || process.env.NEXT_PUBLIC_COMPANY_NAME || "Mcfarland Equipment Auctions"}
                    className="h-[75px] sm:h-[88px] md:h-[100px] lg:h-[112px] w-auto max-w-[260px] sm:max-w-[290px] lg:max-w-[340px] object-contain mb-4 sm:mb-[25px]"
                  />
                )}
              </Link>
              <p className="text-light-gray text-sm sm:text-base leading-[26px] mb-5 sm:mb-[30px] w-full">
                {companyName} is your trusted marketplace for buying, selling,
                and auctioning quality industrial machinery, tractors, and
                tools.
              </p>
              <div className="flex items-center gap-[15px]">
                {settings?.facebook && (
                  <a
                    href={settings.facebook}
                    target="_blank"
                    className="group border border-light-gray w-7 h-7 rounded-full flex justify-center items-center 
               transition-all duration-300 hover:border-green hover:bg-green/10 hover:scale-110"
                  >
                    <FaFacebookF className="text-light-gray group-hover:text-green" />
                  </a>
                )}

                {settings?.twitter && (
                  <a
                    href={settings.twitter}
                    target="_blank"
                    className="group border border-light-gray w-7 h-7 rounded-full flex justify-center items-center 
               transition-all duration-300 hover:border-green hover:bg-green/10 hover:scale-110"
                  >
                    <FaXTwitter className="text-light-gray group-hover:text-green" />
                  </a>
                )}

                {settings?.instagram && (
                  <a
                    href={settings.instagram}
                    target="_blank"
                    className="group border border-light-gray w-7 h-7 rounded-full flex justify-center items-center 
               transition-all duration-300 hover:border-green hover:bg-green/10 hover:scale-110"
                  >
                    <FaInstagram className="text-light-gray group-hover:text-green" />
                  </a>
                )}

                {settings?.linkedin && (
                  <a
                    href={settings.linkedin}
                    target="_blank"
                    className="group border border-light-gray w-7 h-7 rounded-full flex justify-center items-center 
               transition-all duration-300 hover:border-green hover:bg-green/10 hover:scale-110"
                  >
                    <FaLinkedinIn className="text-light-gray group-hover:text-green" />
                  </a>
                )}
              </div>
            </div>
            <div className="col-span-12 sm:col-span-6 lg:col-span-4 flex lg:justify-center mb-10 sm:mb-0">
              <div>
                <h3 className="text-orange mb-5 text-lg leading-[18px] mont-text">
                  Quick Links
                </h3>

                <ul className="space-y-[15px]">
                  <li>
                    <Link
                      href="/"
                      className="relative text-light-gray text-base leading-[16px] font-normal group cursor-pointer"
                    >
                      Home
                      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-green transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/inventory"
                      className="relative text-light-gray text-base leading-[16px] font-normal group cursor-pointer"
                    >
                      Inventory
                      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-green transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/about-us"
                      className="relative text-light-gray text-base leading-[16px] font-normal group cursor-pointer"
                    >
                      About
                      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-green transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/faq"
                      className="relative text-light-gray text-base leading-[16px] font-normal group cursor-pointer"
                    >
                      FAQ
                      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-green transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </li>

                  <li>
                    <Link
                      href="/contact-us"
                      className="relative text-light-gray text-base leading-[16px] font-normal group cursor-pointer"
                    >
                      Contact
                      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-green transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <div className="col-span-12 sm:col-span-6 lg:col-span-4">
              <h3 className="text-orange mb-5 text-lg leading-[18px] mont-text">
                Contact Info
              </h3>

              <a
                href={`tel:${settings?.phone_no?.replace(/\D/g, "")}`}
                className="group block mb-5 transition-all duration-300"
              >
                <div className="flex gap-3 items-center text-sm sm:text-base">
                  <div>
                    <div className="flex justify-center items-center w-10 h-10 rounded-full bg-white/10 group-hover:bg-green">
                      <IoCallOutline className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-light-gray group-hover:text-white text-sm sm:text-base">
                    {settings?.phone_no
                      ?.replace(/\D/g, "")
                      .replace(/^(\d{3})(\d{3})(\d{4})$/, "($1) $2-$3")}
                  </h3>
                </div>
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  settings?.address ?? "",
                )}`}
                target="_blank"
                className="group block mb-5"
              >
                <div className="flex gap-3 items-center">
                  <div>
                    <div className="flex justify-center items-center w-10 h-10 rounded-full bg-white/10 group-hover:bg-green">
                      <GrLocation className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-light-gray group-hover:text-white text-sm sm:text-base">
                    {settings?.company_name} {settings?.address}
                  </h3>
                </div>
              </a>

              <a
                href={`mailto:${settings?.email}`}
                className="group block mb-5"
              >
                <div className="flex gap-3 items-center">
                  <div>
                    <div className="flex justify-center items-center w-10 h-10 rounded-full bg-white/10 group-hover:bg-green">
                      <LuMail className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-light-gray group-hover:text-white text-sm sm:text-base">
                    {settings?.email}
                  </h3>
                </div>
              </a>

              <div className="group transition-all duration-300">
                <div className="flex gap-3 items-center">
                  <div>
                    <div
                      className="flex justify-center items-center w-10 h-10 rounded-full bg-white/10
                     transition-all duration-300 group-hover:bg-green group-hover:scale-110"
                    >
                      <IoTimeOutline className="text-white" />
                    </div>
                  </div>
                  <h3 className="text-light-gray text-sm sm:text-base transition-all duration-300 group-hover:text-white">
                    9am - 5pm Monday to Friday
                  </h3>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center 2xl:justify-between items-center pt-5 flex-wrap gap-4 text-center">
            <p className="text-light-gray text-sm sm:text-base font-normal">
              <Link href="/" className="text-orange font-semibold">
                {companyName ||
                  settings?.company_name ||
                  process.env.NEXT_PUBLIC_COMPANY_NAME ||
                  "Mcfarland Equipment Auctions"}
              </Link>{" "}
              is owned by{" "}
              {companyName
                ? companyName.toUpperCase().includes("LLC")
                  ? companyName.toUpperCase()
                  : `${companyName.toUpperCase()}, LLC`
                : (process.env.NEXT_PUBLIC_COMPANY_NAME ? `${process.env.NEXT_PUBLIC_COMPANY_NAME.toUpperCase()}, LLC` : "MCFARLAND EQUIPMENT AUCTIONS, LLC")}{" "}
              Reg nº : (2553175) - Copyright {new Date().getFullYear()} © All
              Rights Reserved
            </p>
            <p className="text-light-gray text-sm sm:text-base font-normal">
              <Link href="/terms-condition" className="mr-1">
                Terms & services
              </Link>
              <span className="mx-3 text-light-gray">|</span>
              <Link href="/privacy-policy">Privacy policy</Link>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;

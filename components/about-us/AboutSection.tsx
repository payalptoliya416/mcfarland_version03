"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  HiOutlineUsers,
  HiOutlineBuildingOffice2,
  HiOutlineMapPin,
} from "react-icons/hi2";
import { FaHandshake, FaGavel } from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import { useSettings } from "@/contexts/SettingsContext";

function AboutSection() {
   const { companyName ,settings } = useSettings();
   
  const timelineItems = [
    {
      icon: <HiOutlineUsers className="text-orange text-xl" />,
      title: "Our Story",
      description:
        "Mcfarland Equipment LLC was founded in 2000 by Martin Flores. The company began by trading a small number of equipment units. As demand grew, Martin expanded the business and began organizing and hosting local equipment auctions.",
    },
    {
      icon: <FaHandshake className="text-orange text-xl" />,
      title: "Building Strong Connections",
      description:
        "Over the years, the company gained experience in the auction business and built relationships with banks, contractors, and other companies. Those connections helped Mcfarland Equipment LLC source repossessed equipment from locations across the United States.",
    },
    {
      icon: <FaGavel className="text-orange text-xl" />,
      title: "Online Auction Platform",
      description: (
        <>
          Today, { companyName } brings that equipment to buyers
          through its online auction platform,{" "}
          <a
            href={process.env.NEXT_PUBLIC_WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-orange hover:underline font-medium"
          >
            www.mcfarland-bids.com
          </a>
          . The platform allows customers to browse equipment listings and
          participate in auctions online.
        </>
      ),
    },
  ];

  return (
    <section className="container-custom mx-auto my-16 lg:my-[100px]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

        {/* ── RIGHT SIDE ── */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col gap-6 order-2 lg:order-1"
        >
          {/* Image with badge */}
          <div className="relative rounded-2xl overflow-hidden">
            <Image
              src="/assets/ourstory.png"
              alt="Mcfarland Equipment Auctions"
              width={600}
              height={380}
              className="w-full h-[280px] sm:h-[340px] lg:h-[380px] object-cover"
            />
            {/* Dark overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Badge */}
            <div className="absolute bottom-5 left-2 sm:bottom-6 sm:left-6 flex items-center gap-3 bg-white/95 backdrop-blur-sm rounded-xl px-5 py-3 shadow-lg">
              <div className="w-10 h-10 rounded-full bg-orange/10 flex items-center justify-center">
                <MdLocationOn className="text-orange text-xl" />
              </div>
              <div>
                <p className="text-[13px] sm:text-[14px] font-semibold text-gray mont-text leading-tight">
                  Trusted in the
                  <br />
                  Equipment Auction Industry
                </p>
                <p className="text-orange font-bold text-[15px] sm:text-[16px] mont-text">
                  Since 2000
                </p>
              </div>
            </div>
          </div>

          {/* Company Info Card */}
          <motion.div
            className="bg-white rounded-2xl p-4 sm:p-7 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-shadow duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center flex-shrink-0">
                <HiOutlineBuildingOffice2 className="text-orange text-2xl" />
              </div>
              <div>
                <h3 className="text-[17px] sm:text-[18px] font-bold text-gray mont-text mb-2">
                  Company Information
                </h3>
                <p className="text-[14px] sm:text-[15px] leading-[24px] text-text-gray">
                  { companyName } is a brand name used by Mcfarland 
                  Equipment LLC. The company&apos;s New York Department of State
                  ID is 2553175.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Registered Address Card */}
          <motion.div
            className="bg-white rounded-2xl p-4 sm:p-7 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.1)] transition-shadow duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-orange/10 flex items-center justify-center flex-shrink-0">
                <HiOutlineMapPin className="text-orange text-2xl" />
              </div>
              <div>
                <h3 className="text-[17px] sm:text-[18px] font-bold text-gray mont-text mb-2">
                  Registered Address
                </h3>
                <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  settings?.address ?? "",
                )}`}
                target="_blank" 
              >
                <p className="text-[14px] sm:text-[15px] leading-[22px] text-text-gray">
                  {settings?.address}
                </p>
              </a>
              </div>
            </div>
          </motion.div>
        </motion.div>

         {/* ── LEFT SIDE ── */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="order-1 lg:order-2"
        >
          {/* Label */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-orange text-sm font-semibold tracking-[3px] uppercase mont-text">
              About Us
            </span>
            <span className="w-10 h-[2px] bg-orange rounded-full" />
          </div>

          {/* Heading */}
          <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] leading-[1.15] font-bold text-gray mont-text mb-5">
            About{" "}
            <span className="text-orange">
             { companyName }
            </span>
          </h2>

          {/* Intro */}
          <p className="text-[15px] sm:text-[16px] leading-[26px] text-text-gray mb-10 max-w-[520px]">
           { companyName } is the brand used by Mcfarland Equipment
            LLC, a New York company with a history in the equipment trade dating
            back to 2000.
          </p>

          {/* ── Timeline ── */}
          <div className="relative pl-10">
            {/* Vertical line */}
            <div className="absolute left-[15px] top-[20px] bottom-[20px] w-[2px] bg-gradient-to-b from-orange via-orange/40 to-orange/10" />

            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                className="relative mb-10 last:mb-0"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                {/* Circle icon */}
                <div className="absolute -left-12 top-0 w-[50px] h-[50px] rounded-full bg-[#FFF3E0] border-2 border-orange flex items-center justify-center z-10">
                  <div className="text-[14px]">{item.icon}</div>
                </div>

                {/* Content */}
                <div className="ml-4">
                  <h3 className="text-[18px] sm:text-[20px] font-bold text-gray mont-text mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] sm:text-[15px] leading-[24px] text-text-gray">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AboutSection;


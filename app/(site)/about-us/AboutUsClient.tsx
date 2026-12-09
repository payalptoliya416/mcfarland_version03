'use client'

import AboutUsHero from "@/components/about-us/AboutUsHero"
import AboutSection from "@/components/about-us/AboutSection"
import OurCommentment from "@/components/about-us/OurCommentment"
// import OurStory from "@/components/about-us/OurStory"
import TrustDriven from "@/components/about-us/TrustDriven"
import ChooseUs from "@/components/home/ChooseUs"
import FAQ from "@/components/home/FAQ"
import HowWork from "@/components/home/HowWork"
import Partner from "@/components/home/Partner"
import StatsSection from "@/components/inventory/StatsSection"

export default function AboutUsClient() {
  return (
    <>
      <AboutUsHero />
      {/* <OurStory /> */}
      <AboutSection />
      <HowWork />
      <ChooseUs />
      <StatsSection />
      <TrustDriven />
      <OurCommentment />
      <Partner />
      <FAQ />
    </>
  )
}

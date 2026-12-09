'use client'

import HowWork from "@/components/home/HowWork"
import CoreServices from "@/components/services/CoreServices"
import ServicesHero from "@/components/services/ServicesHero"
import WorkWithUs from "@/components/services/WorkWithUs"

export default function ServicesClient() {
  return (
    <>
      <ServicesHero />
      <CoreServices />
      <WorkWithUs />
      <HowWork />
    </>
  )
}

'use client'

import ContactForm from "@/components/contact-us/ContactForm"
import ContactUs from "@/components/contact-us/ContactUs"
import Location from "@/components/contact-us/Location"

export default function ContactUsClient() {
  return (
    <>
      <ContactUs />
      <Location />
      <ContactForm />
    </>
  )
}

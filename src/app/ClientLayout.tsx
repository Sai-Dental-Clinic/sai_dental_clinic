"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import dynamic from "next/dynamic"
import NewYearWish from './NewYearWish'
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import GoogleReviews from "@/components/common-ui/google-reviews/GoogleReviews"
import ContactSection from "@/components/common-ui/contactForm/ContactSection"
import GoogleBusinessQR from "@/components/common-ui/businessqr/GoogleBusinessQR"
import { contactLocations } from "@/data/contact/contact"
import CelebrationOverlay from "@/components/common-ui/celebration/CelebrationOverlay"

const ChatBotFloat = dynamic(
  () => import("@/components/common-ui/chatbot/ChatBotFloat").then((m) => m.ChatBotFloat),
  { ssr: false },
)

const WhatsAppFloat = dynamic(
  () => import("@/components/common-ui/whatsappfloat/WhatsappFloat").then((m) => m.WhatsAppFloat),
  { ssr: false },
)

const ConsultationFloat = dynamic(
  () => import("@/components/sections/consultation/ConsultationFloat").then((m) => m.ConsultationFloat),
  { ssr: false },
)

export default function ClientLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname()
  const [phase, setPhase] = useState<"waiting" | "wish" | "anniversary" | "done">("waiting")

  useEffect(() => {
    const t = setTimeout(() => window.scrollTo(0, 0), 50)
    return () => clearTimeout(t)
  }, [pathname])

  useEffect(() => {
    if (phase !== "waiting") return
    const now = Date.now()
    const seasonal = pathname === "/" && now >= Date.parse("2026-12-28T00:00:00+05:30")
      && now < Date.parse("2027-01-08T00:00:00+05:30")
    const t = setTimeout(() => setPhase(seasonal ? "wish" : "anniversary"), 1000)
    return () => clearTimeout(t)
  }, [pathname, phase])

  return (
    <>
      <Header />

      <main className="px-4 sm:px-0 w-full">{children}</main>

      <GoogleReviews />
      <ContactSection locations={contactLocations} />
      <GoogleBusinessQR />
      <Footer />

      <CelebrationOverlay
        trigger={phase === "anniversary"}
        duration={10000}
        onClose={() => setPhase("done")}
      />

      {phase === "wish" && <NewYearWish onDone={() => setPhase("anniversary")} />}
      <ConsultationFloat />
      <div className="fixed bottom-4 right-4 z-[9999] isolate">
        <ChatBotFloat />
      </div>
    </>
  )
}

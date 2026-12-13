import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import CareersPage from "@/components/careers-page"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Careers - ShabbyMinds",
  description:
    "Join ShabbyMinds. Internships in backend, frontend, full-stack, AI, ML, React and React Native, and full-time roles in engineering, product and sales.",
}

export default function Careers() {
  return (
    <div className="relative min-h-screen">
      <div className="relative z-10">
        <Navbar />
        <CareersPage />
        <Footer />
      </div>
    </div>
  )
}

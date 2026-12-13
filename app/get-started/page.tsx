import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import GetStartedFlow from "@/components/get-started-flow"

export default function GetStartedPage() {
  return (
    <div className="relative min-h-screen">
      <div data-nav="dark" className="relative z-10 bg-ink text-white">
        <Navbar />
        <GetStartedFlow />
        <Footer />
      </div>
    </div>
  )
}

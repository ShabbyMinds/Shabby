import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import CustomerInquiry from "@/components/customer-inquiry"

export default function InquiryPage() {
  return (
    <div className="relative min-h-screen">
      <div data-nav="dark" className="relative z-10 bg-ink text-white">
        <Navbar />
        <CustomerInquiry />
        <Footer />
      </div>
    </div>
  )
}

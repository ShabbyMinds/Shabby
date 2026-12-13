import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import ArtistsPage from "@/components/artists-page"

export default function Artists() {
  return (
    <div className="relative min-h-screen">
      <div data-nav="dark" className="relative z-10 bg-ink text-white">
        <Navbar />
        <ArtistsPage />
        <Footer />
      </div>
    </div>
  )
}

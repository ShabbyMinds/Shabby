import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export const metadata = {
  title: "ShabbyMinds - Terms and Conditions",
  description: "Terms and conditions for ShabbyMinds white label partnership program.",
}

export default function TermsConditions() {
  return (
    <>
      <Navbar />
      <section className="pb-24 pt-36 md:pt-44">
        <div className="mx-auto max-w-3xl px-4 sm:px-8">
          <h1 className="t-h1 mb-12">Terms and Conditions</h1>

          <div className="max-w-none">
            <div className="leading-relaxed">
              <p className="t-eyebrow mb-6 text-ink/45">Last updated: {new Date().toLocaleDateString()}</p>

              <h2 className="t-h4 mb-4 mt-12 border-t border-ink/10 pt-8">1. Agreement to Terms</h2>
              <p className="mb-6 text-ink/70">
                By accessing and using ShabbyMinds white label partnership program, you accept and agree to be bound by
                the terms and provision of this agreement.
              </p>

              <h2 className="t-h4 mb-4 mt-12 border-t border-ink/10 pt-8">2. Partnership Program</h2>
              <p className="mb-4 text-ink/70">
                ShabbyMinds offers a white label partnership program where partners can offer our technology services
                under their own brand. Partners earn commission based on their tier level and project value.
              </p>
              <ul className="mb-6 space-y-2 text-ink/70">
                <li>• All partnership tiers are completely free</li>
                <li>• Partners are promoted based on performance and client frequency</li>
                <li>• Commission rates range from 15% to 35% depending on tier and service</li>
                <li>• Partners handle client relationships and billing directly</li>
              </ul>

              <h2 className="t-h4 mb-4 mt-12 border-t border-ink/10 pt-8">3. Commission Structure</h2>
              <p className="mb-6 text-ink/70">
                Commission rates are determined by your partnership tier and the type of service provided. Partners bill
                clients directly and remit the agreed percentage to ShabbyMinds after project completion.
              </p>

              <h2 className="t-h4 mb-4 mt-12 border-t border-ink/10 pt-8">4. White Label Rights</h2>
              <p className="mb-6 text-ink/70">
                Partners have the right to present all services under their own brand. ShabbyMinds will not communicate
                directly with partner clients unless specifically requested for technical support.
              </p>

              <h2 className="t-h4 mb-4 mt-12 border-t border-ink/10 pt-8">5. Quality Standards</h2>
              <p className="mb-6 text-ink/70">
                All work delivered through the partnership program meets ShabbyMinds quality standards. We guarantee
                client satisfaction and will revise work at no additional cost within the original project scope.
              </p>

              <h2 className="t-h4 mb-4 mt-12 border-t border-ink/10 pt-8">6. Termination</h2>
              <p className="mb-6 text-ink/70">
                Either party may terminate the partnership agreement with 30 days written notice. All ongoing projects
                will be completed according to the original terms.
              </p>

              <h2 className="t-h4 mb-4 mt-12 border-t border-ink/10 pt-8">7. Intellectual Property</h2>
              <p className="mb-6 text-ink/70">
                All work created through the partnership program becomes the property of the end client. ShabbyMinds
                retains rights to methodologies and proprietary processes used in delivery.
              </p>

              <h2 className="t-h4 mb-4 mt-12 border-t border-ink/10 pt-8">8. Limitation of Liability</h2>
              <p className="mb-6 text-ink/70">
                ShabbyMinds liability is limited to the value of the specific project in question. We are not liable for
                indirect, consequential, or punitive damages.
              </p>

              <h2 className="t-h4 mb-4 mt-12 border-t border-ink/10 pt-8">9. Contact Information</h2>
              <p className="text-ink/70">
                For questions about these terms, please contact us at info@shabbyminds.com
              </p>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import SplitText from "@/components/motion/split-text"
import Reveal from "@/components/motion/reveal"

export const metadata = {
  title: "ShabbyMinds - Success Stories",
  description: "Coming soon - Success stories from our white label partners.",
}

export default function SuccessStories() {
  return (
    <>
      <Navbar />
      <section className="relative flex min-h-[80vh] items-center overflow-hidden pb-24 pt-36">
        <div aria-hidden className="absolute left-1/2 top-1/3 h-[30rem] w-[44rem] -translate-x-1/2 rounded-full bg-blush-light/80 blur-[120px]" />
        <div className="u-container relative text-center">
          <Reveal trigger="load" y="1rem">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 text-sm ring-1 ring-ink/10">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand" />
              Coming Soon
            </span>
          </Reveal>
          <SplitText as="h1" trigger="load" delay={0.1} className="t-display mt-8">
            Success <em className="italic">stories.</em>
          </SplitText>
          <Reveal trigger="load" delay={0.5}>
            <p className="t-large mx-auto mt-8 max-w-2xl text-ink/60">
              We&apos;re currently collecting amazing success stories from our white label partners. Check back soon to
              see how our partners are building successful tech agencies.
            </p>
          </Reveal>
        </div>
      </section>
      <Footer />
    </>
  )
}

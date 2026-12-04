import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, Play } from 'lucide-react'

export default function HomePage() {
  return (
    <main id="main">
      <section className="hero">
        <video className="hero-video" autoPlay muted loop playsInline poster="/nile-delta-oranges.png" aria-label="Cargo vessel travelling across the sea">
          <source src="https://videos.pexels.com/video-files/3195394/3195394-hd_1920_1080_25fps.mp4" type="video/mp4" />
        </video>
        <div className="hero-shade" />
        <div className="hero-content wrap">
          <p className="hero-kicker"><span className="live-dot" /> ROOTED IN EGYPT. READY FOR THE WORLD.</p>
          <h1>Good things<br />grow <em>here.</em></h1>
          <p className="hero-copy">From the fertile banks of the Nile Delta, we bring the world produce with a little more sunshine in every bite.</p>
          <div className="hero-actions"><Link href="/products" className="button button-light">Explore our produce <ArrowRight size={17} /></Link><Link href="/about" className="text-link light-link">Meet Amgadco <ArrowUpRight size={16} /></Link></div>
        </div>
        <div className="hero-caption"><span><Play size={12} fill="currentColor" /> FROM FIELD TO FAR SHORE</span><span>CAIRO, EGYPT · 30°03&apos;N 31°21&apos;E</span></div>
        <a className="scroll-cue" href="#story" aria-label="Scroll to discover"><ArrowDown size={17} /></a>
      </section>

      <section className="intro-section section-pad" id="story">
        <div className="wrap intro-grid">
          <div className="intro-left"><p className="eyebrow"><span className="eyebrow-line" /> A PLACE THAT GROWS DIFFERENT</p><h2>Egyptian soil.<br /><em>Extraordinary</em> harvest.</h2></div>
          <div className="intro-right"><p className="body-large">The Nile Delta has nourished generations. Its rich earth, long sunlit seasons and the care of local growers make it one of the world&apos;s most remarkable places to grow fresh produce.</p><p>Amgadco connects this abundance to global markets—exporting carefully selected fruits and vegetables with quality you can taste and trace.</p><Link href="/about" className="text-link">Our story <ArrowUpRight size={16} /></Link></div>
        </div>
      </section>

      <section className="orange-feature">
        <div className="orange-image"><Image src="/nile-delta-oranges.png" alt="Freshly harvested oranges with green leaves from the Nile Delta" fill sizes="(max-width: 800px) 100vw, 52vw" priority /></div>
        <div className="orange-copy"><p className="eyebrow"><span className="eyebrow-line" /> THE ONE EVERYONE ASKS FOR</p><p className="orange-number">01 <span>BEST SELLER</span></p><h2>Orange,<br /><em>the bright one.</em></h2><p>Sun-ripened in the Delta. Picked at just the right moment. Our signature export is a little taste of Egyptian sunshine—packed with care, ready for the journey.</p><Link href="/products" className="button button-dark">Meet our produce <ArrowRight size={17} /></Link></div>
      </section>

      <section className="journey-section section-pad"><div className="wrap journey-inner"><p className="eyebrow"><span className="eyebrow-line" /> A JOURNEY WORTH MAKING</p><div className="journey-row"><h2>From fertile<br /><em>to faraway.</em></h2><div><p>Good produce deserves a good journey. We work closely with growers and logistics partners to move every harvest with care, consistency and a clear line back to its roots.</p><Link href="/mission-vision" className="text-link">What we stand for <ArrowUpRight size={16} /></Link></div></div><div className="journey-steps"><div><span>01</span><strong>Grown with care</strong><small>Rooted in Nile Delta soil</small></div><div><span>02</span><strong>Selected at peak</strong><small>Freshness comes first</small></div><div><span>03</span><strong>Shipped with purpose</strong><small>Across the world, with care</small></div></div></div></section>

      <section className="closing-cta"><div className="wrap closing-inner"><p className="eyebrow"><span className="eyebrow-line" /> LET&apos;S GROW SOMETHING GOOD</p><h2>Looking for your<br /><em>next great harvest?</em></h2><Link href="/contact" className="button button-light">Start a conversation <ArrowRight size={17} /></Link></div></section>
    </main>
  )
}

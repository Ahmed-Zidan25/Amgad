import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <Link className="brand footer-brand" href="/">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span>amgadco<span className="brand-period">.</span><small>FRESH FROM EGYPT</small></span>
          </Link>
          <p>From the fertile Nile Delta<br />to tables around the world.</p>
        </div>
        <div className="footer-links"><span className="eyebrow">EXPLORE</span><Link href="/about">About us</Link><Link href="/mission-vision">Mission & vision</Link><Link href="/products">Our products</Link><Link href="/contact">Get in touch</Link></div>
        <div className="footer-contact"><span className="eyebrow">FIND US</span><p>Nasr City Free Zone<br />Cairo, Egypt</p><a href="mailto:info@amgadco.com">info@amgadco.com <ArrowUpRight size={14} /></a></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Amgadco. Grown with care in Egypt.</span><span>Made for a fresher world.</span></div>
    </footer>
  )
}

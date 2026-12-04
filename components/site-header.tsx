'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/mission-vision', label: 'Mission & Vision' },
  { href: '/products', label: 'Our products' },
  { href: '/contact', label: 'Contact' },
]

export function SiteHeader() {
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let previousY = window.scrollY
    const handleScroll = () => {
      const currentY = window.scrollY
      if (!menuOpen && currentY > 120) setHidden(currentY > previousY && currentY > 180)
      else setHidden(false)
      previousY = currentY
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [menuOpen])

  return (
    <header className={`site-header ${hidden ? 'header-hidden' : ''}`}>
      <div className="header-inner">
        <Link className="brand" href="/" aria-label="Amgadco home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>amgadco<span className="brand-period">.</span><small>FRESH FROM EGYPT</small></span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <Link href="/contact" className="header-cta">Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" /></Link>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
      <nav className={`mobile-nav ${menuOpen ? 'mobile-nav-open' : ''}`} aria-label="Mobile navigation">
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={16} aria-hidden="true" /></Link>)}
      </nav>
    </header>
  )
}

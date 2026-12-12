import { useEffect, useRef, useState } from 'react'
import Hamburger from './Hamburger'
import '../styles/Navbar.css'

const pages = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact']

export default function Navbar() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const sections = pages.map(name => document.getElementById(name.toLowerCase()))
    function update() {
      setScrolled(sections[0].getBoundingClientRect().bottom <= 100)
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = sections.filter(el => el.getBoundingClientRect().top <= 100).pop()
      setActive(bottom ? 'contact' : current?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    function outside(event) {
      if (!toggle.current.closest('header').contains(event.target)) setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 801px)')
    const close = () => setOpen(false)
    desktop.addEventListener('change', close)
    window.addEventListener('keydown', dismiss)
    window.addEventListener('pointerdown', outside)
    window.addEventListener('focusin', outside)
    return () => {
      desktop.removeEventListener('change', close)
      window.removeEventListener('keydown', dismiss)
      window.removeEventListener('pointerdown', outside)
      window.removeEventListener('focusin', outside)
    }
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''} ${open ? 'expanded' : ''}`}>
      <a className="brand" href="#home" aria-label="Isra Chokwatana, home" onClick={() => setOpen(false)}>
        Isra C<span>.</span>
      </a>
      <button className="navbar__toggle" ref={toggle} aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>
        <Hamburger isOpen={open} />
      </button>
      <nav id="main-nav" aria-label="Main">
        {pages.map(page => (
          <a key={page} href={'#' + page.toLowerCase()} onClick={() => setOpen(false)}
            aria-current={active === page.toLowerCase() ? 'location' : undefined}>
            {page}
          </a>
        ))}
      </nav>
    </header>
  )
}

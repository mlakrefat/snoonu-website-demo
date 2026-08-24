import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 350);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'header-sticky py-3' : 'py-6'}`}
        style={{ willChange: 'background-color, padding' }}
      >
        <div
          className="section-px flex items-center justify-between"
          style={{ maxWidth: '1440px', margin: '0 auto' }}
        >
          {/* Brand lockup */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="flex flex-col leading-none"
            style={{ textDecoration: 'none' }}
          >
            <span
              className="font-cormorant"
              style={{
                fontSize: 'clamp(20px, 2.2vw, 28px)',
                fontWeight: 500,
                color: '#F4EBDD',
                letterSpacing: '-0.01em',
                lineHeight: 1.1,
              }}
            >
              SNOONU
            </span>
            <span
              className="font-arabic"
              style={{
                fontSize: 'clamp(13px, 1.2vw, 17px)',
                fontWeight: 400,
                color: '#B6A396',
                letterSpacing: '0.02em',
                lineHeight: 1.2,
                direction: 'rtl',
              }}
            >
              سنونو
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link"
                onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#menu"
              onClick={(e) => { e.preventDefault(); handleNavClick('#menu'); }}
              className="btn-primary-cream"
              style={{ fontSize: '12px', padding: '12px 26px' }}
            >
              Explore Menu
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-2 z-[210] relative"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <motion.span
              animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 7 : 0 }}
              transition={{ duration: 0.3 }}
              style={{
                display: 'block',
                width: '24px',
                height: '1.5px',
                backgroundColor: '#F4EBDD',
                transformOrigin: 'center',
              }}
            />
            <motion.span
              animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
              transition={{ duration: 0.2 }}
              style={{
                display: 'block',
                width: '18px',
                height: '1.5px',
                backgroundColor: '#F4EBDD',
              }}
            />
            <motion.span
              animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -7 : 0 }}
              transition={{ duration: 0.3 }}
              style={{
                display: 'block',
                width: '24px',
                height: '1.5px',
                backgroundColor: '#F4EBDD',
                transformOrigin: 'center',
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.5, ease: [0.77, 0, 0.175, 1] }}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: '#120D0B',
              zIndex: 200,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
            }}
          >
            {/* Decorative top brand */}
            <div style={{ position: 'absolute', top: '28px', left: '24px' }}>
              <span className="font-cormorant" style={{ color: '#F4EBDD', fontSize: '22px', fontWeight: 500 }}>
                SNOONU
              </span>
            </div>

            <nav
              className="flex flex-col items-center"
              style={{ gap: 'clamp(24px, 4vw, 36px)' }}
              aria-label="Mobile navigation"
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
                  className="mobile-nav-link"
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              style={{ marginTop: '48px' }}
            >
              <a
                href="#menu"
                onClick={(e) => { e.preventDefault(); handleNavClick('#menu'); }}
                className="btn-primary-cream"
              >
                Explore Menu
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              style={{
                position: 'absolute',
                bottom: '32px',
                fontFamily: 'IBM Plex Sans Arabic, sans-serif',
                fontSize: '18px',
                color: '#B6A396',
                direction: 'rtl',
              }}
            >
              سنونو
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

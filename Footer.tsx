import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const footerLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  const handleClick = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      ref={ref}
      style={{
        backgroundColor: '#120D0B',
        borderTop: '1px solid rgba(183, 163, 150, 0.08)',
        paddingTop: 'clamp(56px, 7vw, 96px)',
        paddingBottom: 'clamp(32px, 4vw, 52px)',
      }}
    >
      <div
        className="section-px"
        style={{ maxWidth: '1440px', margin: '0 auto' }}
      >
        {/* Main footer content */}
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 'clamp(32px, 4vw, 64px)',
            marginBottom: 'clamp(40px, 5vw, 72px)',
            alignItems: 'flex-start',
          }}
        >
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            style={{ gridColumn: '1 / 3' }}
          >
            <div
              className="font-cormorant"
              style={{
                fontSize: 'clamp(48px, 7vw, 100px)',
                fontWeight: 400,
                color: '#F4EBDD',
                letterSpacing: '-0.03em',
                lineHeight: 0.92,
                marginBottom: '12px',
              }}
            >
              SNOONU
            </div>
            <div
              className="font-arabic"
              style={{
                fontSize: 'clamp(24px, 3.5vw, 52px)',
                fontWeight: 300,
                color: '#B78358',
                direction: 'rtl',
                letterSpacing: '0.04em',
                lineHeight: 1.1,
                marginBottom: '24px',
              }}
            >
              سنونو
            </div>
            <div
              className="font-manrope"
              style={{
                fontSize: '12px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#725044',
              }}
            >
              Gaza, Palestine
            </div>
          </motion.div>

          {/* Links column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div
              className="font-manrope"
              style={{
                fontSize: '10px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#B78358',
                marginBottom: '20px',
              }}
            >
              Navigate
            </div>
            <nav aria-label="Footer navigation">
              <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={handleClick(link.href)}
                      className="nav-link"
                      style={{
                        fontSize: '14px',
                        fontWeight: 400,
                        letterSpacing: '0.04em',
                        textTransform: 'none',
                        color: '#B6A396',
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          style={{
            height: '1px',
            backgroundColor: 'rgba(183, 163, 150, 0.08)',
            marginBottom: '28px',
            transformOrigin: 'left',
          }}
        />

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <span
            className="font-manrope"
            style={{
              fontSize: '11px',
              color: '#725044',
              letterSpacing: '0.06em',
            }}
          >
            © SNOONU · سنونو · Gaza, Palestine
          </span>

          <span
            className="font-manrope"
            style={{
              fontSize: '11px',
              color: '#725044',
              letterSpacing: '0.04em',
              textAlign: 'right',
            }}
          >
            Concept design · All business information displayed as [NEEDS CONFIRMATION] requires verification
          </span>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
          .footer-grid > div:first-child {
            grid-column: 1 !important;
          }
        }
      `}</style>
    </footer>
  );
}

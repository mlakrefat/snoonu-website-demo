import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const contactFields = [
  {
    label: 'Address',
    value: null,
    confirmed: 'Gaza, Palestine',
    unconfirmed: 'Street address: [NEEDS CONFIRMATION]',
  },
  {
    label: 'Opening Hours',
    value: null,
    confirmed: null,
    unconfirmed: '[NEEDS CONFIRMATION]',
  },
  {
    label: 'Phone',
    value: null,
    confirmed: null,
    unconfirmed: '[NEEDS CONFIRMATION]',
  },
  {
    label: 'Online Ordering',
    value: null,
    confirmed: null,
    unconfirmed: '[NEEDS CONFIRMATION]',
  },
];

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section
      id="contact"
      className="section-py"
      style={{ backgroundColor: '#241713' }}
    >
      <div
        ref={ref}
        className="section-px"
        style={{ maxWidth: '1440px', margin: '0 auto' }}
      >
        {/* Header row */}
        <div
          className="contact-header-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(32px, 4vw, 64px)',
            marginBottom: 'clamp(48px, 6vw, 80px)',
            alignItems: 'flex-end',
          }}
        >
          <div>
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '20px',
              }}
            >
              <span
                style={{
                  width: '28px',
                  height: '1px',
                  backgroundColor: '#B78358',
                  display: 'inline-block',
                }}
              />
              <span className="font-manrope text-label" style={{ color: '#B6A396' }}>
                Find Us
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-cormorant display-section"
              style={{ color: '#F4EBDD', margin: 0 }}
            >
              Visit
              <br />
              <em style={{ fontStyle: 'italic', color: '#B78358' }}>SNOONU</em>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ paddingBottom: '8px' }}
          >
            <p
              className="font-manrope text-body"
              style={{ color: '#B6A396', margin: '0 0 16px 0' }}
            >
              Contact details and location information for SNOONU / سنونو in Gaza, Palestine.
              Please reach out directly for confirmed details.
            </p>
            <span className="needs-confirm">
              All contact details require confirmation
            </span>
          </motion.div>
        </div>

        {/* Contact grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '2px',
            borderRadius: '20px',
            overflow: 'hidden',
            border: '1px solid rgba(183, 163, 150, 0.1)',
          }}
        >
          {contactFields.map((field, i) => (
            <motion.div
              key={field.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.08 }}
              style={{
                padding: 'clamp(24px, 3vw, 40px)',
                backgroundColor: '#1A100D',
                borderRight: i < contactFields.length - 1 ? '1px solid rgba(183, 163, 150, 0.08)' : 'none',
              }}
            >
              <div
                className="font-manrope"
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#B78358',
                  marginBottom: '12px',
                }}
              >
                {field.label}
              </div>

              {field.confirmed && (
                <div
                  className="font-cormorant"
                  style={{
                    fontSize: 'clamp(20px, 2vw, 28px)',
                    color: '#F4EBDD',
                    fontWeight: 400,
                    letterSpacing: '-0.01em',
                    marginBottom: field.unconfirmed ? '8px' : '0',
                    lineHeight: 1.2,
                  }}
                >
                  {field.confirmed}
                </div>
              )}

              {field.unconfirmed && (
                <span className="needs-confirm">
                  {field.unconfirmed}
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          style={{
            marginTop: '16px',
            borderRadius: '20px',
            overflow: 'hidden',
            position: 'relative',
            height: 'clamp(200px, 25vw, 320px)',
            backgroundColor: '#1A100D',
            border: '1px solid rgba(183, 163, 150, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: '16px',
          }}
        >
          {/* Decorative map grid */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `
                linear-gradient(rgba(183, 163, 150, 0.04) 1px, transparent 1px),
                linear-gradient(90deg, rgba(183, 163, 150, 0.04) 1px, transparent 1px)
              `,
              backgroundSize: '40px 40px',
            }}
          />

          {/* Center marker */}
          <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'rgba(183, 131, 88, 0.15)',
                border: '1px solid rgba(183, 131, 88, 0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
              }}
            >
              <svg width="20" height="20" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="7" r="2.5" stroke="#B78358" strokeWidth="1.2" />
                <path
                  d="M8 1C5.24 1 3 3.24 3 6c0 3.75 5 9 5 9s5-5.25 5-9c0-2.76-2.24-5-5-5z"
                  stroke="#B78358"
                  strokeWidth="1.2"
                  fill="none"
                />
              </svg>
            </div>
            <div
              className="font-cormorant"
              style={{
                fontSize: 'clamp(20px, 2.5vw, 32px)',
                color: '#F4EBDD',
                fontWeight: 400,
                marginBottom: '4px',
              }}
            >
              Gaza, Palestine
            </div>
            <div
              className="font-arabic"
              style={{
                fontSize: '16px',
                color: '#B78358',
                direction: 'rtl',
              }}
            >
              غزة، فلسطين
            </div>
          </div>

          {/* Map disclaimer */}
          <div
            style={{
              position: 'absolute',
              bottom: '16px',
              left: 0,
              right: 0,
              textAlign: 'center',
            }}
          >
            <span
              className="font-manrope"
              style={{
                fontSize: '11px',
                color: '#725044',
                letterSpacing: '0.08em',
              }}
            >
              Abstract geographic placeholder — confirmed location data required for map integration
            </span>
          </div>
        </motion.div>

        {/* Social / contact links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          style={{
            marginTop: 'clamp(32px, 3vw, 48px)',
            padding: 'clamp(20px, 3vw, 32px) clamp(24px, 3vw, 40px)',
            backgroundColor: '#1A100D',
            borderRadius: '16px',
            border: '1px solid rgba(183, 163, 150, 0.08)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <div
              className="font-manrope"
              style={{
                fontSize: '10px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#B78358',
                marginBottom: '6px',
              }}
            >
              Social & Digital Presence
            </div>
            <span className="needs-confirm">
              Social handles & links: [NEEDS CONFIRMATION]
            </span>
          </div>
          <div
            className="font-manrope"
            style={{
              fontSize: '13px',
              color: '#725044',
              fontStyle: 'italic',
            }}
          >
            All ordering, delivery and reservation options to be confirmed with SNOONU directly
          </div>
        </motion.div>
      </div>

      {/* Mobile override */}
      <style>{`
        @media (max-width: 767px) {
          .contact-header-grid {
            grid-template-columns: 1fr !important;
          }
          .contact-info-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .contact-info-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

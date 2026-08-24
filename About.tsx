import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });
  const { ref: imgRef, inView: imgInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="about"
      className="section-py"
      style={{ backgroundColor: '#F4EBDD', position: 'relative', overflow: 'hidden' }}
    >
      {/* Subtle background texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(circle at 80% 20%, rgba(183,131,88,0.06) 0%, transparent 60%)`,
          pointerEvents: 'none',
        }}
      />

      <div
        className="section-px"
        style={{ maxWidth: '1440px', margin: '0 auto', position: 'relative', zIndex: 1 }}
      >
        <div
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(40px, 6vw, 96px)',
            alignItems: 'center',
          }}
        >
          {/* Left: Text */}
          <div ref={ref}>
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '24px',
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
              <span
                className="font-manrope text-label"
                style={{ color: '#725044' }}
              >
                Gaza, Palestine
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-cormorant display-section"
              style={{ color: '#241713', margin: '0 0 clamp(20px, 2.5vw, 32px) 0' }}
            >
              SNOONU<br />
              <em style={{ fontStyle: 'italic', color: '#B78358' }}>سنونو</em>
            </motion.h2>

            {/* Location confirmed */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                marginBottom: 'clamp(20px, 2vw, 28px)',
                padding: '14px 18px',
                backgroundColor: 'rgba(36, 23, 19, 0.05)',
                borderRadius: '10px',
                border: '1px solid rgba(36, 23, 19, 0.08)',
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                style={{ flexShrink: 0 }}
              >
                <circle cx="8" cy="7" r="2.5" stroke="#B78358" strokeWidth="1.2" />
                <path
                  d="M8 1C5.24 1 3 3.24 3 6c0 3.75 5 9 5 9s5-5.25 5-9c0-2.76-2.24-5-5-5z"
                  stroke="#B78358"
                  strokeWidth="1.2"
                  fill="none"
                />
              </svg>
              <span
                className="font-manrope"
                style={{ fontSize: '13px', color: '#241713', fontWeight: 500 }}
              >
                Gaza, Palestine
              </span>
            </motion.div>

            {/* Brand story placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div
                style={{
                  borderLeft: '2px solid rgba(183, 131, 88, 0.3)',
                  paddingLeft: '20px',
                  marginBottom: '28px',
                }}
              >
                <p
                  className="font-manrope text-body"
                  style={{
                    color: '#725044',
                    margin: '0 0 12px 0',
                    fontStyle: 'italic',
                  }}
                >
                  Brand story, philosophy and background:
                </p>
                <span className="needs-confirm" style={{ borderColor: '#725044', color: '#725044' }}>
                  [NEEDS CONFIRMATION]
                </span>
              </div>

              {/* Unconfirmed fields */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '12px',
                  marginBottom: '32px',
                }}
              >
                {[
                  { label: 'Founded', value: '[NEEDS CONFIRMATION]' },
                  { label: 'Speciality', value: 'Desserts & Sweets' },
                  { label: 'Dine-in', value: '[NEEDS CONFIRMATION]' },
                  { label: 'Delivery', value: '[NEEDS CONFIRMATION]' },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      padding: '14px 16px',
                      backgroundColor: 'rgba(36, 23, 19, 0.04)',
                      borderRadius: '10px',
                    }}
                  >
                    <div
                      className="font-manrope"
                      style={{
                        fontSize: '10px',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: '#B6A396',
                        marginBottom: '4px',
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      className="font-manrope"
                      style={{
                        fontSize: '13px',
                        color: '#241713',
                        fontWeight: 500,
                      }}
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <a
                href="#gallery"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary-dark"
              >
                View Gallery
                <span style={{ fontSize: '16px' }}>→</span>
              </a>
            </motion.div>
          </div>

          {/* Right: Image */}
          <motion.div
            ref={imgRef}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={imgInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ position: 'relative' }}
          >
            {/* Primary image */}
            <div
              className="img-mask"
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                aspectRatio: '4/5',
              }}
            >
              <img
                src="/images/about-bg.jpg"
                alt="Artisan dessert ingredients — demo imagery"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            {/* Floating accent — overlapping small image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={imgInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              style={{
                position: 'absolute',
                bottom: '-24px',
                right: '-24px',
                width: '44%',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '3px solid #F4EBDD',
              }}
            >
              <div className="img-mask" style={{ aspectRatio: '4/3', overflow: 'hidden' }}>
                <img
                  src="/images/pancake-stack.jpg"
                  alt="Pancake stack — demo imagery"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
              </div>
            </motion.div>

            {/* Arabic brand overlay on image */}
            <div
              style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                fontFamily: 'IBM Plex Sans Arabic, sans-serif',
                fontSize: 'clamp(16px, 2.5vw, 26px)',
                fontWeight: 300,
                color: 'rgba(244, 235, 221, 0.6)',
                direction: 'rtl',
                letterSpacing: '0.04em',
                pointerEvents: 'none',
              }}
            >
              سنونو
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile override */}
      <style>{`
        @media (max-width: 767px) {
          .about-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}

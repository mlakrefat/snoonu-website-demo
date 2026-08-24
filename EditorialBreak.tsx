import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function EditorialBreak() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const textX = useTransform(scrollYProgress, [0, 1], ['-3%', '3%']);

  const { ref: textRef, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section
      ref={sectionRef}
      style={{
        backgroundColor: '#F4EBDD',
        overflow: 'hidden',
        position: 'relative',
        minHeight: 'clamp(400px, 50vw, 700px)',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Background image with parallax */}
      <motion.div
        style={{
          y: bgY,
          position: 'absolute',
          inset: '-10%',
          zIndex: 0,
        }}
      >
        <img
          src="/images/dessert-texture.jpg"
          alt=""
          aria-hidden="true"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.18,
          }}
        />
      </motion.div>

      {/* Cream overlay gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(135deg, rgba(244,235,221,0.95) 0%, rgba(244,235,221,0.7) 50%, rgba(244,235,221,0.88) 100%)',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        ref={textRef}
        className="section-px"
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          width: '100%',
          position: 'relative',
          zIndex: 2,
          paddingTop: 'clamp(64px, 8vw, 120px)',
          paddingBottom: 'clamp(64px, 8vw, 120px)',
        }}
      >
        <div style={{ position: 'relative' }}>
          {/* Oversized brand mark */}
          <motion.div
            style={{ x: textX, overflow: 'hidden' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div
                className="font-cormorant display-brand"
                style={{
                  color: '#241713',
                  lineHeight: 0.9,
                  margin: 0,
                  userSelect: 'none',
                }}
              >
                SNOONU
              </div>
            </motion.div>
          </motion.div>

          {/* Arabic name — offset right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              position: 'absolute',
              right: 0,
              bottom: 'clamp(-32px, -4vw, -52px)',
              textAlign: 'right',
            }}
          >
            <span
              className="font-arabic"
              style={{
                fontSize: 'clamp(40px, 6vw, 90px)',
                fontWeight: 300,
                color: '#B78358',
                direction: 'rtl',
                display: 'block',
                letterSpacing: '0.04em',
                lineHeight: 1,
              }}
            >
              سنونو
            </span>
          </motion.div>
        </div>

        {/* Divider line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            height: '1px',
            backgroundColor: '#241713',
            opacity: 0.15,
            marginTop: 'clamp(60px, 7vw, 100px)',
            transformOrigin: 'left',
          }}
        />

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '24px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <span
            className="font-manrope"
            style={{
              fontSize: 'clamp(11px, 1vw, 13px)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#725044',
            }}
          >
            Waffles&nbsp;·&nbsp;Pancakes&nbsp;·&nbsp;Crepes&nbsp;·&nbsp;Cheesecake&nbsp;·&nbsp;Desserts
          </span>
          <span
            className="font-manrope"
            style={{
              fontSize: 'clamp(11px, 1vw, 13px)',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#725044',
            }}
          >
            Gaza, Palestine
          </span>
        </motion.div>
      </div>
    </section>
  );
}

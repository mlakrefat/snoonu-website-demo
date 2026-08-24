import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '5%']);

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        backgroundColor: '#120D0B',
        minHeight: '100svh',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Noise grain overlay */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '200px',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Radial glow from image side */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          width: '60%',
          height: '100%',
          background: 'radial-gradient(ellipse at 75% 40%, rgba(114,80,68,0.12) 0%, transparent 65%)',
          zIndex: 1,
          pointerEvents: 'none',
        }}
      />

      {/* Main editorial split layout */}
      <div
        className="section-px"
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: '5fr 7fr',
          gap: 'clamp(40px, 4vw, 72px)',
          alignItems: 'center',
          paddingTop: 'clamp(100px, 10vw, 128px)',
          paddingBottom: 'clamp(72px, 7vw, 100px)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* LEFT: Text content */}
        <motion.div style={{ y: textY }}>
          {/* Location eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: 'clamp(24px, 3vw, 40px)',
            }}
          >
            <span
              style={{
                width: '28px',
                height: '1px',
                backgroundColor: '#B78358',
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            <span
              className="font-manrope text-label"
              style={{ color: '#B6A396' }}
            >
              Gaza, Palestine
            </span>
          </motion.div>

          {/* Arabic brand name */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.38 }}
            style={{ marginBottom: '4px' }}
          >
            <span
              className="font-arabic"
              style={{
                fontSize: 'clamp(22px, 2.8vw, 44px)',
                fontWeight: 300,
                color: '#B78358',
                display: 'block',
                direction: 'rtl',
                letterSpacing: '0.05em',
                lineHeight: 1.2,
              }}
            >
              سنونو
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
            className="font-cormorant display-hero"
            style={{
              color: '#F4EBDD',
              margin: '0 0 clamp(20px, 2.5vw, 36px) 0',
              fontWeight: 400,
            }}
          >
            Where{' '}
            <em
              style={{
                fontStyle: 'italic',
                color: '#B78358',
                display: 'block',
              }}
            >
              Every
            </em>
            Dessert
            <br />
            <span style={{ fontSize: '0.72em', fontWeight: 300 }}>Tells a Story</span>
          </motion.h1>

          {/* Category line */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.65 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: 'clamp(28px, 3.5vw, 48px)',
            }}
          >
            <span
              style={{
                width: '16px',
                height: '1px',
                backgroundColor: 'rgba(183, 163, 150, 0.3)',
                display: 'inline-block',
                flexShrink: 0,
              }}
            />
            <span
              className="font-manrope"
              style={{
                color: '#B6A396',
                fontSize: 'clamp(10px, 0.8vw, 12px)',
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
              }}
            >
              Waffles · Pancakes · Crepes · Cheesecake · Desserts
            </span>
          </motion.div>

          {/* Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.82 }}
            style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}
          >
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary-cream"
            >
              Explore Menu
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M1 5H13M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>

            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-text-link"
              style={{ color: '#B6A396', fontSize: '12px' }}
            >
              View Gallery
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M1 5H13M9 1l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT: Photography */}
        <div style={{ position: 'relative' }}>
          {/* Accent border frame — sits behind image, offset */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              top: '-24px',
              right: '-16px',
              bottom: '32px',
              left: '24px',
              border: '1px solid rgba(183, 131, 88, 0.18)',
              borderRadius: '28px',
              zIndex: 0,
              pointerEvents: 'none',
            }}
          />

          {/* Main image with parallax */}
          <motion.div
            style={{ y: imgY, position: 'relative', zIndex: 1 }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                aspectRatio: '4/5',
                position: 'relative',
              }}
            >
              <img
                src="/images/hero-waffle.jpg"
                alt="Premium waffle dessert — editorial demo imagery"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  display: 'block',
                  transition: 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
              />

              {/* Dark bottom gradient overlay */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '40%',
                  background: 'linear-gradient(to top, rgba(18,13,11,0.5), transparent)',
                  pointerEvents: 'none',
                }}
              />

              {/* Demo badge */}
              <div
                style={{
                  position: 'absolute',
                  top: '16px',
                  left: '16px',
                  backgroundColor: 'rgba(18,13,11,0.72)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  borderRadius: '6px',
                  padding: '4px 10px',
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '10px',
                  letterSpacing: '0.09em',
                  color: '#B6A396',
                  textTransform: 'uppercase',
                }}
              >
                Demo Imagery
              </div>

              {/* Bottom label on image */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '20px',
                  left: '20px',
                }}
              >
                <span
                  className="font-cormorant"
                  style={{
                    fontSize: '22px',
                    fontWeight: 400,
                    color: 'rgba(244, 235, 221, 0.8)',
                    fontStyle: 'italic',
                    letterSpacing: '-0.01em',
                  }}
                >
                  Waffles
                </span>
              </div>
            </div>
          </motion.div>

          {/* Floating category count badge */}
          <motion.div
            initial={{ opacity: 0, x: -20, y: 10 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ duration: 0.65, delay: 1.05 }}
            style={{
              position: 'absolute',
              bottom: '-28px',
              left: '-32px',
              backgroundColor: '#241713',
              border: '1px solid rgba(183, 163, 150, 0.12)',
              borderRadius: '18px',
              padding: '18px 24px',
              zIndex: 10,
            }}
          >
            <div
              className="font-manrope"
              style={{
                fontSize: '9px',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#B6A396',
                marginBottom: '6px',
              }}
            >
              Dessert Categories
            </div>
            <div
              className="font-cormorant"
              style={{
                fontSize: 'clamp(20px, 2vw, 28px)',
                color: '#F4EBDD',
                fontWeight: 500,
                letterSpacing: '-0.01em',
                lineHeight: 1,
              }}
            >
              5 Signatures
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '28px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          zIndex: 10,
        }}
      >
        <span
          className="font-manrope"
          style={{ fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#725044' }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 1.6 }}
          style={{
            width: '1px',
            height: '36px',
            background: 'linear-gradient(to bottom, #B78358, transparent)',
          }}
        />
      </motion.div>
    </section>
  );
}

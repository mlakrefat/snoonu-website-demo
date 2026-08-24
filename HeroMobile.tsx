import { motion } from 'framer-motion';

export default function HeroMobile() {
  return (
    <section
      style={{
        backgroundColor: '#120D0B',
        minHeight: '100svh',
        display: 'flex',
        flexDirection: 'column',
        paddingTop: '88px',
        paddingBottom: '56px',
        paddingLeft: '22px',
        paddingRight: '22px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Grain */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '128px',
          opacity: 0.5,
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1 }}>
        {/* Location */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '20px',
          }}
        >
          <span style={{ width: '20px', height: '1px', backgroundColor: '#B78358', display: 'inline-block' }} />
          <span className="font-manrope" style={{ fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#B6A396' }}>
            Gaza, Palestine
          </span>
        </motion.div>

        {/* Arabic */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <span
            className="font-arabic"
            style={{
              fontSize: '28px',
              fontWeight: 300,
              color: '#B78358',
              direction: 'rtl',
              display: 'block',
              marginBottom: '8px',
            }}
          >
            سنونو
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-cormorant"
          style={{
            fontSize: 'clamp(52px, 14vw, 72px)',
            lineHeight: 1.0,
            letterSpacing: '-0.02em',
            color: '#F4EBDD',
            margin: '0 0 20px 0',
          }}
        >
          Where{' '}
          <em style={{ fontStyle: 'italic', color: '#B78358' }}>Every</em>
          <br />
          Dessert
          <br />
          Tells a Story
        </motion.h1>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            aspectRatio: '4/3',
            marginBottom: '24px',
            position: 'relative',
          }}
        >
          <img
            src="/images/hero-waffle.jpg"
            alt="Premium waffle dessert — demo imagery"
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <div
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              backgroundColor: 'rgba(18,13,11,0.7)',
              backdropFilter: 'blur(8px)',
              borderRadius: '6px',
              padding: '3px 8px',
              fontFamily: 'Manrope, sans-serif',
              fontSize: '9px',
              letterSpacing: '0.08em',
              color: '#B6A396',
              textTransform: 'uppercase',
            }}
          >
            Demo Imagery
          </div>
        </motion.div>

        {/* Category line */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="font-manrope"
          style={{
            color: '#B6A396',
            fontSize: '10px',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            marginBottom: '28px',
            margin: '0 0 28px 0',
          }}
        >
          Waffles · Pancakes · Crepes · Cheesecake · Desserts
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.75 }}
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
            <span style={{ fontSize: '16px' }}>→</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          marginTop: '32px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '1px',
            height: '32px',
            background: 'linear-gradient(to bottom, #B78358, transparent)',
          }}
        />
      </motion.div>
    </section>
  );
}

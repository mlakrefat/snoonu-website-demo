import { motion } from 'framer-motion';

const items = [
  'Waffles',
  'سنونو',
  'Pancakes',
  'Crepes',
  'SNOONU',
  'Cheesecake',
  'غزة',
  'Desserts',
  'Waffles',
  'سنونو',
  'Pancakes',
  'Crepes',
  'SNOONU',
  'Cheesecake',
  'غزة',
  'Desserts',
];

export default function CategoryTicker() {
  return (
    <div
      style={{
        backgroundColor: '#B78358',
        overflow: 'hidden',
        paddingTop: '14px',
        paddingBottom: '14px',
        position: 'relative',
      }}
      aria-hidden="true"
      role="presentation"
    >
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          display: 'flex',
          gap: '0',
          width: 'max-content',
        }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            style={{
              fontFamily: i % 2 === 0 ? 'Cormorant Garamond, serif' : 'IBM Plex Sans Arabic, sans-serif',
              fontSize: 'clamp(13px, 1.2vw, 16px)',
              fontWeight: i % 3 === 1 ? 400 : 500,
              color: '#120D0B',
              letterSpacing: i % 2 === 0 ? '0.08em' : '0.04em',
              paddingLeft: '32px',
              paddingRight: '32px',
              opacity: i % 4 === 3 ? 0.45 : 1,
              whiteSpace: 'nowrap',
              textTransform: i % 2 === 0 ? 'uppercase' : 'none',
              direction: item === 'سنونو' || item === 'غزة' ? 'rtl' : 'ltr',
            }}
          >
            {item}
            <span
              style={{
                display: 'inline-block',
                margin: '0 8px',
                opacity: 0.4,
                fontSize: '8px',
                verticalAlign: 'middle',
              }}
            >
              ●
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

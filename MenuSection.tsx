import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

interface Category {
  name: string;
  arabicNote?: string;
  image: string;
  size: 'large' | 'medium' | 'compact';
}

const categories: Category[] = [
  {
    name: 'Waffles',
    image: '/images/hero-waffle.jpg',
    size: 'large',
  },
  {
    name: 'Pancakes',
    image: '/images/pancake-stack.jpg',
    size: 'medium',
  },
  {
    name: 'Cheesecake',
    image: '/images/cheesecake-slice.jpg',
    size: 'medium',
  },
  {
    name: 'Crepes',
    image: '/images/crepe-fold.jpg',
    size: 'compact',
  },
  {
    name: 'Desserts',
    image: '/images/dessert-texture.jpg',
    size: 'compact',
  },
];

function CategoryCard({ cat, index }: { cat: Category; index: number }) {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  const aspectMap = {
    large: '3/4',
    medium: '4/5',
    compact: '5/6',
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="category-item"
      style={{
        borderRadius: '20px',
        overflow: 'hidden',
        position: 'relative',
        aspectRatio: aspectMap[cat.size],
      }}
    >
      <img
        src={cat.image}
        alt={`${cat.name} — demo imagery`}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
          transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        }}
        className="category-img"
      />
      <div className="category-overlay" />
      <div className="category-label">
        <div
          className="font-manrope"
          style={{
            fontSize: '10px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#B6A396',
            marginBottom: '6px',
          }}
        >
          Category
        </div>
        <div
          className="font-cormorant"
          style={{
            fontSize: 'clamp(24px, 2.5vw, 36px)',
            fontWeight: 500,
            color: '#F4EBDD',
            letterSpacing: '-0.01em',
            lineHeight: 1.1,
          }}
        >
          {cat.name}
        </div>
        <div
          className="category-arrow font-manrope"
          style={{
            fontSize: '11px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#B78358',
            marginTop: '8px',
          }}
        >
          View Details{' '}
          <span style={{ fontSize: '14px' }}>→</span>
          <span className="needs-confirm" style={{ marginLeft: '8px' }}>
            [NEEDS CONFIRMATION]
          </span>
        </div>
      </div>

      <style>{`
        .category-item:hover .category-img {
          transform: scale(1.04);
        }
      `}</style>
    </motion.div>
  );
}

export default function MenuSection() {
  const { ref: titleRef, inView: titleInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      id="menu"
      className="section-py"
      style={{
        backgroundColor: '#241713',
        position: 'relative',
      }}
    >
      <div
        className="section-px"
        style={{ maxWidth: '1440px', margin: '0 auto' }}
      >
        {/* Section header — asymmetric */}
        <div
          ref={titleRef}
          className="section-header-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            alignItems: 'flex-end',
            marginBottom: 'clamp(48px, 5vw, 80px)',
            gap: '24px',
          }}
        >
          <div>
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={titleInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '20px',
              }}
            >
              <span style={{ width: '28px', height: '1px', backgroundColor: '#B78358', display: 'inline-block' }} />
              <span className="font-manrope text-label" style={{ color: '#B6A396' }}>
                The Offering
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-cormorant display-section"
              style={{ color: '#F4EBDD', margin: 0 }}
            >
              Explore<br />
              <em style={{ fontStyle: 'italic', color: '#B78358' }}>the Menu</em>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            style={{
              paddingBottom: '8px',
            }}
          >
            <p
              className="font-manrope text-body"
              style={{ color: '#B6A396', margin: '0 0 16px 0', maxWidth: '380px', marginLeft: 'auto' }}
            >
              Five dessert categories crafted for moments worth remembering.
              Individual items and full menu details are available in restaurant.
            </p>
            <div style={{ textAlign: 'right' }}>
              <span className="needs-confirm">
                Full menu: [NEEDS CONFIRMATION]
              </span>
            </div>
          </motion.div>
        </div>

        {/* Editorial asymmetric grid — desktop */}
        <div className="menu-editorial-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gridTemplateRows: 'auto auto', gap: '16px' }}>
          <div style={{ gridColumn: '1 / 6', gridRow: '1 / 3' }}>
            <CategoryCard cat={categories[0]} index={0} />
          </div>
          <div style={{ gridColumn: '6 / 10', gridRow: '1' }}>
            <CategoryCard cat={categories[1]} index={1} />
          </div>
          <div style={{ gridColumn: '10 / 13', gridRow: '1' }}>
            <CategoryCard cat={categories[2]} index={2} />
          </div>
          <div style={{ gridColumn: '6 / 9', gridRow: '2' }}>
            <CategoryCard cat={categories[3]} index={3} />
          </div>
          <div style={{ gridColumn: '9 / 13', gridRow: '2' }}>
            <CategoryCard cat={categories[4]} index={4} />
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .menu-editorial-grid {
              display: flex !important;
              flex-direction: column !important;
            }
            .menu-editorial-grid > div {
              grid-column: unset !important;
              grid-row: unset !important;
            }
          }
          @media (max-width: 767px) {
            #menu .section-header-grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{
            marginTop: 'clamp(32px, 3vw, 48px)',
            paddingTop: '24px',
            borderTop: '1px solid rgba(183, 163, 150, 0.12)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <p
            className="font-manrope"
            style={{ color: '#725044', fontSize: '12px', letterSpacing: '0.06em', margin: 0 }}
          >
            Menu items, individual dish names, ingredients, and pricing require confirmation from SNOONU directly.
          </p>
          <span className="needs-confirm">Pricing: [NEEDS CONFIRMATION]</span>
        </motion.div>
      </div>
    </section>
  );
}

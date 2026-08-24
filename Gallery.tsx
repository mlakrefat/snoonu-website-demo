import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const galleryImages = [
  {
    src: '/images/gallery-portrait.jpg',
    alt: 'Premium dessert plating — demo imagery',
    caption: 'Artisan Plating',
    gridArea: 'portrait',
  },
  {
    src: '/images/gallery-wide.jpg',
    alt: 'Dessert spread — demo imagery',
    caption: 'The Spread',
    gridArea: 'wide',
  },
  {
    src: '/images/cheesecake-slice.jpg',
    alt: 'Cheesecake close-up — demo imagery',
    caption: 'Texture & Detail',
    gridArea: 'macro',
  },
  {
    src: '/images/crepe-fold.jpg',
    alt: 'Crepe detail — demo imagery',
    caption: 'Layered Precision',
    gridArea: 'extra',
  },
];

function GalleryItem({
  src,
  alt,
  caption,
  delay,
  radius,
  aspectRatio,
}: {
  src: string;
  alt: string;
  caption: string;
  delay: number;
  radius: string;
  aspectRatio: string;
}) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.figure
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{ margin: 0, position: 'relative', overflow: 'hidden', borderRadius: radius }}
      className="img-mask"
    >
      <div style={{ aspectRatio, overflow: 'hidden', borderRadius: radius }}>
        <img
          src={src}
          alt={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        />
      </div>

      {/* Caption overlay */}
      <figcaption
        style={{
          position: 'absolute',
          bottom: '16px',
          left: '16px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span
          style={{
            width: '20px',
            height: '1px',
            backgroundColor: '#B78358',
            display: 'inline-block',
          }}
        />
        <span
          className="font-manrope"
          style={{
            fontSize: '11px',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: '#F4EBDD',
            opacity: 0.85,
          }}
        >
          {caption}
        </span>
      </figcaption>
    </motion.figure>
  );
}

export default function Gallery() {
  const { ref: titleRef, inView: titleInView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      id="gallery"
      className="section-py"
      style={{ backgroundColor: '#120D0B' }}
    >
      <div
        className="section-px"
        style={{ maxWidth: '1440px', margin: '0 auto' }}
      >
        {/* Header */}
        <div
          ref={titleRef}
          style={{
            marginBottom: 'clamp(40px, 5vw, 72px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={titleInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '16px',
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
              Demo Imagery
            </span>
          </motion.div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '24px',
            }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-cormorant display-section"
              style={{ color: '#F4EBDD', margin: 0 }}
            >
              A Closer Look
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-manrope"
              style={{
                color: '#725044',
                fontSize: '12px',
                letterSpacing: '0.06em',
                maxWidth: '360px',
                textAlign: 'right',
                margin: 0,
                lineHeight: 1.7,
              }}
            >
              Photography shown is editorial demo imagery representing the dessert aesthetic.
              Actual SNOONU presentation requires confirmation.
            </motion.p>
          </div>
        </div>

        {/* Desktop editorial grid */}
        <div
          className="gallery-desktop"
          style={{
            display: 'grid',
            gridTemplateColumns: '3fr 4fr 3fr',
            gridTemplateRows: 'auto auto',
            gap: '16px',
          }}
        >
          {/* Portrait — col 1, spans 2 rows */}
          <div style={{ gridColumn: '1', gridRow: '1 / 3' }}>
            <GalleryItem
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              caption={galleryImages[0].caption}
              delay={0.1}
              radius="20px"
              aspectRatio="3/4"
            />
          </div>

          {/* Wide — col 2-3, row 1 */}
          <div style={{ gridColumn: '2 / 4', gridRow: '1' }}>
            <GalleryItem
              src={galleryImages[1].src}
              alt={galleryImages[1].alt}
              caption={galleryImages[1].caption}
              delay={0.2}
              radius="20px"
              aspectRatio="16/9"
            />
          </div>

          {/* Macro — col 2, row 2 */}
          <div style={{ gridColumn: '2', gridRow: '2' }}>
            <GalleryItem
              src={galleryImages[2].src}
              alt={galleryImages[2].alt}
              caption={galleryImages[2].caption}
              delay={0.3}
              radius="20px"
              aspectRatio="4/3"
            />
          </div>

          {/* Extra — col 3, row 2 */}
          <div style={{ gridColumn: '3', gridRow: '2' }}>
            <GalleryItem
              src={galleryImages[3].src}
              alt={galleryImages[3].alt}
              caption={galleryImages[3].caption}
              delay={0.4}
              radius="20px"
              aspectRatio="4/3"
            />
          </div>
        </div>

        {/* Mobile — vertical stack */}
        <style>{`
          @media (max-width: 768px) {
            .gallery-desktop {
              display: flex !important;
              flex-direction: column;
              gap: 16px;
            }
            .gallery-desktop > div {
              grid-column: unset !important;
              grid-row: unset !important;
            }
          }
        `}</style>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          style={{
            marginTop: 'clamp(32px, 4vw, 56px)',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-text-link"
            style={{ color: '#B78358' }}
          >
            View Menu Categories
            <span style={{ fontSize: '16px' }}>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

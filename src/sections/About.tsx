import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrambleText from '@/components/ScrambleText';

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  { src: '/images/img-1.jpg', speed: 0.8 },
  { src: '/images/img-3.jpg', speed: -0.6 },
  { src: '/images/img-5.jpg', speed: 1.2 },
  { src: '/images/img-6.jpg', speed: -1.0 },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    if (!section || !text) return;

    // Text entrance animation
    gsap.fromTo(
      text,
      { opacity: 0, x: -40 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    );

    // Parallax images
    const images = gridRef.current?.querySelectorAll('.about-img');
    images?.forEach((img) => {
      const speed = parseFloat((img as HTMLElement).dataset.speed || '0');
      gsap.to(img, {
        yPercent: speed * 20,
        ease: 'none',
        scrollTrigger: {
          trigger: img,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === section) {
          t.kill();
        }
      });
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      style={{
        background: '#0B0E14',
        padding: 'clamp(80px, 12vh, 160px) clamp(24px, 5vw, 80px)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '80px',
          alignItems: 'center',
        }}
      >
        <div ref={textRef}>
          <ScrambleText
            text="About"
            as="h2"
            className="section-title"
          />
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '16px',
              color: '#94A3B8',
              lineHeight: 1.7,
              marginTop: '28px',
            }}
          >
            Results-driven Accounting Manager with 17+ years of progressive experience across financial accounting, retail, and multi-sector consulting. IFRS-certified with hands-on expertise in financial reporting, FP&amp;A, budgeting, and cost control.
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '16px',
              color: '#94A3B8',
              lineHeight: 1.7,
              marginTop: '16px',
            }}
          >
            Distinguished by advanced data analytics capabilities including Power BI dashboards, Python, and SQL &mdash; enabling data-driven decisions that improve profitability. Proven track record managing complex financial operations in fast-paced commercial environments.
          </p>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '16px',
              color: '#94A3B8',
              lineHeight: 1.7,
              marginTop: '16px',
            }}
          >
            Based in Giza, Egypt. Fluent in English, native Arabic speaker, and intermediate German (B1).
          </p>

          <div
            style={{
              display: 'flex',
              gap: '32px',
              marginTop: '40px',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: '36px',
                  color: '#E8A838',
                  lineHeight: 1,
                }}
              >
                17+
              </span>
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '11px',
                  color: '#64748B',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginTop: '8px',
                }}
              >
                Years Experience
              </p>
            </div>
            <div>
              <span
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: '36px',
                  color: '#E8A838',
                  lineHeight: 1,
                }}
              >
                IFRS
              </span>
              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '11px',
                  color: '#64748B',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginTop: '8px',
                }}
              >
                Certified
              </p>
            </div>
          </div>
        </div>

        <div
          ref={gridRef}
          className="about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            maxWidth: '480px',
            marginLeft: 'auto',
          }}
        >
          {IMAGES.map((img, i) => (
            <div
              key={i}
              className="about-img-wrapper"
              style={{ overflow: 'hidden' }}
            >
              <img
                className="about-img"
                data-speed={img.speed}
                src={img.src}
                alt=""
                style={{
                  width: '100%',
                  height: '280px',
                  objectFit: 'cover',
                  filter: 'grayscale(40%)',
                  transition: 'filter 0.5s ease',
                  display: 'block',
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.filter = 'grayscale(0%)';
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.filter = 'grayscale(40%)';
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

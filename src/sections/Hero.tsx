import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ParticleCanvas from './ParticleCanvas';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const titleRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.3 });

    if (nameRef.current) {
      gsap.set(nameRef.current, { opacity: 0, y: 40 });
      tl.to(nameRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
      });
    }

    if (titleRef.current) {
      gsap.set(titleRef.current, { opacity: 0, y: 30 });
      tl.to(
        titleRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
        },
        '-=0.8'
      );
    }

    if (metaRef.current) {
      gsap.set(metaRef.current, { opacity: 0, y: 20 });
      tl.to(
        metaRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.6'
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#0B0E14',
      }}
    >
      <ParticleCanvas />

      {/* Gradient overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 2,
          background:
            'linear-gradient(to bottom, rgba(11, 14, 20, 0.0) 0%, rgba(11, 14, 20, 0.7) 70%, #0B0E14 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Hero content */}
      <div
        style={{
          position: 'relative',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          height: '100%',
          padding: '0 clamp(24px, 5vw, 80px)',
          paddingBottom: '12vh',
          pointerEvents: 'none',
        }}
      >
        <h1
          ref={nameRef}
          style={{
            fontFamily: "'DM Serif Display', serif",
            fontSize: 'clamp(48px, 10vw, 96px)',
            fontWeight: 400,
            color: '#F8FAFC',
            letterSpacing: '-0.03em',
            lineHeight: 0.95,
            margin: 0,
          }}
        >
          MOSTAFA
          <br />
          MANSOUR
        </h1>

        <p
          ref={titleRef}
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 'clamp(13px, 1.8vw, 16px)',
            fontWeight: 400,
            color: '#E8A838',
            letterSpacing: '0.08em',
            marginTop: '20px',
            textTransform: 'uppercase',
          }}
        >
          Accounting Manager &mdash; IFRS Certified &mdash; Data Analyst
        </p>

        <div
          ref={metaRef}
          style={{
            display: 'flex',
            gap: '32px',
            marginTop: '28px',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              color: '#64748B',
            }}
          >
            Giza, Egypt
          </span>
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              color: '#64748B',
            }}
          >
            +201025132059
          </span>
          <a
            href="mailto:mostafamansour2024@gmail.com"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              color: '#64748B',
              textDecoration: 'none',
              transition: 'color 0.3s ease',
              pointerEvents: 'auto',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.color = '#E8A838';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.color = '#64748B';
            }}
          >
            mostafamansour2024@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}

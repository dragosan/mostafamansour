import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrambleText from '@/components/ScrambleText';

gsap.registerPlugin(ScrollTrigger);

const ACHIEVEMENTS = [
  {
    value: 17,
    suffix: '+',
    label: 'Years of Experience',
    desc: 'Progressive financial leadership across multiple sectors and industries.',
  },
  {
    value: 12000,
    suffix: '+',
    label: 'Financial Reports',
    desc: 'Monthly, quarterly, and annual statements delivered with IFRS compliance.',
  },
  {
    value: 500,
    suffix: '+',
    label: 'Power BI Dashboards',
    desc: 'Automated KPI dashboards integrating variance analysis and management reporting.',
  },
  {
    value: 3,
    suffix: '',
    label: 'ERP Systems',
    desc: 'Expert in Odoo, Daftra, and Zoho for seamless financial operations.',
  },
];

export default function Achievements() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const counters = section.querySelectorAll('.counter');

    counters.forEach((counter) => {
      const target = parseInt((counter as HTMLElement).dataset.target || '0', 10);

      gsap.to(counter, {
        innerText: target,
        duration: 2.5,
        ease: 'power2.out',
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: counter,
          start: 'top 85%',
          toggleActions: 'play none none none',
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (Array.from(counters).includes(t.vars.trigger as Element)) {
          t.kill();
        }
      });
    };
  }, []);

  return (
    <section
      id="achievements"
      ref={sectionRef}
      style={{
        background: '#0B0E14',
        padding: 'clamp(80px, 12vh, 160px) clamp(24px, 5vw, 80px)',
        borderTop: '1px solid rgba(148, 163, 184, 0.12)',
        borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <ScrambleText
            text="Key Achievements"
            as="h2"
            className="section-title"
          />
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '15px',
              color: '#64748B',
              lineHeight: 1.6,
              marginTop: '16px',
              maxWidth: '500px',
              margin: '16px auto 0',
            }}
          >
            A track record of delivering measurable impact through financial precision and data-driven innovation.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '32px',
          }}
        >
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.label}
              style={{
                textAlign: 'center',
                padding: '40px 24px',
                background: '#111827',
                border: '1px solid rgba(148, 163, 184, 0.12)',
                transition: 'border-color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(232, 168, 56, 0.3)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148, 163, 184, 0.12)';
              }}
            >
              <div
                className="counter"
                data-target={item.value}
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 'clamp(36px, 5vw, 64px)',
                  fontWeight: 400,
                  color: '#E8A838',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                }}
              >
                0
              </div>
              <span
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: '18px',
                  color: '#F8FAFC',
                  display: 'block',
                  marginTop: '16px',
                }}
              >
                {item.label}
              </span>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  color: '#64748B',
                  lineHeight: 1.5,
                  marginTop: '8px',
                }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

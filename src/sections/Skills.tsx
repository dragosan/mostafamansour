import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrambleText from '@/components/ScrambleText';

gsap.registerPlugin(ScrollTrigger);

const SKILLS = [
  { name: 'Financial Reporting', value: 95 },
  { name: 'IFRS / GAAP Compliance', value: 95 },
  { name: 'Power BI \u0026 Data Visualization', value: 90 },
  { name: 'Python \u0026 SQL', value: 85 },
  { name: 'Budgeting \u0026 Forecasting', value: 90 },
  { name: 'Tax Compliance', value: 88 },
  { name: 'ERP Systems (Odoo, Daftra, Zoho)', value: 85 },
  { name: 'Financial Modeling', value: 82 },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const fills = section.querySelectorAll('.skill-fill');
    const values = section.querySelectorAll('.skill-value');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 70%',
        toggleActions: 'play none none none',
      },
    });

    fills.forEach((fill, i) => {
      const targetWidth = parseInt((fill as HTMLElement).dataset.width || '0', 10);

      tl.fromTo(
        fill,
        { width: '0%' },
        {
          width: `${targetWidth}%`,
          duration: 1.5,
          ease: 'power2.out',
        },
        i * 0.08
      );

      tl.fromTo(
        values[i],
        { innerText: '0%' },
        {
          innerText: `${targetWidth}%`,
          duration: 1.5,
          ease: 'power2.out',
          snap: { innerText: 1 },
        },
        i * 0.08
      );
    });

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      id="skills"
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
          alignItems: 'start',
        }}
      >
        {/* Left column - Skills */}
        <div>
          <ScrambleText
            text="Core Skills"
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
              marginBottom: '48px',
            }}
          >
            Proficiency across financial management, compliance, and modern analytics tools.
          </p>

          {SKILLS.map((skill) => (
            <div
              key={skill.name}
              style={{ marginBottom: '28px' }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '10px',
                }}
              >
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    fontWeight: 500,
                    color: '#F8FAFC',
                    letterSpacing: '0.02em',
                  }}
                >
                  {skill.name}
                </span>
                <span
                  className="skill-value"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '13px',
                    color: '#94A3B8',
                  }}
                >
                  0%
                </span>
              </div>

              <div
                style={{
                  height: '3px',
                  background: 'rgba(148, 163, 184, 0.15)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  className="skill-fill"
                  data-width={skill.value}
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #E8A838 0%, #F8FAFC 100%)',
                    width: '0%',
                    position: 'relative',
                  }}
                >
                  <div
                    style={{
                      content: "''",
                      position: 'absolute',
                      right: 0,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      width: '8px',
                      height: '8px',
                      background: '#F8FAFC',
                      borderRadius: '50%',
                      boxShadow: '0 0 12px rgba(232, 168, 56, 0.5)',
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right column - Certifications & Tech */}
        <div>
          <ScrambleText
            text="Certifications"
            as="h2"
            className="section-title"
          />

          <div style={{ marginTop: '48px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {[
              {
                title: 'IFRS Certification',
                org: 'International Financial Reporting Standards',
                desc: 'Comprehensive certification in international accounting standards and financial reporting frameworks.',
              },
              {
                title: 'Google Data Analytics Certificate',
                org: 'Google / Coursera',
                desc: 'Professional certification covering data analysis, visualization, SQL, and R programming.',
              },
              {
                title: 'Bachelor of Commerce',
                org: 'Cairo University, Faculty of Commerce',
                desc: 'Foundation in accounting, finance, economics, and business administration.',
              },
            ].map((cert) => (
              <div
                key={cert.title}
                style={{
                  background: '#111827',
                  border: '1px solid rgba(148, 163, 184, 0.12)',
                  padding: '28px',
                  transition: 'border-color 0.3s ease',
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(232, 168, 56, 0.3)';
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(148, 163, 184, 0.12)';
                }}
              >
                <h3
                  style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: '20px',
                    color: '#F8FAFC',
                    margin: 0,
                  }}
                >
                  {cert.title}
                </h3>
                <p
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '12px',
                    color: '#E8A838',
                    letterSpacing: '0.03em',
                    marginTop: '6px',
                  }}
                >
                  {cert.org}
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    color: '#94A3B8',
                    lineHeight: 1.6,
                    marginTop: '10px',
                  }}
                >
                  {cert.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '48px' }}>
            <h3
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '12px',
                color: '#64748B',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '20px',
              }}
            >
              Technology Stack
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {[
                'Power BI',
                'Tableau',
                'Python',
                'SQL',
                'R',
                'Excel',
                'DAX',
                'Power Query',
                'Odoo',
                'Daftra',
                'Zoho',
                'HTML/CSS/JS',
                'GitHub',
                'Kaggle',
              ].map((tech) => (
                <span
                  key={tech}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '11px',
                    color: '#94A3B8',
                    background: 'rgba(148, 163, 184, 0.08)',
                    padding: '6px 12px',
                    letterSpacing: '0.03em',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

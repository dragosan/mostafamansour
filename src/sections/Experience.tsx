import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrambleText from '@/components/ScrambleText';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    date: '2015 \u2014 2025',
    type: 'Full-time',
    role: 'Accounting Manager',
    company: 'ZalatGroup \u2014 Retail \u0026 Supply Chain',
    description:
      'Prepared and analyzed monthly, quarterly, and annual financial statements in compliance with IFRS/GAAP. Oversaw all accounting functions: AP, AR, payroll, general ledger, and taxation. Developed automated Power BI and Excel dashboards for real-time KPI monitoring and variance analysis.',
    tags: ['IFRS', 'Power BI', 'ERP', 'Tax Compliance', 'KPI Dashboards'],
  },
  {
    date: '2011 \u2014 2015 (FT) | 2016 \u2014 2023 (PT)',
    type: 'Consulting',
    role: 'Chartered Accountant',
    company: 'Elite Financial \u0026 Tax Consulting',
    description:
      'Managed accounting operations for diverse corporate clients across manufacturing, construction, real estate, retail, and import/export. Prepared financial statements ensuring compliance with Egyptian Accounting Standards and IFRS. Delivered tax advisory, VAT compliance, and regulatory reporting.',
    tags: ['IFRS', 'VAT', 'Tax Advisory', 'Financial Modeling'],
  },
  {
    date: '2011 \u2014 2013',
    type: 'Full-time',
    role: 'Senior Accountant',
    company: 'Norlina \u2014 Real Estate Development',
    description:
      'Managed daily accounting operations: bookkeeping, financial reporting, and account reconciliation.',
    tags: ['Bookkeeping', 'Financial Reporting', 'Reconciliation'],
  },
  {
    date: '2010 \u2014 2011',
    type: 'Full-time',
    role: 'Treasury \u0026 Payroll Accountant',
    company: 'ElShawarby \u2014 Food \u0026 Beverage',
    description:
      'Handled monthly payroll processing and daily treasury/cash receipts management.',
    tags: ['Payroll', 'Treasury', 'Cash Management'],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Timeline line drawing
    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );
    }

    // Timeline item entrances
    const items = section.querySelectorAll('.timeline-item');
    items.forEach((item, i) => {
      const isOdd = i % 2 === 0;
      gsap.fromTo(
        item,
        { opacity: 0, x: isOdd ? -60 : 60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          delay: i * 0.15,
          scrollTrigger: {
            trigger: item,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger === section || Array.from(items).includes(t.vars.trigger as Element)) {
          t.kill();
        }
      });
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      style={{
        background: '#0B0E14',
        padding: 'clamp(80px, 12vh, 160px) clamp(24px, 5vw, 80px)',
      }}
    >
      <div
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          position: 'relative',
          padding: '0 20px',
        }}
      >
        <div
          className="timeline-header"
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <ScrambleText
            text="Experience"
            as="h2"
            className="section-title"
          />
        </div>

        {/* Center line */}
        <div
          ref={lineRef}
          className="timeline-line"
          style={{
            position: 'absolute',
            left: '50%',
            top: '120px',
            transform: 'translateX(-50%)',
            width: '1px',
            height: 'calc(100% - 120px)',
            background:
              'linear-gradient(to bottom, transparent 0%, #E8A838 20%, #E8A838 80%, transparent 100%)',
          }}
        />

        {/* Timeline items */}
        {EXPERIENCE.map((exp, i) => {
          const isOdd = i % 2 === 0;
          return (
            <div
              key={i}
              className="timeline-item"
              style={{
                position: 'relative',
                width: 'calc(50% - 40px)',
                marginBottom: '60px',
                marginLeft: isOdd ? 'auto' : undefined,
                marginRight: isOdd ? undefined : 'auto',
                textAlign: isOdd ? 'left' : 'right',
              }}
            >
              {/* Dot */}
              <div
                className="timeline-dot"
                style={{
                  position: 'absolute',
                  left: isOdd ? 'auto' : 'calc(100% + 36px)',
                  right: isOdd ? 'calc(100% + 36px)' : 'auto',
                  top: '24px',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: '#E8A838',
                  border: '2px solid #0B0E14',
                  zIndex: 2,
                }}
              />

              <div
                className="timeline-content"
                style={{
                  background: '#111827',
                  border: '1px solid rgba(148, 163, 184, 0.12)',
                  padding: '32px',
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
                  className="timeline-meta"
                  style={{
                    display: 'flex',
                    justifyContent: isOdd ? 'flex-start' : 'flex-end',
                    gap: '16px',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '12px',
                      color: '#E8A838',
                      letterSpacing: '0.05em',
                    }}
                  >
                    {exp.date}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      color: '#64748B',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {exp.type}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: '24px',
                    color: '#F8FAFC',
                    margin: '8px 0 4px',
                  }}
                >
                  {exp.role}
                </h3>

                <h4
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    fontWeight: 500,
                    color: '#94A3B8',
                  }}
                >
                  {exp.company}
                </h4>

                <p
                  style={{
                    fontSize: '14px',
                    color: '#94A3B8',
                    lineHeight: 1.6,
                    margin: '12px 0',
                  }}
                >
                  {exp.description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    flexWrap: 'wrap',
                    justifyContent: isOdd ? 'flex-start' : 'flex-end',
                  }}
                >
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '11px',
                        color: '#64748B',
                        background: 'rgba(148, 163, 184, 0.08)',
                        padding: '4px 10px',
                        letterSpacing: '0.03em',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

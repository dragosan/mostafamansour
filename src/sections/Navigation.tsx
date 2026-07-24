import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export default function Navigation() {
  const navRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Nav background transition
    ScrollTrigger.create({
      trigger: document.body,
      start: '100vh top',
      onEnter: () => {
        gsap.to(nav, {
          background: 'rgba(11, 14, 20, 0.9)',
          backdropFilter: 'blur(12px)',
          duration: 0.3,
          ease: 'power2.out',
        });
      },
      onLeaveBack: () => {
        gsap.to(nav, {
          background: 'transparent',
          backdropFilter: 'blur(0px)',
          duration: 0.3,
          ease: 'power2.out',
        });
      },
    });

    // Track active section
    const sections = NAV_LINKS.map((link) => link.href.slice(1));
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => setActiveSection(id),
        onEnterBack: () => setActiveSection(id),
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => {
        const trigger = t.vars.trigger;
        const triggerId = trigger && typeof trigger === 'object' && 'id' in trigger ? (trigger as Element).id : '';
        if (trigger === document.body || sections.includes(triggerId)) {
          t.kill();
        }
      });
    };
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '64px',
        zIndex: 100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 clamp(24px, 5vw, 80px)',
        background: 'transparent',
        transition: 'background 0.3s ease, backdrop-filter 0.3s ease',
      }}
    >
      <span
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '14px',
          fontWeight: 400,
          color: '#E8A838',
          letterSpacing: '0.1em',
        }}
      >
        M.M.
      </span>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '32px',
        }}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(link.href);
            }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              fontWeight: 500,
              color: activeSection === link.href.slice(1) ? '#E8A838' : '#94A3B8',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              if (activeSection !== link.href.slice(1)) {
                (e.target as HTMLElement).style.color = '#F8FAFC';
              }
            }}
            onMouseLeave={(e) => {
              if (activeSection !== link.href.slice(1)) {
                (e.target as HTMLElement).style.color = '#94A3B8';
              }
            }}
          >
            {link.label}
          </a>
        ))}

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('#contact');
          }}
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '12px',
            fontWeight: 500,
            color: '#E8A838',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            textDecoration: 'none',
            border: '1px solid rgba(232, 168, 56, 0.4)',
            padding: '8px 20px',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            const el = e.target as HTMLElement;
            el.style.background = '#E8A838';
            el.style.color = '#0B0E14';
          }}
          onMouseLeave={(e) => {
            const el = e.target as HTMLElement;
            el.style.background = 'transparent';
            el.style.color = '#E8A838';
          }}
        >
          Resume
        </a>
      </div>
    </nav>
  );
}

import ScrambleText from '@/components/ScrambleText';

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        background: '#0B0E14',
        padding: 'clamp(80px, 12vh, 160px) clamp(24px, 5vw, 80px)',
      }}
    >
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          textAlign: 'center',
        }}
      >
        <ScrambleText
          text="Let's Connect"
          as="h2"
          className="section-title"
        />

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '16px',
            color: '#94A3B8',
            lineHeight: 1.7,
            marginTop: '20px',
          }}
        >
          I'm always open to discussing new opportunities, financial consulting projects, or data analytics collaborations. Reach out and let's start a conversation.
        </p>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            marginTop: '60px',
            alignItems: 'center',
          }}
        >
          <a
            href="mailto:mostafamansour2024@gmail.com"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '18px',
              color: '#E8A838',
              textDecoration: 'none',
              letterSpacing: '0.03em',
              padding: '16px 48px',
              border: '1px solid rgba(232, 168, 56, 0.4)',
              transition: 'all 0.3s ease',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.style.background = '#E8A838';
              el.style.color = '#0B0E14';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget;
              el.style.background = 'transparent';
              el.style.color = '#E8A838';
            }}
          >
            mostafamansour2024@gmail.com
          </a>

          <a
            href="tel:+201025132059"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: '15px',
              color: '#94A3B8',
              textDecoration: 'none',
              letterSpacing: '0.03em',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#E8A838';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#94A3B8';
            }}
          >
            +20 102 513 2059
          </a>

          <a
            href="https://www.datascienceportfol.io/dragosan"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '14px',
              fontWeight: 500,
              color: '#64748B',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              transition: 'color 0.3s ease',
              marginTop: '8px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#F8FAFC';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#64748B';
            }}
          >
            View Data Science Portfolio →
          </a>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '32px',
            marginTop: '48px',
          }}
        >
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              fontWeight: 500,
              color: '#94A3B8',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#F8FAFC';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#94A3B8';
            }}
          >
            LinkedIn
          </a>
          <span style={{ color: '#64748B' }}>|</span>
          <a
            href="https://www.datascienceportfol.io/dragosan"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              fontWeight: 500,
              color: '#94A3B8',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#F8FAFC';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#94A3B8';
            }}
          >
            Portfolio
          </a>
          <span style={{ color: '#64748B' }}>|</span>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '13px',
              fontWeight: 500,
              color: '#94A3B8',
              textDecoration: 'none',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#F8FAFC';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#94A3B8';
            }}
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: -100, y: -100 });
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e: MouseEvent) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    };

    const onMouseEnterInteractive = () => {
      isHoveringRef.current = true;
      cursor.style.width = '48px';
      cursor.style.height = '48px';
      cursor.style.background = 'transparent';
      cursor.style.border = '1.5px solid #E8A838';
    };

    const onMouseLeaveInteractive = () => {
      isHoveringRef.current = false;
      cursor.style.width = '6px';
      cursor.style.height = '6px';
      cursor.style.background = '#E8A838';
      cursor.style.border = 'none';
    };

    window.addEventListener('mousemove', onMouseMove);

    const interactives = document.querySelectorAll('a, button, [data-cursor-hover]');
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', onMouseEnterInteractive);
      el.addEventListener('mouseleave', onMouseLeaveInteractive);
    });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', onMouseEnterInteractive);
        el.removeEventListener('mouseleave', onMouseLeaveInteractive);
      });
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        background: '#E8A838',
        pointerEvents: 'none',
        zIndex: 9999,
        mixBlendMode: 'difference',
        transition: 'width 0.3s ease, height 0.3s ease, background 0.3s ease, border 0.3s ease',
        willChange: 'transform',
      }}
    />
  );
}

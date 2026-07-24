import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

class ScrambleTextClass {
  el: HTMLElement;
  finalText: string;
  chars: string;
  frame: number;
  totalFrames: number;
  queue: { from: string; to: string; start: number; end: number }[];
  rafId: number | null;

  constructor(el: HTMLElement, options: { duration?: number } = {}) {
    this.el = el;
    this.finalText = el.textContent || '';
    this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    this.frame = 0;
    this.totalFrames = options.duration || 40;
    this.queue = [];
    this.rafId = null;

    for (let i = 0; i < this.finalText.length; i++) {
      if (this.finalText[i] === ' ') {
        this.queue.push({ from: ' ', to: ' ', start: 0, end: 0 });
      } else {
        const start = i * 2;
        const end = start + 20;
        this.queue.push({
          from: this.randomChar(),
          to: this.finalText[i],
          start,
          end,
        });
      }
    }
  }

  randomChar() {
    return this.chars[Math.floor(Math.random() * this.chars.length)];
  }

  update() {
    let output = '';
    let complete = 0;

    for (let i = 0; i < this.queue.length; i++) {
      const { from, to, start, end } = this.queue[i];
      if (this.frame >= end) {
        output += to;
        complete++;
      } else if (this.frame >= start) {
        output += this.randomChar();
      } else {
        output += from;
      }
    }

    this.el.textContent = output;

    if (complete === this.queue.length) {
      return true;
    }
    return false;
  }

  start() {
    this.el.textContent = '';
    this.frame = 0;

    const animate = () => {
      this.frame++;
      if (!this.update()) {
        this.rafId = requestAnimationFrame(animate);
      }
    };

    animate();
  }

  destroy() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
    }
  }
}

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'div';
}

export default function ScrambleText({ text, className = '', as: Tag = 'h2' }: ScrambleTextProps) {
  const ref = useRef<HTMLElement>(null);
  const scrambleRef = useRef<ScrambleTextClass | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    gsap.set(el, { opacity: 0 });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(el, {
          opacity: 1,
          duration: 0.1,
          onComplete: () => {
            scrambleRef.current = new ScrambleTextClass(el);
            scrambleRef.current.start();
          },
        });
      },
      once: true,
    });

    return () => {
      trigger.kill();
      if (scrambleRef.current) {
        scrambleRef.current.destroy();
      }
    };
  }, [text]);

  return (
    <Tag
      ref={ref as any}
      className={className}
      data-scramble
    >
      {text}
    </Tag>
  );
}

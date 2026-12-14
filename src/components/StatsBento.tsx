'use client';

import { useEffect, useRef, useState } from 'react';

interface StatProps {
  target: number;
  suffix?: string;
  label: string;
  icon: string;
  delayClass: string;
}

function StatBox({ target, suffix = '', label, icon, delayClass }: StatProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const trigger = () => {
      if (animated.current) return;
      animated.current = true;
      if (target === 0) {
        setCount(0);
        return;
      }
      const duration = 2000;
      const increment = target / (duration / 16);
      let current = 0;

      const step = () => {
        current += increment;
        if (current < target) {
          setCount(Math.ceil(current));
          requestAnimationFrame(step);
        } else {
          setCount(target);
        }
      };
      step();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          trigger();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className={`bento-item stat-box reveal-scale ${delayClass} glass-card`}>
      <div className="stat-icon">
        <i className={icon} />
      </div>
      <div className="stat-content">
        <div className="stat-number">
          <span className="count">{count}</span>
          {suffix && <span className="plus">{suffix}</span>}
        </div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

export default function StatsBento() {
  return (
    <>
      <StatBox
        target={30}
        suffix="+"
        label="Years of Experience"
        icon="fas fa-history"
        delayClass="delay-1"
      />
      <StatBox
        target={250}
        suffix="+"
        label="Satisfied Clients"
        icon="fas fa-smile-beam"
        delayClass="delay-2"
      />
      <StatBox
        target={250}
        suffix="+"
        label="Projects Completed"
        icon="fas fa-hard-hat"
        delayClass="delay-3"
      />
      <StatBox
        target={0}
        label="Safety Incidents"
        icon="fas fa-shield-alt"
        delayClass="delay-4"
      />
    </>
  );
}


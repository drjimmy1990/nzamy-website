"use client";

import { useEffect, useRef, useState } from 'react';
import { Briefcase, Heart, FileText, Calendar } from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import { useTranslations } from 'next-intl';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  className?: string;
}

function AnimatedCounter({ end, duration = 2000, className }: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const animationFrameId = useRef<number>();

  useEffect(() => {
    if (inView) {
      let start = 0;
      const startTime = Date.now();

      const animate = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        const currentCount = Math.floor(progress * end);
        
        setCount(currentCount);

        if (progress < 1) {
          animationFrameId.current = requestAnimationFrame(animate);
        }
      };
      
      animationFrameId.current = requestAnimationFrame(animate);
    }
    
    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [inView, end, duration]);

  return <span ref={ref} className={className}>{count.toLocaleString()}+</span>;
}

export function StatsSection() {
  const t = useTranslations('StatsSection');
  
  const stats = [
    { icon: Briefcase, value: 350, label: t('completedCases') },
    { icon: Heart, value: 280, label: t('satisfiedClients') },
    { icon: FileText, value: 800, label: t('contractsDrafted') },
    { icon: Calendar, value: 12, label: t('yearsOfExperience') },
  ];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center justify-center text-center p-6 rounded-lg">
              <stat.icon className="h-10 w-10 text-accent mb-4" />
              <AnimatedCounter end={stat.value} className="text-4xl md:text-5xl font-bold font-headline text-primary" />
              <p className="mt-2 text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

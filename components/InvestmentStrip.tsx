'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';

// Icon components as SVG
const ChartIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 3v18h18" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="m19 9-5 5-4-4-3 3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DollarIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const ClockIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/>
    <path d="M12 6v6l4 2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const CheckIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 4 12 14.01l-3-3" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const StarIcon = () => (
  <svg className="w-full h-full" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

interface Highlight {
  id: number;
  text: string;
}

const getHighlightIcon = (text: string) => {
  const lower = text.toLowerCase();
  if (lower.includes('roi')) return <ChartIcon />;
  if (lower.includes('portfolio')) return <DollarIcon />;
  if (lower.includes('experience')) return <ClockIcon />;
  if (lower.includes('completion')) return <CheckIcon />;
  return <StarIcon />;
};

function EnhancedStatCard({ highlight, index }: { highlight: Highlight; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const countRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  const statMatch = highlight.text.match(/^([$]?\d+[+%M]?)\s+(.*)/);
  const displayValue = statMatch ? statMatch[1] : highlight.text;
  const label = statMatch ? statMatch[2] : highlight.text;
  const isPercentage = displayValue.includes('%');

  let numericValue = 0;
  if (displayValue) {
    const numberPart = displayValue.replace(/[^0-9.]/g, '');
    if (numberPart) numericValue = parseFloat(numberPart);
  }

  // Count-up animation
  useEffect(() => {
    if (isInView && countRef.current && numericValue > 0) {
      const controls = animate(0, numericValue, {
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1],
        onUpdate(value) {
          if (countRef.current) {
            const formatted = Math.round(value).toLocaleString();
            const currentDisplay = displayValue.replace(/[0-9.]+/g, formatted);
            countRef.current.textContent = currentDisplay;
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, numericValue, displayValue]);

  // Progress bar animation for percentages
  useEffect(() => {
    if (isPercentage && isInView && progressRef.current && numericValue >= 0) {
      const controls = animate(0, numericValue, {
        duration: 2.5,
        ease: [0.16, 1, 0.3, 1],
        onUpdate(value) {
          if (progressRef.current) {
            progressRef.current.style.width = `${value}%`;
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, numericValue, isPercentage]);

  // Creative geometric shapes for each card
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group relative h-full"
    >

      <div className="relative bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 h-full flex flex-col">
        {/* Icon container with a clean, modern design */}
        <div className="mb-8 flex items-center justify-center w-12 h-12 rounded-full bg-slate-100 flex-shrink-0">
          <div className="w-7 h-7 text-[#cea24a]">
            {getHighlightIcon(highlight.text)}
          </div>
        </div>


        {/* Value */}
        <div className="mb-6 flex-grow">
          <div className="relative">

            
            <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 min-w-0">
              <span ref={countRef}>
                {statMatch ? displayValue.replace(/[0-9.]+/g, '0') : displayValue}
              </span>
            </div>
          </div>
          
          {/* Creative progress indicator for percentages */}
          {isPercentage && (
            <div className="mt-6 relative">
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  ref={progressRef}
                  className="h-full bg-[#cea24a] rounded-full relative"
                  style={{ width: '0%' }}
                >

                </div>
              </div>
            </div>
          )}
        </div>

        {/* Label with creative underline */}
        <div className="relative">
          <p className="text-sm font-semibold text-slate-600 uppercase tracking-wider block break-words min-w-0">
            {label}

          </p>
        </div>


      </div>
    </motion.div>
  );
}

export default function InvestmentStrip({ highlights }: { highlights: Highlight[] }) {
  if (!highlights || highlights.length === 0) {
    return null;
  }

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-slate-50 via-white to-slate-50 overflow-hidden">
      {/* Subtle radial gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-white" />


      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6 relative"
          >
            <span className="px-4 py-1.5 bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wider rounded-full">
              Performance Metrics
            </span>

          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6 relative inline-block">
            <span className="relative">
              <span className="text-slate-900">Our Performance</span>
              <br />
              <span className="bg-gradient-to-r from-[#cea24a] via-amber-500 to-[#cea24a] bg-clip-text text-transparent">
                At A Glance
              </span>

            </span>
          </h2>
          
          <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
            Proven results that speak for themselves through data-driven excellence
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {highlights.map((highlight, index) => (
            <EnhancedStatCard key={highlight.id} highlight={highlight} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
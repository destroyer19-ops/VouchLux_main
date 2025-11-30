'use client';

import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { FiHome, FiCheckSquare, FiUsers, FiAward } from 'react-icons/fi'; // Import more icons

// --- Feature Data ---
const featuresData = [
  {
    title: "Functional Architecture",
    description: "We design and build spaces that blend exquisite aesthetics with unparalleled practicality, ensuring every square foot serves a purpose.",
    icon: <FiHome size={64} className="text-[#cea24a]" />,
    link: "/about",
  },
  {
    title: "Verified Investments",
    description: "Every Vouchlux property undergoes rigorous due diligence and compliance checks, providing you with a secure and transparent investment opportunity.",
    icon: <FiCheckSquare size={64} className="text-[#cea24a]" />,
    link: "/investment-portal",
  },
  {
    title: "Personalized Experience",
    description: "From initial consultation to after-sales support, our dedicated team ensures a bespoke journey tailored to your unique needs and preferences.",
    icon: <FiUsers size={64} className="text-[#cea24a]" />,
    link: "/about",
  },
  {
    title: "Sustainable Luxury",
    description: "Committed to eco-friendly practices and premium materials, we deliver luxury that is responsible, enduring, and built to last generations.",
    icon: <FiAward size={64} className="text-[#cea24a]" />,
    link: "/about",
  },
];

export default function WhyChooseVouchlux() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"], // Tracks scroll progress throughout the entire section
  });

  // Calculate opacity and Y position for each feature based on scroll progress
  const featureAnimations = featuresData.map((_, index) => {
    const start = index / featuresData.length;
    const end = (index + 1) / featuresData.length;
    
    // Animate opacity and position when a feature is "active"
    const opacity = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [0, 1, 1, 0]);
    const y = useTransform(scrollYProgress, [start, start + 0.1, end - 0.1, end], [50, 0, 0, -50]);
    
    return { opacity, y };
  });

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-[#22266d] text-white">
      <h2 className="text-4xl md:text-5xl font-bold text-center pt-20 mb-16">
        Why Vouchlux Stands Apart
      </h2>
      <div className="sticky top-0 h-screen flex items-center justify-center p-6 md:p-12">
        <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center justify-center">
          {featuresData.map((feature, index) => (
            <motion.div
              key={index}
              style={{ opacity: featureAnimations[index].opacity, y: featureAnimations[index].y }}
              className="absolute w-full h-full flex flex-col items-center justify-center text-center"
            >
              <div className="mb-8">{feature.icon}</div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">{feature.title}</h3>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl mx-auto mb-8">
                {feature.description}
              </p>
              <Link href={feature.link} className="btn btn-secondary inline-flex items-center group">
                Learn More 
                <motion.span
                  initial={{ x: 0 }}
                  group-hover={{ x: 5 }}
                  transition={{ duration: 0.3 }}
                  className="ml-2"
                >
                  →
                </motion.span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import CoreValues from '@/components/CoreValues';


export default function AboutPage() {
  return (
    <main>
      {/* Hero-like section for About Us */}
      <motion.section
        className="relative h-screen -mt-20 flex items-center justify-center text-center"
      >
        <Image
          src="/bg1.png"
          alt="About Us Hero Background"
          layout="fill"
          objectFit="cover"
          quality={100}
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
        <div className="text-center px-6 relative z-20">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight" style={{ color: '#ffffff' }}>
            Where Quality Meets Promise
          </h1>
          <p className="text-lg md:text-xl mt-4" style={{ color: '#cea24a' }}>Learn more about Vouchlux</p>
        </div>
      </motion.section>

      {/* The Vouchlux Story */}
      <motion.section
        style={{ backgroundColor: '#ffffff', color: '#22266d' }}
        className="py-20 px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: '#22266d' }}>The Vouchlux Story</h2>
          <div className="max-w-3xl mx-auto text-lg leading-relaxed text-center">
            <p className="mb-4">At Vouchlux, we believe in <span style={{fontWeight: "bold"}}>"Luxury. Digitized."</span> We are on a mission to be the most trusted platform for managing and validating luxury assets through the power of blockchain and AI. We tackle the lack of transparency, provenance, authenticity, and liquidity in the global luxury market head-on, fostering a secure and liquid ecosystem for high-value assets.</p>
            <p className="mb-4">Founded with a bold vision to create a brand every real estate investor can trust, Vouchlux was born from years of expertise in real estate development and investment.</p>
            <p className="mb-4">We stepped in to deliver solutions where quality meets luxury and where promises meet performance.</p>
            <p className="mb-4">At Vouchlux, we believe a home is more than walls and roofs — it is a reflection of identity, security, and legacy. Our promise is to create luxury spaces that are timeless, functional, and intelligent, crafted with precision and an unwavering commitment to trust.</p>
            <p className="font-bold" style={{ color: '#cea24a' }}>
                2019: The idea → 2020: Registration → 2024: Award → 2025: Expansion
            </p>
            {/* Placeholder for blueprint paper animation */}
          </div>
        </div>
      </motion.section>

      {/* Vision, Mission, and Core Values */}
      <CoreValues />



      {/* Regulatory & CSR */}
      <motion.section
        style={{ backgroundColor: '#ffffff', color: '#22266d' }}
        className="py-20 px-6"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
      >
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12" style={{ color: '#22266d' }}>Regulatory & Social Commitment</h2>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto mb-8">
            At Vouchlux, we place a premium on compliance with all regulatory and statutory measures governing property ownership and development in Nigeria.
            We are fully regulated and in compliance with Real estate developers association of Nigeria (REDAN), Lagos state Real estate regulations authority(LASERA), SCUML, etc.
          </p>
          <p className="text-lg leading-relaxed max-w-3xl mx-auto">
            Through our “Build the Future” initiative, we've supported select primary schools in Lagos by donating school bags, books, and sandals to pupils.
          </p>
          {/* Placeholders for Logo carousel and CSR Gallery */}
        </div>
    </motion.section>
    </main>
  );
}

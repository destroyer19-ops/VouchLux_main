'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function CsrAwardsPage() {
  return (
    <main>
      {/* Hero Section */}
      <motion.section
        className="relative h-screen -mt-20 flex items-center justify-center text-center"
      >
        <Image
          src="/bg.png"
          alt="CSR Awards Hero Background"
          layout="fill"
          objectFit="cover"
          quality={100}
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
        <div className="px-6 relative z-20">
          <h1 style={{ color: '#ffffff' }} className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            Our Impact & Recognition
          </h1>
          <p style={{ color: '#cea24a' }} className="text-lg md:text-xl">
            Celebrating our Commitment to Society and Excellence
          </p>
        </div>
      </motion.section>

      {/* Main Content Section */}
      <section className="py-20 px-6 bg-ivory text-charcoal">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl font-bold text-midnight-blue">CSR & Awards</h1>
          <p className="text-lg mt-4">This page will showcase impact, recognition, and awards.</p>
        </div>
      </section>
    </main>
  );
}

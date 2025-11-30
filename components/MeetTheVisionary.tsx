'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function MeetTheVisionary() {
  return (
    <motion.section
      className="relative py-20 md:py-32 bg-[#22266d] text-white overflow-hidden" // Increased padding for more space
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
    >
      {/* Background overlay/texture could go here for more depth */}
      <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: "url('/media/texture.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-center gap-12">
        {/* Image - now more prominent */}
        <motion.div
          className="w-full md:w-1/3 flex justify-center -mt-16 md:mt-0" // Adjust image position
          variants={itemVariants}
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-[#cea24a] shadow-2xl">
            <Image
              src="/media/visionary-david-osekhuemen.jpeg"
              alt="David Osekhuemen, Founder & CEO of Vouchlux"
              layout="fill"
              objectFit="cover"
              priority // Preload image
            />
          </div>
        </motion.div>

        {/* Content */}
        <div className="w-full md:w-2/3 text-center md:text-left">
          <motion.h2 className="text-4xl md:text-5xl font-bold mb-4" variants={itemVariants}>
            Meet the Visionary
          </motion.h2>
          <motion.blockquote 
            className="text-2xl md:text-3xl italic pl-6 mb-6 relative border-l-4 border-[#cea24a] text-[#cea24a]"
            variants={itemVariants}
          >
            "Luxury and trust are not opposites — they're our standard."
          </motion.blockquote>
          <motion.p className="text-lg md:text-xl mb-6 font-bold" variants={itemVariants}>
            David Osekhuemen, Founder & CEO
          </motion.p>
          <motion.div variants={itemVariants}>
            <Link href="/about" className="btn btn-secondary"> {/* Use btn-secondary for consistency */}
              Meet Our Team →
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

'use client';

import { Swiper, SwiperSlide, useSwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { motion, useAnimation } from 'framer-motion';

const STRAPI_API_BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

import { useEffect } from 'react';
import Image from 'next/image';
import { FaQuoteLeft } from 'react-icons/fa';

// Updated interfaces to reflect flattened Strapi response
interface StrapiMedia {
  url: string;
  alternativeText?: string;
}
interface Testimonial {
  id: number;
  customerName: string;
  quote: string;
  location: string;
  customerPhoto: StrapiMedia;
}

// Helper to safely get the image URL
const getImageUrl = (media: StrapiMedia) => {
    return media?.url ? `${STRAPI_API_BASE_URL}${media.url}` : "/placeholder-person.jpg";
};

// Inner component to handle animations based on slide activity
function SlideContent({ testimonial }: { testimonial: Testimonial }) {
    const swiperSlide = useSwiperSlide();
    const controls = useAnimation();

    useEffect(() => {
        if (swiperSlide.isActive) {
            controls.start({ opacity: 1, y: 0 });
        } else {
            controls.start({ opacity: 0, y: 20 });
        }
    }, [swiperSlide.isActive, controls]);

    return (
        <div className="relative max-w-3xl mx-auto px-12">
            <FaQuoteLeft className="absolute top-0 left-0 text-7xl text-[#22266d] opacity-10" />
            <motion.p 
                className="text-2xl font-light italic mb-8 relative z-10"
                animate={controls}
                initial={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                "{testimonial.quote}"
            </motion.p>
            <motion.div 
                className="flex items-center justify-center"
                animate={controls}
                initial={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            >
                <Image src={getImageUrl(testimonial.customerPhoto)} alt={testimonial.customerName} width={64} height={64} className="rounded-full mr-5 object-cover border-2 border-[#cea24a] p-1" />
                <div>
                    <p className="font-bold text-lg text-[#22266d]">{testimonial.customerName}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
            </motion.div>
        </div>
    );
}

export default function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  if (!testimonials || testimonials.length === 0) {
      return null;
  }

  return (
    <motion.section
      className="py-24 bg-gray-50"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-[#22266d] mb-16">
          Trusted By Visionaries
        </h2>
        <Swiper
          modules={[Pagination, Autoplay, Navigation]}
          spaceBetween={50}
          slidesPerView={1}
          pagination={{ clickable: true }}
          navigation={true}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop={true}
          className="testimonial-slider pb-16" // Class for custom styles
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id} className="text-center">
              <SlideContent testimonial={testimonial} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </motion.section>
  );
}

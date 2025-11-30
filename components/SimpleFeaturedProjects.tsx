'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const STRAPI_API_BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

// Updated interfaces to reflect a "flattened" Strapi response
interface StrapiMedia {
  id: number;
  url: string;
  alternativeText?: string;
}
interface Property {
  id: number;
  Title: string;
  Location: string;
  ProjectStatus: 'Upcoming' | 'Ongoing' | 'Completed';
  FeaturedImage: StrapiMedia;
  documentId?: string; // It might be a custom field
}

// Updated helper to work with the new flattened media structure
const getImageUrl = (media: StrapiMedia) => {
    if (media?.url) {
        return `${STRAPI_API_BASE_URL}${media.url}`;
    }
    return "/placeholder-project-prive.jpg";
};

// Helper to parse Location if it's a JSON string
const getLocation = (location: string) => {
  try {
    if (location.startsWith('[')) {
      const parsed = JSON.parse(location);
      if (Array.isArray(parsed) && parsed[0]?.type === 'paragraph') {
        return parsed[0].children.map((child: any) => child.text).join(' ');
      }
    }
    return location;
  } catch (error) {
    return location;
  }
};

// Animation variants for Framer Motion
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export default function SimpleFeaturedProjects({ properties }: { properties: Property[] }) {
  if (!properties || properties.length === 0) {
    return null; // Don't render anything if there are no properties
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto">
        <div className="px-6 mb-12 text-center">
            <h2 className="text-4xl font-bold text-[#22266d] mb-4">Featured Developments</h2>
            <p className="text-lg text-gray-600">A selection of our finest properties, curated for you.</p>
        </div>
        
        <motion.div 
          className="flex overflow-x-auto space-x-8 pb-8 px-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: "some" }}
        >
          {properties.map((property) => {
            // The component now works with a flattened property object.
            // No need to check for .attributes
            if (!property) return null;

            const { Title, Location, ProjectStatus, FeaturedImage, documentId } = property;
            const linkId = documentId || property.id;
            
            return (
              <motion.div key={property.id} className="flex-shrink-0 w-[340px]" variants={cardVariants}>
                <Link href={`/developments/${linkId}`} className="block group">
                  <div className="relative h-96 rounded-lg overflow-hidden shadow-xl transform transition-transform duration-500 ease-in-out group-hover:scale-105">
                    <Image
                      src={getImageUrl(FeaturedImage)}
                      alt={FeaturedImage?.alternativeText || Title}
                      layout="fill"
                      objectFit="cover"
                      className="transform transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10"></div>
                    <div className="absolute bottom-0 left-0 p-6 text-white">
                      <span className={`inline-block px-3 py-1 text-sm rounded-full mb-2 ${ProjectStatus === 'Completed' ? 'bg-green-500' : 'bg-[#cea24a]'}`}>
                        {ProjectStatus}
                      </span>
                      <h3 className="text-2xl font-bold">{Title}</h3>
                      <p className="text-md opacity-90">{getLocation(Location)}</p>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

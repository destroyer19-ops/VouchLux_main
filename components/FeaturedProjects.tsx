'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Navigation } from 'swiper/modules';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

const STRAPI_API_BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

// Helper types for Strapi's media fields
interface StrapiMedia {
  data: {
    id: number;
    attributes: {
      name: string;
      url: string;
      // ... and other media attributes
    };
  } | null;
}

interface StrapiMediaCollection {
    data: {
        id: number;
        attributes: {
            name: string;
            url: string;
        };
    }[] | null;
}

// Expanded Property interface to match the full schema
interface Property {
  id: number;
  attributes: {
    Title: string;
    Description: any; // Strapi 'blocks' type
    Price: number;
    Bedrooms: number;
    Location: string; // This is the field causing the issue
    ROI: number;
    DeliveryDate: string;
    Type: 'Apartment' | 'Terrace' | 'Duplex';
    ProjectStatus: 'Upcoming' | 'Ongoing' | 'Completed';
    Units: number;
    FeaturedImage: StrapiMedia;
    Gallery: StrapiMediaCollection;
    FloorPlans: StrapiMediaCollection;
  };
}

// Helper to safely get the image URL
const getImageUrl = (media: StrapiMedia) => {
    console.log('getImageUrl: media received:', media);
    if (media?.data?.attributes?.url) {
        const imageUrl = media.data.attributes.url;
        console.log('getImageUrl: extracted URL:', imageUrl);
        // Assuming Strapi is running on localhost:1337 and providing relative URLs
        return `${STRAPI_API_BASE_URL}${imageUrl}`;
    }
    console.log('getImageUrl: no valid URL found, returning placeholder.');
    // Return a placeholder if no image is found
    return "/placeholder-project-prive.jpg";
};

// Helper to parse the Strapi 'blocks' and get a summary
const getSummary = (description: any, maxLength: number = 80) => {
    if (!description || !Array.isArray(description)) return '';
    const firstParagraph = description.find(block => block.type === 'paragraph');
    if (firstParagraph) {
        const text = firstParagraph.children.map((child: any) => child.text).join(' ');
        return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
    }
    return 'No description available.';
};

// Helper to safely get text from a potentially blocks-formatted string
const getLocationText = (locationData: string) => {
    try {
        const parsed = JSON.parse(locationData);
        if (Array.isArray(parsed) && parsed[0]?.type === 'paragraph' && parsed[0]?.children?.[0]?.text) {
            return parsed[0].children[0].text;
        }
    } catch (e) {
        // Not a JSON string, or not in expected blocks format, treat as plain text
    }
    return locationData; // Return as is if not a blocks JSON or parsing failed
};


export default function FeaturedProjects({ properties }: { properties: Property[] }) {
  console.log('FeaturedProjects: properties prop received:', properties);

  if (!properties || properties.length === 0) {
    return (
        <div className="text-center py-20">
            <p className="text-gray-500">No featured projects to display at the moment.</p>
        </div>
    );
  }

  return (
    <motion.section
      style={{ backgroundColor: '#ffffff' }}
      className="py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto">
        <h2 style={{ color: '#22266d' }} className="text-3xl font-bold text-center mb-12">
          Featured Projects
        </h2>
        {properties.length === 1 ? (
          <div className="flex justify-center">
            {properties.map((property) => {
              console.log('FeaturedProjects: Rendering single property:', property);

              if (!property || !property.attributes) return null;

              const { Title, Location, ROI, DeliveryDate, Description, FeaturedImage } = property.attributes;
              
              console.log('FeaturedProjects: Debugging image, FeaturedImage object:', FeaturedImage);
              const imageUrl = getImageUrl(FeaturedImage);
              console.log('FeaturedProjects: Image URL for', Title, ':', imageUrl, 'FeaturedImage.data:', FeaturedImage.data);

              return (
                <div key={property.id} style={{ backgroundColor: '#ffffff', border: '5px solid red' }} className="w-[400px] h-[450px] rounded-lg overflow-hidden shadow-lg">
                  <div className="h-2/3 w-full relative">
                    {console.log('FeaturedProjects: Before Image render - FeaturedImage.data:', FeaturedImage.data, 'imageUrl:', imageUrl)}
                    {FeaturedImage.data && imageUrl && imageUrl !== "/placeholder-project-prive.jpg" ? (
                      <Image
                        src={imageUrl}
                        alt={Title}
                        layout="fill"
                        objectFit="cover"
                        onError={(e) => console.error('FeaturedProjects: Image onError for', Title, e)} // Add onError for debugging
                      />
                    ) : (
                      <div style={{ backgroundColor: '#cea24a', color: '#22266d' }} className="h-full w-full flex items-center justify-center">
                        <span className="font-bold">!!! IMAGE DEBUG FAILED !!!</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6" style={{ color: '#22266d' }}>
                    <h3 className="font-bold text-xl mb-2">{Title} – {getLocationText(Location)}</h3>
                    <p className="text-sm">{getSummary(Description)}</p>
                    <p className="text-sm mt-2">
                      ROI: <span style={{ color: '#cea24a' }} className="font-bold">{ROI}%</span> | Delivery: {DeliveryDate ? new Date(DeliveryDate).getFullYear() : 'N/A'}
                    </p>
                    <Link href={`/developments/${property.id}`} style={{ color: '#cea24a' }} className="font-bold mt-4 inline-block hover:underline">
                      View Details →
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            loop={true} // Add loop for better single/few slide handling
            coverflowEffect={{
              rotate: 50,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: true,
            }}
            pagination={{ clickable: true }}
            navigation={true}
            modules={[EffectCoverflow, Pagination, Navigation]}
            className="h-[500px]"
          >
            {properties.map((property) => {
              console.log('FeaturedProjects: Rendering property (Swiper):', property);

              if (!property || !property.attributes) return null;

              const { Title, Location, ROI, DeliveryDate, Description, FeaturedImage } = property.attributes;
              
              console.log('FeaturedProjects: Debugging image, FeaturedImage object (Swiper):', FeaturedImage);
              const imageUrl = getImageUrl(FeaturedImage);
              console.log('FeaturedProjects: Image URL for', Title, ':', imageUrl, 'FeaturedImage.data:', FeaturedImage.data);

              return (
                <SwiperSlide key={property.id} style={{ backgroundColor: '#ffffff', border: '5px solid red' }} className="w-[400px] h-[450px] rounded-lg overflow-hidden shadow-lg">
                  <div className="h-2/3 w-full relative">
                    {console.log('FeaturedProjects: Before Image render - FeaturedImage.data (Swiper):', FeaturedImage.data, 'imageUrl (Swiper):', imageUrl)}
                    {FeaturedImage.data && imageUrl && imageUrl !== "/placeholder-project-prive.jpg" ? (
                      <Image
                        src={imageUrl}
                        alt={Title}
                        layout="fill"
                        objectFit="cover"
                        onError={(e) => console.error('FeaturedProjects: Image onError for (Swiper)', Title, e)} // Add onError for debugging
                      />
                    ) : (
                      <div style={{ backgroundColor: '#cea24a', color: '#22266d' }} className="h-full w-full flex items-center justify-center">
                        <span className="font-bold">!!! IMAGE DEBUG FAILED (Swiper) !!!</span>
                      </div>
                    )}
                  </div>
                  <div className="p-6" style={{ color: '#22266d' }}>
                    <h3 className="font-bold text-xl mb-2">{Title} – {getLocationText(Location)}</h3>
                    <p className="text-sm">{getSummary(Description)}</p>
                    <p className="text-sm mt-2">
                      ROI: <span style={{ color: '#cea24a' }} className="font-bold">{ROI}%</span> | Delivery: {DeliveryDate ? new Date(DeliveryDate).getFullYear() : 'N/A'}
                    </p>
                    <Link href={`/developments/${property.id}`} style={{ color: '#cea24a' }} className="font-bold mt-4 inline-block hover:underline">
                      View Details →
                    </Link>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>
        )}
      </div>
    </motion.section>
  );
}

'use client';

import SimpleFeaturedProjects from '@/components/SimpleFeaturedProjects';
import { motion } from 'framer-motion';
import Image from 'next/image';

// Helper types for Strapi's media fields (copied from FeaturedProjects.tsx)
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

// Expanded Property interface to match the full schema (copied from FeaturedProjects.tsx)
interface Property {
  id: number;
  attributes: {
    Title: string;
    Description: any; // Strapi 'blocks' type
    Price: number;
    Bedrooms: number;
    Location: string;
    ROI: number;
    DeliveryDate: string; // Date will be a string
    Type: 'Apartment' | 'Terrace' | 'Duplex';
    ProjectStatus: 'Upcoming' | 'Ongoing' | 'Completed';
    Units: number;
    FeaturedImage: StrapiMedia;
    Gallery: StrapiMediaCollection;
    FloorPlans: StrapiMediaCollection;
  };
}

async function getProperties(): Promise<Property[]> {
  try {
    const res = await fetch('http://localhost:1337/api/properties?populate=*', { cache: 'no-store' });
    if (!res.ok) {
      console.error('Failed to fetch properties:', res.status, res.statusText);
      const errorBody = await res.text();
      console.error('Error body:', errorBody);
      return [];
    }
    const responseJson = await res.json();
    console.log('TestPropertiesPage: Strapi API Response (Properties):', JSON.stringify(responseJson, null, 2));
    
    return responseJson.data || [];
  } catch (error) {
    console.error('TestPropertiesPage: An error occurred while fetching properties:', error);
    return [];
  }
}

export default async function TestPropertiesPage() {
  const properties = await getProperties();

  return (
    <main>
      {/* Hero Section */}
      <motion.section
        className="relative h-screen -mt-20 flex items-center justify-center text-center"
      >
        <Image
          src="/bg1.png"
          alt="Test Properties Hero Background"
          layout="fill"
          objectFit="cover"
          quality={100}
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
        <div className="px-6 relative z-20">
          <h1 style={{ color: '#ffffff' }} className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Our Test Properties
          </h1>
        </div>
      </motion.section>

      {/* Content Section */}
      <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-4xl font-bold text-center mb-8">Test Properties Page</h1>
        {properties.length === 0 && (
            <p className="text-center text-gray-600">No properties fetched to display.</p>
        )}
        <SimpleFeaturedProjects properties={properties} />
      </div>
    </main>
  );
}

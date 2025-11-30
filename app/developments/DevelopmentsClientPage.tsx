'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';

const STRAPI_API_BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

// Strapi v5 returns media directly
interface StrapiMedia {
  id: number;
  url: string;
  alternativeText?: string;
  width?: number;
  height?: number;
}

// Property interface matching Strapi v5 structure
// Fields are at TOP LEVEL, not nested in "attributes"
interface Property {
  id: number;
  documentId: string;
  Title: string;
  Description: any[];
  Location: string;
  Type: 'Apartment' | 'Terrace' | 'Duplex';
  ProjectStatus: 'Upcoming' | 'Ongoing' | 'Completed';
  FeaturedImage: StrapiMedia;
  Price?: number;
  Bedrooms?: number;
}

// Helper to safely get the image URL
const getImageUrl = (media: StrapiMedia | null | undefined) => {
    if (media?.url) {
        return `${STRAPI_API_BASE_URL}${media.url}`;
    }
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


export default function DevelopmentsClientPage({ properties }: { properties: Property[] }) {
  const [statusFilter, setStatusFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');

  const filteredProperties = useMemo(() => {
    if (!properties || !Array.isArray(properties)) return [];
    return properties.filter(property => {
      if (!property) return false;
      const statusMatch = statusFilter === 'All' || property.ProjectStatus === statusFilter;
      const typeMatch = typeFilter === 'All' || property.Type === typeFilter;
      return statusMatch && typeMatch;
    });
  }, [properties, statusFilter, typeFilter]);

  return (
    <main>
      {/* Developments Hero/Intro Section */}
      <motion.section
        className="relative h-screen -mt-20 flex items-center justify-center text-center"
      >
        <Image
          src="/bg.png"
          alt="Developments Hero Background"
          layout="fill"
          objectFit="cover"
          quality={100}
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 bg-black opacity-60 z-10"></div>
        <div className="px-6 relative z-20">
          <h1 style={{ color: '#ffffff' }} className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            Our Portfolio
          </h1>
          <p style={{ color: '#cea24a' }} className="text-lg md:text-xl">
            Experience our commitment to luxury, functionality, and intelligent design.
          </p>
        </div>
      </motion.section>

      {/* Project Showcase Section */}
      <motion.section
        style={{ backgroundColor: '#ffffff', color: '#22266d' }}
        className="py-20 px-6"
      >
        <div className="container mx-auto">
          <h2 style={{ color: '#22266d' }} className="text-3xl font-bold text-center mb-6">Featured Developments</h2>
          
          {/* Filter UI */}
          <div className="flex justify-center gap-4 mb-12">
            <select onChange={(e) => setTypeFilter(e.target.value)} value={typeFilter} className="px-4 py-2 border rounded-md">
              <option value="All">All Types</option>
              <option value="Apartment">Apartment</option>
              <option value="Terrace">Terrace</option>
              <option value="Duplex">Duplex</option>
            </select>
            <select onChange={(e) => setStatusFilter(e.target.value)} value={statusFilter} className="px-4 py-2 border rounded-md">
              <option value="All">All Statuses</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProperties.map((property) => {
              return (
                <div key={property.id} style={{ backgroundColor: '#ffffff', color: '#22266d' }} className="p-0 rounded-lg shadow-lg overflow-hidden flex flex-col">
                  <div className="h-60 w-full relative overflow-hidden">
                    <Image
                      src={getImageUrl(property.FeaturedImage)}
                      alt={property.FeaturedImage?.alternativeText || property.Title}
                      layout="fill"
                      objectFit="cover"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-grow">
                    <h3 className="text-xl font-bold mb-2">{property.Title}</h3>
                    <p className="text-sm" style={{ color: '#6b7280' }}>{getLocation(property.Location)}</p>
                    <p className="text-base mt-2">{getSummary(property.Description)}</p>
                  </div>
                  <div className="p-6 pt-0 text-center">
                    <Link href={`/developments/${property.documentId}`} style={{ backgroundColor: '#3746d3', color: '#ffffff' }} className="font-bold px-8 py-3 rounded-md hover:bg-opacity-80 transition-colors duration-300 inline-block w-full">
                      View Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          {filteredProperties.length === 0 && (
            <p className="text-center text-gray-500 mt-12">No projects match the current filters.</p>
          )}
        </div>
      </motion.section>
    </main>
  );
}
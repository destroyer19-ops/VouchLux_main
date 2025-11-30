// app/developments/[id]/page.tsx - Server Component
import { notFound } from 'next/navigation';
import PropertyDetailClient from './PropertyDetailClient';

// Helper types for Strapi's media fields
interface StrapiMediaItem {
  id: number;
  name: string;
  url: string;
  alternativeText?: string;
  width?: number;
  height?: number;
  mime?: string;
}

// Full Property interface
interface Property {
  id: number;
  documentId: string;
  Title: string;
  Description: any[];
  Price: number;
  Bedrooms: number;
  Location: string;
  ROI: number;
  DeliveryDate: string | null;
  Type: 'Apartment' | 'Terrace' | 'Duplex';
  ProjectStatus: 'Upcoming' | 'Ongoing' | 'Completed';
  Units: number;
  FeaturedImage: StrapiMediaItem;
  Gallery: StrapiMediaItem[];
  FloorPlans: StrapiMediaItem[];
}

async function getPropertyById(documentId: string): Promise<Property | null> {
  try {
    console.log(`Fetching property with documentId: ${documentId}`);
    const res = await fetch(`http://localhost:1337/api/properties/${documentId}?populate=*`, {
      cache: 'no-store'
    });
    console.log(`Fetch response status for documentId ${documentId}: ${res.status}`);
    
    if (!res.ok) {
      console.error(`Failed to fetch property with documentId ${documentId}:`, res.status, res.statusText);
      return null;
    }
    
    const responseJson = await res.json();
    console.log(`Raw API response for documentId ${documentId}:`, responseJson);
    
    // Strapi 5 structure for single entry
    if (responseJson.data) {
      const { id, documentId: docId, ...attributes } = responseJson.data;
      return { 
        id, 
        documentId: docId,
        ...attributes 
      };
    }
    
    return null;
  } catch (error) {
    console.error(`An error occurred while fetching property with documentId ${documentId}:`, error);
    return null;
  }
}

// IMPORTANT: In Next.js 15, params is a Promise and must be awaited
export default async function PropertyDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  // Await the params Promise
  const { id } = await params;
  
  const property = await getPropertyById(id);

  if (!property) {
    notFound();
  }

  // Pass the property data to the Client Component
  return <PropertyDetailClient property={property} />;
}
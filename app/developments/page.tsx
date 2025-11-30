// This is the main Server Component for the /developments route.
import DevelopmentsClientPage from './DevelopmentsClientPage';

// Helper types for Strapi's media fields
interface StrapiMedia {
  id: number;
  url: string;
  alternativeText?: string;
  width?: number;
  height?: number;
}

// Define the Property type matching ACTUAL Strapi v5 response
// In Strapi v5, fields are at the top level, NOT nested in "attributes"
interface StrapiProperty {
  id: number;
  documentId: string;
  Title: string;
  Description: any[];
  Price: number;
  Location: string;
  Type: 'Apartment' | 'Terrace' | 'Duplex';
  ProjectStatus: 'Upcoming' | 'Ongoing' | 'Completed';
  FeaturedImage: StrapiMedia;
  Bedrooms?: number;
  ROI?: number;
  Units?: number;
  DeliveryDate?: string | null;
}

const STRAPI_API_BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

async function getProperties(): Promise<StrapiProperty[]> {
  try {
    const res = await fetch(`${STRAPI_API_BASE_URL}/api/properties?populate=*`, {
      cache: 'no-store'
    });
    
    if (!res.ok) {
      console.error('Failed to fetch properties:', res.status, res.statusText);
      return [];
    }
    
    const responseJson = await res.json();
    console.log('Fetched response:', JSON.stringify(responseJson, null, 2));
    
    // Strapi v5 returns data in the "data" array
    const properties = responseJson.data || [];
    console.log('Number of properties:', properties.length);
    
    return properties;
  } catch (error) {
    console.error('An error occurred while fetching properties:', error);
    return [];
  }
}

export default async function DevelopmentsPage() {
  const properties = await getProperties();
  
  console.log('Passing properties to client:', properties.length);

  return <DevelopmentsClientPage properties={properties} />;
}
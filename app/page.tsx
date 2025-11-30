import Link from 'next/link';
import WhyChooseVouchlux from '@/components/WhyChooseVouchlux';
import MeetTheVisionary from '@/components/MeetTheVisionary';
import FooterCTA from '@/components/FooterCTA';
import TestimonialSlider from '@/components/TestimonialSlider';
import InvestmentStrip from '@/components/InvestmentStrip';
import SimpleFeaturedProjects from '@/components/SimpleFeaturedProjects';
import LiveProjectsTicker from '@/components/LiveProjectsTicker';
import AnimatedTagline from '@/components/AnimatedTagline'; // Import the new component

const STRAPI_API_BASE_URL = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';

// Helper types for Strapi's media fields - Flattened
interface StrapiMedia {
  id: number;
  name: string;
  url: string;
  provider?: string; // provider might still exist at top level
  alternativeText?: string;
  width?: number;
  height?: number;
}

interface StrapiMediaCollection extends Array<StrapiMedia> {} // A collection is just an array of flattened media items

// Expanded Property interface - Flattened
interface Property {
  id: number;
  documentId: string;
  Title: string;
  Description: any; // Type 'blocks' from Strapi can be complex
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
}

// Interface for Highlight content type - Flattened
interface Highlight {
  id: number;
  text: string;
}

// Interface for Testimonial content type - Flattened
interface Testimonial {
  id: number;
  customerName: string;
  quote: string;
  location: string;
  customerPhoto: StrapiMedia;
}

async function getProperties(): Promise<Property[]> {
  try {
    const res = await fetch(`${STRAPI_API_BASE_URL}/api/properties?populate=*`, { cache: 'no-store' });
    if (!res.ok) {
      console.error('Failed to fetch properties:', res.status, res.statusText);
      return [];
    }
    const responseJson = await res.json();
    return responseJson.data || [];
  } catch (error) {
    console.error('An error occurred while fetching properties:', error);
    return [];
  }
}

async function getHighlights(): Promise<Highlight[]> {
  try {
    const res = await fetch(`${STRAPI_API_BASE_URL}/api/highlights`, { cache: 'no-store' });
    if (!res.ok) {
      console.error('Failed to fetch highlights:', res.status, res.statusText);
      return [];
    }
    const responseJson = await res.json();
    return responseJson.data || [];
  } catch (error) {
    console.error('An error occurred while fetching highlights:', error);
    return [];
  }
}

async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetch(`${STRAPI_API_BASE_URL}/api/testimonials?populate=*`, { cache: 'no-store' });
    if (!res.ok) {
      console.error('Failed to fetch testimonials:', res.status, res.statusText);
      return [];
    }
    const responseJson = await res.json();
    return responseJson.data || [];
  } catch (error) {
    console.error('An error occurred while fetching testimonials:', error);
    return [];
  }
}

export default async function Home() {
  const properties = await getProperties();
  const highlights = await getHighlights();
  const testimonials = await getTestimonials();

  return (
    <>
      {/* --- Hero Section --- */}
      <section className="relative h-screen flex items-center justify-center text-white -mt-20">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0"
        >
          <source src="/media/hero-background-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        {/* Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black opacity-50 z-10"></div>
        
        <div className="relative z-20 text-center px-6">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
            We don't just build homes — we vouch for them.
          </h1>
          <AnimatedTagline />
          <div className="flex justify-center gap-4">
            <Link href="/developments" className="btn btn-primary">
              Explore Projects
            </Link>
            <Link href="/investment-portal" className="btn btn-secondary">
              Explore Investment
            </Link>
          </div>
        </div>
      </section>
      
      {/* Live Projects Update Ticker */}
      <LiveProjectsTicker />

      {/* --- Other Homepage Sections --- */}
      <SimpleFeaturedProjects properties={properties} />
      <WhyChooseVouchlux />
      <InvestmentStrip highlights={highlights} />
      <MeetTheVisionary />
      <TestimonialSlider testimonials={testimonials} />
      <FooterCTA />
    </>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaPlay, FaBed, FaBuilding, FaCheckCircle, FaRegClock, FaChartLine, FaCalendarAlt, FaHome, FaMapMarkerAlt } from 'react-icons/fa';

import Lightbox from "yet-another-react-lightbox";
import Video from "yet-another-react-lightbox/plugins/video";
import "yet-another-react-lightbox/styles.css";

// Helper types & interfaces
interface StrapiMediaItem {
  id: number; name: string; url: string; alternativeText?: string; width?: number; height?: number; mime?: string;
}
interface Property {
  id: number; documentId: string; Title: string; Description: any[]; Price: number; Bedrooms: number; Location: string; ROI: number; DeliveryDate: string | null; Type: 'Apartment' | 'Terrace' | 'Duplex'; ProjectStatus: 'Upcoming' | 'Ongoing' | 'Completed'; Units: number; FeaturedImage: StrapiMediaItem; Gallery: StrapiMediaItem[]; FloorPlans: StrapiMediaItem[];
}

// Helper functions
const getMediaUrl = (media: StrapiMediaItem) => media?.url ? `http://localhost:1337${media.url}` : "/placeholder-project-prive.jpg";
const getTextBlockContent = (description: any[]) => {
    if (!description || !Array.isArray(description)) return null;
    return description.map((block, index) => {
        if (block.type === 'paragraph') return <p key={index} className="mb-4">{block.children.map(child => child.text).join(' ')}</p>;
        return null;
    });
};
const getLocation = (location) => {
  try {
    if (location.startsWith('[')) {
      const parsed = JSON.parse(location);
      if (Array.isArray(parsed) && parsed[0]?.type === 'paragraph') return parsed[0].children.map(child => child.text).join(' ');
    }
    return location;
  } catch (error) { return location; }
};

// Reusable component for the "At a Glance" section
const SpecItem = ({ icon, label, value }) => (
  <div className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md text-center">
    <div className="text-3xl text-[#cea24a] mb-2">{icon}</div>
    <div className="font-semibold text-sm text-gray-500 uppercase">{label}</div>
    <div className="text-lg font-bold">{value}</div>
  </div>
);

export default function PropertyDetailClient({ property }: { property: Property }) {
  const { Title, Description, Price, Bedrooms, Location, ROI, DeliveryDate, Type, ProjectStatus, Units, FeaturedImage, Gallery, FloorPlans } = property;

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const deliveryYear = DeliveryDate ? new Date(DeliveryDate).getFullYear() : 'N/A';

  const gallerySlides = Gallery?.map(media => {
    const isVideo = media.mime?.startsWith('video');
    if (isVideo) return { type: 'video', sources: [{ src: getMediaUrl(media), type: media.mime }] };
    return { src: getMediaUrl(media) };
  }) || [];
  
  const getStatusIcon = (status) => {
    if (status === 'Completed') return <FaCheckCircle />;
    if (status === 'Ongoing') return <FaRegClock />;
    return <FaCalendarAlt />;
  }

  return (
    <>
      <main className="bg-gray-50 text-[#22266d]">
        <section className="relative w-full h-[60vh] rounded-b-lg overflow-hidden shadow-lg">
          <img src={getMediaUrl(FeaturedImage)} alt={FeaturedImage?.alternativeText || Title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 text-white">
            <h1 className="text-5xl font-bold mb-2">{Title}</h1>
            <p className="text-2xl text-[#cea24a]">{`$${Price?.toLocaleString()}`}</p>
          </div>
        </section>

        <div className="container mx-auto px-6 py-12">
            <section id="at-a-glance" className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 -mt-16 mb-12">
                <SpecItem icon={<FaBuilding />} label="Type" value={Type} />
                <SpecItem icon={getStatusIcon(ProjectStatus)} label="Status" value={ProjectStatus} />
                <SpecItem icon={<FaBed />} label="Bedrooms" value={Bedrooms} />
                <SpecItem icon={<FaHome />} label="Units" value={Units} />
                <SpecItem icon={<FaChartLine />} label="Est. ROI" value={`${ROI}%`} />
                <SpecItem icon={<FaCalendarAlt />} label="Delivery" value={deliveryYear} />
            </section>

            <section id="overview" className="mb-16">
              <h2 className="text-4xl font-bold mb-6 border-l-4 border-[#cea24a] pl-4">Property Overview</h2>
              <div className="bg-white p-8 rounded-lg shadow-lg">
                <div className="prose max-w-none text-gray-700">
                  {getTextBlockContent(Description)}
                </div>
              </div>
            </section>

            <section id="gallery" className="mb-16">
              <h2 className="text-4xl font-bold mb-6 border-l-4 border-[#cea24a] pl-4">Gallery</h2>
              <div className="bg-white p-8 rounded-lg shadow-lg">
                {gallerySlides && gallerySlides.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Gallery.map((media, index) => {
                      const isVideo = media.mime?.startsWith('video');
                      return (
                        <div key={media.id} className="relative group w-full h-48 rounded-md bg-black overflow-hidden shadow-md cursor-pointer" onClick={() => { setLightboxIndex(index); setLightboxOpen(true); }}>
                          {isVideo ? (
                            <>
                              <video src={getMediaUrl(media)} className="w-full h-full object-cover" muted playsInline preload="metadata" />
                              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40"><FaPlay className="text-white text-4xl" /></div>
                            </>
                          ) : (
                            <img src={getMediaUrl(media)} alt={media.alternativeText || media.name} className="w-full h-full object-cover" loading="lazy" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : ( <p>No gallery images available for this property.</p> )}
              </div>
            </section>

            <section id="floor-plans" className="mb-16">
              <h2 className="text-4xl font-bold mb-6 border-l-4 border-[#cea24a] pl-4">Floor Plans</h2>
              <div className="bg-white p-8 rounded-lg shadow-lg">
              {FloorPlans && FloorPlans.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {FloorPlans.map(media => (
                    <div key={media.id} className="relative w-full h-48 rounded-md overflow-hidden shadow-md">
                      {media.url.endsWith('.pdf') ? (
                          <Link href={getMediaUrl(media)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-full h-full bg-gray-100 text-blue-600 hover:underline">
                              <span className="text-lg font-bold">View PDF: {media.name}</span>
                          </Link>
                      ) : (
                          <img src={getMediaUrl(media)} alt={media.alternativeText || media.name} className="w-full h-full object-cover" loading="lazy" />
                      )}
                    </div>
                  ))}
                </div>
              ) : ( <p>No floor plans available for this property.</p> )}
              </div>
            </section>

            <section id="location-map" className="mb-16">
                <h2 className="text-4xl font-bold mb-6 border-l-4 border-[#cea24a] pl-4">Location &amp; Neighborhood</h2>
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <p className="text-xl font-semibold mb-4 flex items-center"><FaMapMarkerAlt className="mr-3 text-[#cea24a]" /> {getLocation(Location)}</p>
                    <div className="w-full h-96 rounded-md overflow-hidden shadow-md">
                        <iframe
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            loading="lazy"
                            allowFullScreen
                            src={`https://maps.google.com/maps?q=${encodeURIComponent(getLocation(Location))}&output=embed`}
                        ></iframe>
                    </div>
                </div>
            </section>
            
            <section id="roi-calculator" className="mb-16"><h2 className="text-4xl font-bold mb-6 border-l-4 border-[#cea24a] pl-4">ROI Calculator</h2><div className="bg-white p-8 rounded-lg shadow-lg"><p>This is where an interactive ROI calculator will be implemented.</p></div></section>
            <section id="construction-timeline"><h2 className="text-4xl font-bold mb-6 border-l-4 border-[#cea24a] pl-4">Construction Timeline</h2><div className="bg-white p-8 rounded-lg shadow-lg"><p>This is where the construction timeline will be displayed.</p></div></section>
        </div>
      </main>

      <Lightbox open={lightboxOpen} close={() => setLightboxOpen(false)} slides={gallerySlides} index={lightboxIndex} plugins={[Video]} />
    </>
  );
}

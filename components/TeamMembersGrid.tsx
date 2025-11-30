import Image from 'next/image';
import Link from 'next/link';

// Helper types for Strapi's media fields
interface StrapiMedia {
  data: {
    attributes: {
      url: string;
    };
  } | null;
}

// Interface for TeamMember content type
interface TeamMember {
  id: number;
  attributes: {
    name: string;
    role: string;
    philosophy: string;
    photo: StrapiMedia;
  };
}

// Helper to safely get the image URL
const getImageUrl = (media: StrapiMedia) => {
    if (media?.data?.attributes?.url) {
        const imageUrl = media.data.attributes.url;
        // Assuming Strapi is running on localhost:1337 and providing relative URLs
        return `http://localhost:1337${imageUrl}`;
    }
    // Return a default placeholder if no image is found
    return "/placeholder-person.jpg";
};

// Async function to fetch team members
async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const res = await fetch('http://localhost:1337/api/team-members?populate=*');
    if (!res.ok) {
      console.error('Failed to fetch team members:', res.status, res.statusText);
      const errorBody = await res.text();
      console.error('Error body:', errorBody);
      return [];
    }
    const responseJson = await res.json();
    return responseJson.data || [];
  } catch (error) {
    console.error('An error occurred while fetching team members:', error);
    return [];
  }
}

export default async function TeamMembersGrid() {
  const teamMembers = await getTeamMembers();

  if (!teamMembers || teamMembers.length === 0) {
    return (
        <div className="text-center py-20">
            <p className="text-gray-500">No team members to display at the moment.</p>
        </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {teamMembers.map((member) => (
        <div key={member.id} style={{ backgroundColor: '#ffffff', color: '#22266d' }} className="p-8 rounded-lg shadow-lg flex flex-col items-center text-center">
            <Image
                src={getImageUrl(member.attributes.photo)}
                alt={member.attributes.name}
                width={120}
                height={120}
                className="rounded-full mb-4 object-cover"
            />
            <h3 className="text-xl font-bold mb-1">{member.attributes.name}</h3>
            <p className="text-md text-[#cea24a] mb-3">{member.attributes.role}</p>
            <p className="italic text-base">"{member.attributes.philosophy}"</p>
        </div>
      ))}
    </div>
  );
}

// This is now a "dumb" component that just displays properties.
// It is a Server Component by default and does not fetch its own data.

interface Property {
  id: number;
  attributes: {
    Title: string;
    Description: any; // Keeping as any for Strapi's blocks
    Price: number;
  };
}

export default function PropertiesGrid({ properties }: { properties: Property[] }) {
  return (
    <section className="bg-gray-50 py-20 px-6">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Latest Properties
          </h2>
          <p className="text-lg text-gray-600 mt-2">
            Fresh from our Content Management System.
          </p>
        </div>
        {properties && properties.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              property && property.attributes ? (
                <div key={property.id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{property.attributes.Title}</h3>
                  <p className="text-2xl font-semibold text-blue-600">${property.attributes.Price.toLocaleString()}</p>
                  {/* A simple way to get text from the first description block */}
                  <p className="text-gray-600 mt-4">{property.attributes.Description?.[0]?.children?.[0]?.text.substring(0, 100) ?? ''}...</p>
                </div>
              ) : null
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No properties found. Please make sure you have published some in your Strapi admin panel.</p>
        )}
      </div>
    </section>
  );
}

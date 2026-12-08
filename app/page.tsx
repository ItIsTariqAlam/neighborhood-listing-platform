"use client";

import { useEffect, useState } from "react";

interface Property {
  property_id: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  square_feet: number;
}

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadProperties() {
      try {
        const response = await fetch("/api/properties");

        if (!response.ok) {
          throw new Error();
        }

        const data = await response.json();
        setProperties(data);
      } catch {
        setError("Unable to load properties.");
      } finally {
        setLoading(false);
      }
    }

    loadProperties();
  }, []);

  if (loading) {
    return (
      <main className="p-10">
        <p>Loading properties...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="p-10">
        <p>{error}</p>
      </main>
    );
  }

  if (properties.length === 0) {
    return (
      <main className="p-10">
        <p>No properties available.</p>
      </main>
    );
  }

  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-6">
        Neighborhood Listing Platform
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {properties.map((property) => (
          <article
            key={property.property_id}
            className="border rounded-lg p-4"
          >
            <h2 className="text-xl font-semibold">
              {property.address}
            </h2>

            <p>
              ${property.price.toLocaleString()}
            </p>

            <p>
              {property.bedrooms} beds • {property.bathrooms} baths •{" "}
              {property.square_feet} sqft
            </p>
          </article>
        ))}
      </div>
    </main>
  );
}
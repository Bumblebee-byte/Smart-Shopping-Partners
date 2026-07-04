"use client"; // Required for state management

import { useState } from 'react';
import StoreMap from '@/components/stores/StoreMap';
import StoreCard from '@/components/stores/StoreCard';

// Define the store type for better TypeScript support
interface Store {
  _id: string;
  name: string;
  state: string;
  address: string;
  phone: string;
  mapsUrl: string;
}

// Default the props to an empty array if allStores is undefined
export default function StorePage({ allStores = [] }: { allStores?: Store[] }) {
    const [selectedState, setSelectedState] = useState<string>('All');

    // Robust filtering logic using nullish coalescing
    const filteredStores = (allStores ?? []).filter(store => 
        selectedState === 'All' || store.state === selectedState
    );

    return (
        <div className="max-w-7xl mx-auto p-8 grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Map Section */}
            <div className="sticky top-32 h-fit">
                <StoreMap onRegionHover={setSelectedState} />
            </div>
            
            {/* Store List Section */}
            <div className="space-y-6">
                <h2 className="text-2xl font-serif mb-6">
                    {selectedState === 'All' ? 'All Locations' : `${selectedState} Stores`}
                </h2>
                
                {/* Safe rendering check */}
                {(filteredStores ?? []).length > 0 ? (
                    filteredStores.map((store) => (
                        <StoreCard key={store._id} store={store} />
                    ))
                ) : (
                    <p className="text-gray-500 italic">No stores found in this region.</p>
                )}
            </div>
        </div>
    );
}
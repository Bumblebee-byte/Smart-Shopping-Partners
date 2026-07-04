"use client";

import { useState } from 'react';
import StoreMap from './StoreMap';
import StoreCard from './StoreCard';

// 1. Define the interface
interface Store {
  _id: string;
  name: string;
  state: string;
  city: string;
  address: string;
  phone: string;
  mapsUrl: string;
}

// 2. Apply the interface to the component props
export default function StoreClientWrapper({ allStores }: { allStores: Store[] }) {
  const [selectedState, setSelectedState] = useState<string>('All');

  // 3. Typescript now knows 's.state' exists
  const filteredStores = selectedState === 'All' 
    ? allStores 
    : allStores.filter((s: Store) => s.state === selectedState);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-8 max-w-7xl mx-auto">
      <StoreMap onRegionHover={setSelectedState} />
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">{selectedState} Stores</h2>
        {filteredStores.map((store: Store) => (
          <StoreCard key={store._id} store={store} />
        ))}
      </div>
    </div>
  );
}
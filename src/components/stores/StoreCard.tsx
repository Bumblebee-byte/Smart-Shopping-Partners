import React from 'react';

// Define the shape of your Store data
interface Store {
  name: string;
  address: string;
  phone: string;
  mapsUrl: string;
}

export default function StoreCard({ store }: { store: Store }) {
  return (
    <div className="p-6 border border-gray-800 hover:border-gray-500 transition-all bg-[#0b1120]">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-serif text-white">{store.name}</h3>
        <span className="text-[10px] text-green-400 uppercase">Open</span>
      </div>
      
      <p className="text-xs text-gray-400 mb-6">{store.address}</p>
      
      <div className="grid grid-cols-2 gap-4">
        <a 
          href={`tel:${store.phone}`} 
          className="border border-white/20 py-2 text-center text-[10px] uppercase hover:bg-white hover:text-black transition-colors"
        >
          Call
        </a>
        <a 
          href={store.mapsUrl} 
          target="_blank" 
          rel="noopener noreferrer" 
          className="bg-white text-black py-2 text-center text-[10px] uppercase font-bold hover:bg-gray-200 transition-colors"
        >
          Directions
        </a>
      </div>
    </div>
  );
}
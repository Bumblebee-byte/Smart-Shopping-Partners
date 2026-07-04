import { client } from "@/sanity/lib/client";
import StoreClientWrapper from "@/components/stores/StoreClientWrapper";

// Define the interface to match your Sanity schema
interface Store {
  _id: string;
  name: string;
  state: string;
  city: string;
  address: string;
  phone: string;
  mapsUrl: string;
  hours: string;
}

export default async function StorePage() {
  // Query to fetch all stores
  const query = `*[_type == "store"]{
    _id, 
    name, 
    state, 
    city, 
    address, 
    phone, 
    mapsUrl, 
    hours
  }`;

  // Fetch the data
  const allStores: Store[] = await client.fetch(query);

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <StoreClientWrapper allStores={allStores} />
    </main>
  );
}
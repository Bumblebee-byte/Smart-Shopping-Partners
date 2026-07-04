import { createImageUrlBuilder } from '@sanity/image-url';
import { client } from './client';

// Initialize the builder with your Sanity client
const builder = createImageUrlBuilder(client);

// Helper function to generate image URLs
export const urlFor = (source: any) => {
  return builder.image(source);
};
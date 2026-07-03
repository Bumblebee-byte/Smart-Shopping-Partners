import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'portfolioItem',
    title: 'Portfolio Item',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Store/Project Name',
            type: 'string',
        }),
        defineField({
            name: 'location',
            title: 'Store Location',
            type: 'string',
            description: 'e.g., DLF Cyber City, Gurugram',
        }),
        defineField({
            name: 'image',
            title: 'Store Image',
            type: 'image',
            options: {
                hotspot: true, // This allows you to crop the image in Sanity
            },
        }),
        defineField({
            name: 'category',
            title: 'Category',
            type: 'string',
            options: {
                list: ['Retail', 'Franchise', 'Lifestyle'],
            },
        }),
    ],
})
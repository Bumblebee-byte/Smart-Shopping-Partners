import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'companyStats',
    title: 'Company Statistics',
    type: 'document',
    fields: [
        defineField({
            name: 'stores',
            title: 'Total Stores',
            type: 'string',
            description: 'Enter the number of stores (e.g., "30" or "350+")'
        }),
        defineField({
            name: 'brands',
            title: 'Brand Partners',
            type: 'string',
            description: 'Enter the number of brand partners (e.g., "4" or "28")'
        }),
        defineField({
            name: 'cities',
            title: 'Cities',
            type: 'string',
            description: 'Enter the number of active cities (e.g., "20" or "42")'
        }),
        defineField({
            name: 'footfalls',
            title: 'Annual Footfalls',
            type: 'string',
            description: 'Enter your footfall statistic (e.g., "42 Lakhs+" or "18M+")'
        })
    ],
    // This forces Sanity to only show the document title in the studio list, keeping it clean
    preview: {
        prepare() {
            return {
                title: 'Global Company Statistics'
            }
        }
    }
})
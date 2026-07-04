import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'store',
    title: 'Store Location',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Store Name / Mall',
            type: 'string',
            validation: (Rule) => Rule.required()
        }),
        defineField({
            name: 'state',
            title: 'State',
            type: 'string',
            options: {
                list: ['Haryana', 'Himachal Pradesh', 'Punjab', 'Delhi']
            },
            validation: (Rule) => Rule.required()
        }),
        defineField({
            name: 'city',
            title: 'City',
            type: 'string',
            validation: (Rule) => Rule.required()
        }),
        defineField({
            name: 'address',
            title: 'Full Address',
            type: 'text',
            rows: 3
        }),
        defineField({
            name: 'phone',
            title: 'Contact Number',
            type: 'string'
        }),
        defineField({
            name: 'mapsUrl',
            title: 'Google Maps Link',
            type: 'url'
        }),
        defineField({
            name: 'hours',
            title: 'Operating Hours',
            type: 'string',
            initialValue: '10:00 AM - 9:30 PM'
        })
    ],
})
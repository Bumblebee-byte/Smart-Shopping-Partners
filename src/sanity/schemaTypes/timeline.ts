import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'timeline',
    title: 'Company Timeline',
    type: 'document',
    fields: [
        defineField({
            name: 'milestones',
            title: 'Timeline Milestones',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'year',
                            title: 'Year',
                            type: 'string',
                            validation: (Rule) => Rule.required()
                        },
                        {
                            name: 'achievement',
                            title: 'Achievement Text',
                            type: 'text',
                            rows: 3,
                            validation: (Rule) => Rule.required()
                        }
                    ]
                }
            ]
        })
    ]
})
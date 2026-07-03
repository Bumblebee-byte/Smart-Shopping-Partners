import React from 'react';
import { client } from '@/sanity/lib/client';
import TimelineInteractive from './TimelineInteractive';

export default async function Timeline() {
    // Fetch the timeline document from Sanity
    const query = `*[_type == "timeline"][0]`;
    const data = await client.fetch(query);

    // If Sanity is empty, show these hardcoded fallbacks
    const defaultMilestones = [
        { year: '2004', achievement: "Founded in Delhi with a single vision to bridge global premium brands and Indian consumers." },
        { year: '2008', achievement: "Expanded to 50 stores, introducing top-tier international labels to the growing market." },
        { year: '2012', achievement: "Crossed 100+ stores across 10 major metropolitan cities, establishing our logistical network." },
        { year: '2018', achievement: "Partnered with 15 global brands, cementing our position as India's premier retail leader." },
        { year: '2022', achievement: "Navigated global shifts successfully and scaled operations to over 250+ locations nationwide." },
        { year: '2026', achievement: "30+ stores, 10 global premium brands, across 35 cities. India’s most trusted international retail partner." }
    ];

    const milestones = data?.milestones || defaultMilestones;

    return <TimelineInteractive milestones={milestones} />;
}
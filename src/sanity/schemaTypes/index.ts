import { type SchemaTypeDefinition } from 'sanity';

// 1. Import all schema files
import brand from './brand';
import companyStats from './companyStats';
import heroSlideshow from './heroSlideshow';
import job from './job';
import leader from './leader';
import store from './store';
import news from './news';
import timeline from './timeline';
import portfolioItem from './portfolioItem';

export const schema = {
  types: [
    brand,
    companyStats,
    heroSlideshow,
    job,
    leader,
    store,
    news,
    timeline,
    portfolioItem// <-- Add it here
  ],
};
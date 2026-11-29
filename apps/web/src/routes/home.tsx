import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { coverImage } from '@/data/curriculum';
import { Hero } from '@/components/home/hero';
import { Curriculum } from '@/components/home/curriculum';
import { Approach } from '@/components/home/approach';
import { ReusableAssets } from '@/components/home/reusable-assets';
import { About } from '@/components/home/about';
import { TracksTeaser } from '@/components/home/tracks-teaser';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'LLM Fieldwork — From prototype to production', description: 'Learn to design, build, govern, and scale production-ready LLM systems through focused lessons, architecture exercises, and practical knowledge checks.', image: coverImage, jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'LLM Fieldwork' }, { '@context': 'https://schema.org', '@type': 'Organization', name: 'LLM Fieldwork' }] }); }
export default function HomePage() { return <main><Hero/><Curriculum/><TracksTeaser/><Approach/><ReusableAssets/><About/></main>; }

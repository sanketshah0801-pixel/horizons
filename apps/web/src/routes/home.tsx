import type { Route } from './+types/home';
import { seo } from '@/lib/seo';
import { coverImage } from '@/data/curriculum';
import { Curriculum } from '@/components/home/curriculum';
import { Approach } from '@/components/home/approach';
import { ReusableAssets } from '@/components/home/reusable-assets';
import { About } from '@/components/home/about';
import { TracksTeaser } from '@/components/home/tracks-teaser';
import { InsightsHome } from '@/components/insights/insights-home';
import { insights } from '@/data/insights';
export function meta({ matches, location }: Route.MetaArgs) { return seo({ matches, location }, { title: 'LLM Pro — Practical LLM Engineering', description: 'Practical fieldnotes for developers and leaders building, evaluating, and operating production-ready LLM systems.', image: coverImage, jsonLd: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: 'LLM Pro', url: 'https://llmpro.io', potentialAction: { '@type': 'SearchAction', target: 'https://llmpro.io/insights?q={search_term_string}', 'query-input': 'required name=search_term_string' } }, { '@context': 'https://schema.org', '@type': 'Organization', name: 'LLM Pro', url: 'https://llmpro.io', email: 'support@llmpro.io' }, { '@context': 'https://schema.org', '@type': 'Blog', name: 'LLM Pro fieldnotes', blogPost: insights.map(insight => ({ '@type': 'BlogPosting', headline: insight.title, url: `https://llmpro.io/insights/${insight.slug}` })) }] }); }
export default function HomePage() { return <main><InsightsHome/><Curriculum/><TracksTeaser/><Approach/><ReusableAssets/><About/></main>; }

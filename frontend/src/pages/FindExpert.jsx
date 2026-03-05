import { UnderConstruction } from '../components/UnderConstruction';

export function FindExpert() {
  return <UnderConstruction pageName="Find Your Expert" />;
}

FindExpert.seo = {
  title: 'Find ADHD Therapists — The ADHD Indian',
  description: 'Search ADHD-friendly therapists and counsellors near you. Filter by expertise and location.',
  canonical: '/find-expert',
  openGraph: {
    title: 'Find ADHD Therapists — The ADHD Indian',
    description: 'Search ADHD-friendly therapists and counsellors near you.',
    url: '/find-expert',
    image: '/logo/adhd-logo-static.png'
  }
};

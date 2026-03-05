import { UnderConstruction } from '../components/UnderConstruction';

export function Privacy() {
  return <UnderConstruction pageName="Privacy Policy & Terms" />;
}

Privacy.seo = {
  title: 'Privacy & Terms — The ADHD Indian',
  description: 'Privacy policy and terms for The ADHD Indian.',
  canonical: '/privacy',
  openGraph: {
    title: 'Privacy & Terms — The ADHD Indian',
    description: 'Privacy policy and terms for The ADHD Indian.',
    url: '/privacy',
    image: '/logo/adhd-logo-static.png'
  }
};

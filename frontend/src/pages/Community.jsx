import { UnderConstruction } from '../components/UnderConstruction';

export function Community() {
  return <UnderConstruction pageName="Community" />;
}

Community.seo = {
  title: 'Community — The ADHD Indian',
  description: 'Join the ADHD community in India — share experiences, find support, and connect with peers.',
  canonical: '/community',
  openGraph: {
    title: 'Community — The ADHD Indian',
    description: 'Connect with others who understand your ADHD journey.',
    url: '/community',
    image: '/logo/adhd-logo-static.png'
  }
};

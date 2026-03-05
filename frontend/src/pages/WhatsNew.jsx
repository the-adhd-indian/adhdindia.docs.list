import { UnderConstruction } from '../components/UnderConstruction';

export function WhatsNew() {
  return <UnderConstruction pageName="What's New" />;
}

WhatsNew.seo = {
  title: "What's New — The ADHD Indian",
  description: 'Updates, releases and community news from The ADHD Indian.',
  canonical: '/whats-new',
  openGraph: {
    title: "What's New — The ADHD Indian",
    description: 'Latest updates and news from the community.',
    url: '/whats-new',
    image: '/logo/adhd-logo-static.png'
  }
};

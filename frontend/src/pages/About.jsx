import { UnderConstruction } from '../components/UnderConstruction';

export function About() {
  return <UnderConstruction pageName="About Us" />;
}

About.seo = {
  title: 'About — The ADHD Indian',
  description: 'Learn about The ADHD Indian — our mission, team, and why we built this community-driven directory.',
  canonical: '/about',
  openGraph: {
    title: 'About — The ADHD Indian',
    description: 'Our mission and background.',
    url: '/about',
    image: '/logo/adhd-logo-static.png'
  }
};

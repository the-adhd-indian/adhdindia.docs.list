import { UnderConstruction } from '../components/UnderConstruction';

export function Blog() {
  return <UnderConstruction pageName="ADHD Blog" />;
}

Blog.seo = {
  title: 'ADHD Blog — The ADHD Indian',
  description: 'Articles, tips and lived-experience pieces from the ADHD community in India.',
  canonical: '/blog',
  openGraph: {
    title: 'ADHD Blog — The ADHD Indian',
    description: 'Read articles and community stories about ADHD.',
    url: '/blog',
    image: '/logo/adhd-logo-static.png'
  }
};

import { UnderConstruction } from '../components/UnderConstruction';

export function Contact() {
  return <UnderConstruction pageName="Contact Us" />;
}

Contact.seo = {
  title: 'Contact — The ADHD Indian',
  description: 'Contact The ADHD Indian for feedback, partnership or support. We would love to hear from you.',
  canonical: '/contact',
  openGraph: {
    title: 'Contact — The ADHD Indian',
    description: 'Get in touch with The ADHD Indian team.',
    url: '/contact',
    image: '/logo/adhd-logo-static.png'
  }
};

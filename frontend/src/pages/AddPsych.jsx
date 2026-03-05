import { UnderConstruction } from '../components/UnderConstruction';

export function AddPsych() {
  return <UnderConstruction pageName="Add Your Psych" />;
}

AddPsych.seo = {
  title: 'Add Your Psych — The ADHD Indian',
  description: 'Add an ADHD-friendly psychologist or therapist to our directory so others can find and review them.',
  canonical: '/add-psych',
  openGraph: {
    title: 'Add Your Psych — The ADHD Indian',
    description: 'Contribute an ADHD-friendly practitioner to our community-vetted directory.',
    url: '/add-psych',
    image: '/logo/adhd-logo-static.png'
  }
};

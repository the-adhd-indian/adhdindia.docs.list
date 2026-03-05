import React from 'react';
import Layout from './Layout';

export function RouteWithLayout({ Component }) {
  const seo = Component?.seo || {};
  if (process.env.NODE_ENV !== 'production') {
    if (!Component?.seo) {
      // eslint-disable-next-line no-console
      console.warn(`[SEO] Page component ${Component?.name || 'Unknown'} is missing static 'seo' metadata. Add Component.seo = { title, description, canonical, openGraph }`);
    }
  }
  return (
    <Layout seo={seo}>
      <Component />
    </Layout>
  );
}

export default RouteWithLayout;

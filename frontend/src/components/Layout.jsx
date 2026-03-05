import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import SEO from './SEO';

export function Layout({ seo = {}, children }) {
  return (
    <>
      {seo && Object.keys(seo).length > 0 && <SEO {...seo} />}
      <Header />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
}

export default Layout;

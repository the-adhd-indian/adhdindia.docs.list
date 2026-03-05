import { useEffect } from 'react';

function upsertMeta(nameOrProperty, value, isProperty = false) {
  if (!value) return;
  const selector = isProperty ? `meta[property="${nameOrProperty}"]` : `meta[name="${nameOrProperty}"]`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    if (isProperty) el.setAttribute('property', nameOrProperty);
    else el.setAttribute('name', nameOrProperty);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function SEO({ title, description, canonical, openGraph = {}, structuredData = null }) {
  useEffect(() => {
    if (title) document.title = title;

    upsertMeta('description', description || '');
    if (canonical) {
      let link = document.querySelector("link[rel='canonical']");
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        document.head.appendChild(link);
      }
      link.setAttribute('href', canonical);
    }

    // OpenGraph
    upsertMeta('og:title', openGraph.title || title, true);
    upsertMeta('og:description', openGraph.description || description, true);
    upsertMeta('og:type', openGraph.type || 'website', true);
    if (openGraph.url) upsertMeta('og:url', openGraph.url, true);
    if (openGraph.image) upsertMeta('og:image', openGraph.image, true);

    // Twitter
    upsertMeta('twitter:card', openGraph.image ? 'summary_large_image' : 'summary');
    upsertMeta('twitter:title', openGraph.title || title);
    upsertMeta('twitter:description', openGraph.description || description);
    if (openGraph.image) upsertMeta('twitter:image', openGraph.image);

    // Structured data
    let sdEl = null;
    if (structuredData) {
      sdEl = document.getElementById('structured-data-jsonld');
      if (!sdEl) {
        sdEl = document.createElement('script');
        sdEl.type = 'application/ld+json';
        sdEl.id = 'structured-data-jsonld';
        document.head.appendChild(sdEl);
      }
      sdEl.textContent = JSON.stringify(structuredData);
    } else {
      const existing = document.getElementById('structured-data-jsonld');
      if (existing) existing.remove();
    }

    return () => {
      // noop: keep meta tags persistent across SPA navigation (useful for crawlers that render JS)
    };
  }, [title, description, canonical, openGraph, structuredData]);

  return null;
}

export default SEO;

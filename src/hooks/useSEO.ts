import { useEffect } from 'react';
import { SEO_PAGE_REGISTRY, PageSEOMetadata } from '../data/seoData';
import { announceToScreenReader } from '../components/ScreenReaderAnnouncer';

/**
 * Custom hook to dynamically manage SEO, OpenGraph, Canonical URLs, and Screen Reader Announcements
 * based on current clinical activeTab / route.
 */
export function useSEO(activeTab: string) {
  useEffect(() => {
    const meta: PageSEOMetadata = SEO_PAGE_REGISTRY[activeTab] || SEO_PAGE_REGISTRY.home;

    // 1. Update Document Title
    document.title = meta.title;

    // 2. Update Meta Description
    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    descTag.setAttribute('content', meta.description);

    // 3. Update Meta Keywords
    let keywordsTag = document.querySelector('meta[name="keywords"]');
    if (!keywordsTag) {
      keywordsTag = document.createElement('meta');
      keywordsTag.setAttribute('name', 'keywords');
      document.head.appendChild(keywordsTag);
    }
    keywordsTag.setAttribute('content', meta.keywords);

    // 4. Update Canonical Link
    const baseUrl = 'https://www.precizonpo.in';
    const fullCanonical = `${baseUrl}${meta.canonicalPath === '/' ? '' : meta.canonicalPath}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', fullCanonical);

    // 5. Update OpenGraph Tags
    const updateOrCreateMeta = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('property', property);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    updateOrCreateMeta('og:title', meta.title);
    updateOrCreateMeta('og:description', meta.description);
    updateOrCreateMeta('og:url', fullCanonical);
    updateOrCreateMeta('og:type', meta.ogType);

    // 6. Update Twitter Cards
    const updateOrCreateTwitterMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    updateOrCreateTwitterMeta('twitter:title', meta.title);
    updateOrCreateTwitterMeta('twitter:description', meta.description);

    // 7. Screen Reader announcement of page view change (WCAG 2.4.2)
    announceToScreenReader(`Navigated to ${meta.title.split('|')[0].trim()}`, 'polite');

  }, [activeTab]);
}

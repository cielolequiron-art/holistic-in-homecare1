import React, { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  ogTitle,
  ogDescription,
  ogImage = 'https://www.holisticinhomecare.com.au/wp-content/uploads/2025/03/HIHC_logo_wtag-lrg-1-768x283.png',
}) => {
  useEffect(() => {
    document.title = title;
    
    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // Update Open Graph tags
    let ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (!ogTitleTag) {
      ogTitleTag = document.createElement('meta');
      ogTitleTag.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitleTag);
    }
    ogTitleTag.setAttribute('content', ogTitle || title);

    let ogDescTag = document.querySelector('meta[property="og:description"]');
    if (!ogDescTag) {
      ogDescTag = document.createElement('meta');
      ogDescTag.setAttribute('property', 'og:description');
      document.head.appendChild(ogDescTag);
    }
    ogDescTag.setAttribute('content', ogDescription || description);

    let ogImageTag = document.querySelector('meta[property="og:image"]');
    if (!ogImageTag) {
      ogImageTag = document.createElement('meta');
      ogImageTag.setAttribute('property', 'og:image');
      document.head.appendChild(ogImageTag);
    }
    ogImageTag.setAttribute('content', ogImage);

    let ogTypeTag = document.querySelector('meta[property="og:type"]');
    if (!ogTypeTag) {
      ogTypeTag = document.createElement('meta');
      ogTypeTag.setAttribute('property', 'og:type');
      document.head.appendChild(ogTypeTag);
    }
    ogTypeTag.setAttribute('content', 'website');

    // Update Twitter tags
    let twTitleTag = document.querySelector('meta[name="twitter:title"]');
    if (!twTitleTag) {
      twTitleTag = document.createElement('meta');
      twTitleTag.setAttribute('name', 'twitter:title');
      document.head.appendChild(twTitleTag);
    }
    twTitleTag.setAttribute('content', ogTitle || title);

    let twDescTag = document.querySelector('meta[name="twitter:description"]');
    if (!twDescTag) {
      twDescTag = document.createElement('meta');
      twDescTag.setAttribute('name', 'twitter:description');
      document.head.appendChild(twDescTag);
    }
    twDescTag.setAttribute('content', ogDescription || description);

    let twImageTag = document.querySelector('meta[name="twitter:image"]');
    if (!twImageTag) {
      twImageTag = document.createElement('meta');
      twImageTag.setAttribute('name', 'twitter:image');
      document.head.appendChild(twImageTag);
    }
    twImageTag.setAttribute('content', ogImage);

  }, [title, description, ogTitle, ogDescription, ogImage]);

  return null;
};


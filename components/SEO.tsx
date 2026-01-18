
import React, { useEffect } from 'react';
import { SEOMeta } from '../types';

interface Props {
  meta: SEOMeta;
}

const SEO: React.FC<Props> = ({ meta }) => {
  useEffect(() => {
    document.title = meta.title;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', meta.description);
    } else {
      const newMeta = document.createElement('meta');
      newMeta.name = 'description';
      newMeta.content = meta.description;
      document.head.appendChild(newMeta);
    }
  }, [meta]);

  return null;
};

export default SEO;

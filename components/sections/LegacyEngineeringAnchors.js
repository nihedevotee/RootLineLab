'use client';

import { useEffect } from 'react';
import { services } from '@/data/services';
import { softwareEngineering } from '@/data/site';

const serviceHashes = new Set(services.map(({ id }) => `#${id}`));

export default function LegacyEngineeringAnchors() {
  useEffect(() => {
    function forwardServiceHash() {
      const { hash, search } = window.location;
      if (hash === `#${softwareEngineering.id}`) {
        window.location.replace(`${softwareEngineering.href}${search}`);
      } else if (serviceHashes.has(hash)) {
        window.location.replace(`${softwareEngineering.href}${search}${hash}`);
      }
    }

    forwardServiceHash();
    window.addEventListener('hashchange', forwardServiceHash);
    return () => window.removeEventListener('hashchange', forwardServiceHash);
  }, []);

  return null;
}

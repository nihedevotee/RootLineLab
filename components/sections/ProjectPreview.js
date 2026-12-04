'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function ProjectPreview({ images }) {
  const [activeSrc, setActiveSrc] = useState(images[0].src);
  const image = images.find(({ src }) => src === activeSrc) ?? images[0];

  return (
    <figure className="project-preview">
      {images.length > 1 && (
        <div className="project-preview__controls" role="group" aria-label="Project screenshot views">
          {images.map(({ src, label }) => (
            <button
              type="button"
              key={src}
              aria-pressed={src === image.src}
              onClick={() => setActiveSrc(src)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="project-preview__image">
        <Image
          src={image.src}
          alt={image.alt}
          width={1272}
          height={716}
          sizes="(min-width: 1440px) 760px, (min-width: 900px) 57vw, calc(100vw - 72px)"
        />
      </div>
      <figcaption aria-live="polite">{image.caption}</figcaption>
    </figure>
  );
}

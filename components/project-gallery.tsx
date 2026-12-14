"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type ProjectGalleryProps = {
  title: string;
  images: string[];
};

export default function ProjectGallery({ title, images }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") setActiveIndex((current) => current === null ? null : (current + 1) % images.length);
      if (event.key === "ArrowLeft") setActiveIndex((current) => current === null ? null : (current - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, images.length]);

  return (
    <>
      <div className="project-gallery" aria-label={`${title} image gallery`}>
        {images.map((image, imageIndex) => (
          <figure className={`project-gallery-item project-gallery-item-${imageIndex + 1}`} key={image}>
            <button
              className="project-gallery-trigger"
              type="button"
              onClick={() => setActiveIndex(imageIndex)}
              aria-label={`View ${title} image ${imageIndex + 1} full screen`}
            >
              <Image
                src={image}
                alt={`${title}, project image ${imageIndex + 1}`}
                fill
                sizes={imageIndex === 0
                  ? "(max-width: 640px) 100vw, (max-width: 1000px) 100vw, 62vw"
                  : "(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 34vw"}
              />
              <span className="project-gallery-expand" aria-hidden="true">View image</span>
            </button>
            <figcaption>{String(imageIndex + 1).padStart(2, "0")}</figcaption>
          </figure>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image viewer`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
        >
          <button className="project-lightbox-close" type="button" onClick={() => setActiveIndex(null)} aria-label="Close full screen image"><span aria-hidden="true" className="project-lightbox-close-icon">×</span><span>Close</span></button>
          <button
            className="project-lightbox-nav project-lightbox-prev"
            type="button"
            onClick={() => setActiveIndex((activeIndex - 1 + images.length) % images.length)}
            aria-label="Previous image"
          >Previous</button>
          <div className="project-lightbox-image">
            <Image src={images[activeIndex]} alt={`${title}, project image ${activeIndex + 1}`} fill sizes="100vw" priority />
          </div>
          <button
            className="project-lightbox-nav project-lightbox-next"
            type="button"
            onClick={() => setActiveIndex((activeIndex + 1) % images.length)}
            aria-label="Next image"
          >Next</button>
          <p className="project-lightbox-count">{String(activeIndex + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}</p>
        </div>
      )}
    </>
  );
}

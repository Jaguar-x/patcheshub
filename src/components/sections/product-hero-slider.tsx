"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

const slides = [0, 1, 2] as const;

export function ProductHeroSlider({ image, label }: { image: ImageProps; label: string }) {
  const [active, setActive] = useState(0);

  function move(direction: number) {
    setActive((index) => (index + direction + slides.length) % slides.length);
  }

  return (
    <div
      className="pvc-photo product-hero-slider"
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div className="product-hero-slider-track" style={{ transform: `translateX(-${active * 100}%)` }}>
        {slides.map((index) => (
          <div className="product-hero-slider-slide" key={index} aria-hidden={active !== index}>
            <Image {...image} preload={index === 0 && image.preload} />
          </div>
        ))}
      </div>
      <div className="product-hero-slider-controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous slide">←</button>
        <span aria-live="polite" aria-atomic="true" aria-label={`Slide ${active + 1} of ${slides.length}`}>
          {active + 1} / {slides.length}
        </span>
        <button type="button" onClick={() => move(1)} aria-label="Next slide">→</button>
      </div>
    </div>
  );
}

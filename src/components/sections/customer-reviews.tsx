"use client";

import { useEffect, useRef, useState } from "react";
import { patchTypes } from "@/content/patch-types";
import { reviews, type ReviewProduct } from "@/content/reviews";
import styles from "./customer-reviews.module.css";

export function CustomerReviews({ product }: { product?: ReviewProduct }) {
  const productReviews = product
    ? reviews.filter((review) => review.product === product)
    : reviews;
  const count = productReviews.length;
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPlaying(!preference.matches);
    syncPreference();
    preference.addEventListener("change", syncPreference);
    function navigate(direction: number) {
    const slider = track.current;
    if (!slider || count < 2) return;
    const end = slider.scrollWidth - slider.clientWidth;
    const step = slider.children[1].getBoundingClientRect().left - slider.children[0].getBoundingClientRect().left;
    const next = direction > 0 && slider.scrollLeft >= end - 1 ? 0
      : direction < 0 && slider.scrollLeft <= 1 ? end
      : slider.scrollLeft + direction * step;
    slider.scrollTo({ left: next, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const slider = track.current;
    if (!playing || hovered || focused || !slider || count < 2) return;

    const timer = window.setInterval(() => {
      const end = slider.scrollWidth - slider.clientWidth;
      if (end <= 1) return;

      const step = slider.children[1].getBoundingClientRect().left
        - slider.children[0].getBoundingClientRect().left;
      const next = slider.scrollLeft >= end - 1 ? 0 : slider.scrollLeft + step;
      slider.scrollTo({ left: next, behavior: "smooth" });
    }, 6000);
    function navigate(direction: number) {
    const slider = track.current;
    if (!slider || count < 2) return;
    const end = slider.scrollWidth - slider.clientWidth;
    const step = slider.children[1].getBoundingClientRect().left - slider.children[0].getBoundingClientRect().left;
    const next = direction > 0 && slider.scrollLeft >= end - 1 ? 0
      : direction < 0 && slider.scrollLeft <= 1 ? end
      : slider.scrollLeft + direction * step;
    slider.scrollTo({ left: next, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return () => window.clearInterval(timer);
  }, [count, focused, hovered, playing]);

  function navigate(direction: number) {
    const slider = track.current;
    if (!slider || count < 2) return;
    const end = slider.scrollWidth - slider.clientWidth;
    const step = slider.children[1].getBoundingClientRect().left - slider.children[0].getBoundingClientRect().left;
    const next = direction > 0 && slider.scrollLeft >= end - 1 ? 0
      : direction < 0 && slider.scrollLeft <= 1 ? end
      : slider.scrollLeft + direction * step;
    slider.scrollTo({ left: next, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  return (
    <section id="reviews" className={`section-space ${styles.section}`} aria-labelledby="reviews-heading">
      <div className="page-container">
        <div className={styles.heading} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
          <h2 id="reviews-heading">Customer <span className="serif-word">reviews.</span></h2>
          {count > 1 && <div className={styles.controls}>
            <button type="button" aria-label="Previous review" onClick={() => navigate(-1)}>←</button>
            <button type="button" aria-label="Next review" onClick={() => navigate(1)}>→</button>
          </div>}
        </div>
        {count ? (
          <ul
            ref={track}
            className={styles.carousel}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            aria-label="Customer reviews"
          >
            {productReviews.map((review) => (
              <li key={review.id} className={styles.card}>
                <p className={styles.stars} role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                </p>
                <figure>
                  <blockquote>{review.quote}</blockquote>
                  <figcaption>
                    <strong>{review.author}</strong>
                    {review.sample && <span>Sample review · Fictional</span>}
                    {!product && <span>{patchTypes.find((patch) => patch.id === review.product)?.name}</span>}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.empty}>{product ? "No reviews for this patch type yet." : "No customer reviews yet."}</p>
        )}
      </div>
    </section>
  );
}

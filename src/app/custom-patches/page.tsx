import { QuotePopup } from "@/components/forms/quote-popup";
import type { Metadata } from "next";
import Image from "next/image";
import { ProductHeroSlider } from "@/components/sections/product-hero-slider";
import Link from "next/link";
import { FeaturedProducts } from "@/components/sections/featured-products";
import { ArrowIcon } from "@/components/ui/icons";
import { PatchOptionsAccordion } from "@/components/sections/patch-options-accordion";
import { QuoteIcon } from "@/components/ui/quote-icon";
import { pageMetadata } from "@/config/metadata";

import { ClientLogoSlider } from "@/components/sections/client-logo-slider";
import { WhyChoosePatchesHub } from "@/components/sections/why-choose-patcheshub";
import { PatchOrderProcess } from "@/components/sections/patch-order-process";
import { PatchPortfolioCarousel } from "@/components/sections/patch-portfolio-carousel";
import { PatchFaq } from "@/components/sections/patch-faq";
import { blogPosts } from "@/content/blog-posts";
import { patchTypes } from "@/content/patch-types";
import styles from "./collection.module.css";
const { title, description } = pageMetadata["/custom-patches"];
const origin = process.env.NEXT_PUBLIC_SITE_URL;
const url = origin ? new URL("/custom-patches", origin) : undefined;

export const metadata: Metadata = {
  title,
  description,
  ...(url && {
    alternates: { canonical: url },
    robots: { index: true, follow: true },
    openGraph: { title, description, url },
  }),
};

const applications = [
  ["Uniforms and workwear", "embroidered", "Give a team name or department emblem a raised thread finish that reads clearly on a sleeve."],
  ["Hats and apparel", "leather", "Frame a simple wordmark in tonal leather. Measure the front panel so the patch sits comfortably above the brim."],
  ["Bags and outdoor gear", "pvc", "Use molded relief for bold trail badges and pack emblems. Match the patch dimensions to the available loop panel."],
  ["Schools and teams", "chenille", "Give varsity initials and mascots a plush surface with room for broad strokes and open shapes."],
  ["Clubs and events", "woven", "Keep small lettering and fine lines readable on a lightweight badge for members or attendees."],
  ["Artist merchandise", "printed", "Carry shaded illustrations and full-color artwork onto jacket backs, totes, and collectible patches."],
] as const;

const guideIcons: Partial<Record<(typeof blogPosts)[number]["slug"], { kind: string; option?: string }>> = {
  "how-to-order": { kind: "design" },
  "choosing-a-patch-material": { kind: "design", option: "Woven" },
  "choosing-a-patch-backing": { kind: "attachment", option: "Hook-and-loop" },
};

const options = [
  ["Match the material to your artwork", "Choose embroidery for raised stitching, woven thread for small lettering, or print for gradients and shading. Molded PVC works well for bold shapes with distinct, raised color areas."],
  ["Measure the placement", "Measure the flat space where the patch will sit and leave room around seams, pockets, and zippers. Share the available width and height so the design can be checked at actual size."],
  ["Choose how the patch attaches", "Use sew-on for permanent placement or hook-and-loop if you need to swap patches. For iron-on, check that the garment can handle the application temperature."],
  ["Decide how to finish the edge", "A wrapped thread edge works well on circles, rectangles, and other simple outlines. A cut edge follows tight curves and irregular shapes. Molded PVC can include a raised rim in the design."],
] as const;

const questions = [
  ["Can I start with a sketch?", "Yes. Send your sketch, logo, or reference image and tell us where the patch will go. We can review the artwork at your intended size."],
  ["Can I order a single patch?", "Yes. Include your quantity in the quote request so we can price the material and setup for your run."],
  ["Which material suits small lettering?", "Fine woven thread suits compact lettering. Print is another option for very detailed artwork or shaded colors."],
  ["What determines the price?", "Size, material, backing, design complexity, and quantity all affect the quote. Include your delivery destination and deadline when requesting pricing."],
  ["Will I see my design before production?", "Yes. Check the dimensions, spelling, colors, border, and attachment on your digital proof and request any changes before approval."],
] as const;
export default function CustomPatchesPage() {
  return (
    <>
      <section className="pvc-hero patch-page-hero">
        <div className="page-container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Custom Patches</span>
          </nav>
          <div className="patch-page-grid pvc-hero-grid">
            <div>
              <h1>Custom patches</h1>
              <p className="pvc-intro">Turn your logo, illustration, or emblem into a patch for uniforms, hats, bags, or gear. Compare six materials to find the texture and level of detail that suit your artwork.</p>
              <div className="pvc-actions">
                <QuotePopup className="button button-red" href="/quote?product=patches">Get a patch quote <ArrowIcon /></QuotePopup>
                <a className="text-link" href="#featured-products">Compare patch types <ArrowIcon /></a>
              </div>
            </div>
            <ProductHeroSlider
              label="Custom patch photos"
              image={{
                src: "/assets/products/patches/sunrise-patch-concept.png",
                alt: "Navy, red, and cream embroidered sunrise patch",
                width: 1254,
                height: 1254,
                preload: true,
                sizes: "(max-width: 899px) 90vw, 45vw",
              }}
            />
          </div>
        </div>
      </section>
      <PatchOptionsAccordion
        title="Customize your patch"
        photo={{
          src: "/assets/products/patches/embroidered-lifestyle.webp",
          alt: "Round embroidered patch with cream lettering on a navy work jacket",
          caption: "Embroidered patch on a work jacket",
        }}
        options={options}
      />
      <ClientLogoSlider />
      <FeaturedProducts collectionPage />
      <section className="section-space">
        <div className={`page-container ${styles.callout}`}>
          <div><h2>How do I get patches made?</h2><p>Start with the artwork and the item it will go on. A photo of the placement, your preferred size, and the number you need give us enough to prepare a quote.</p><QuotePopup href="/quote?product=patches" className="button button-red">Get a patch quote <ArrowIcon /></QuotePopup></div>
          <Image src="/assets/products/patches/pvc-patch-backpack.png" alt="Molded patch mounted on a backpack" width={700} height={500} />
        </div>
      </section>
      <WhyChoosePatchesHub />
      <section className="section-space patch-showcase">
        <div className="page-container">
          <h2>Custom patches by use</h2>
          <p className="pvc-section-intro">A custom patch is a separate emblem made from your artwork and attached to clothing or gear. Its placement helps determine the right material, size, and backing.</p>
          <div className={`${styles.cards} ${styles.useGrid}`}>
            {applications.map(([title, material, copy]) => (
              <article key={title} className={`patch-glass-card ${styles.card}`}>
                <Image className={styles.thumbnail} src={`/assets/products/patches/${material}-lifestyle.webp`} alt="" width={600} height={380} sizes="(max-width: 579px) 90vw, (max-width: 899px) 45vw, 30vw" />
                <h3>{title}</h3><p>{copy}</p>
                <Link className="text-link" href={`/custom-patches/${material}-patch`}>Explore {material === "pvc" ? "PVC" : material} patches <ArrowIcon /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <PatchOrderProcess name="patches" quoteUrl="/quote?product=patches" />
      <section className="section-space patch-showcase">
        <div className="page-container">
          <h2>Patchmaking guides</h2>
          <div className={styles.cards}>
            {blogPosts.map(post => {
              const icon = guideIcons[post.slug];
              if (!icon) return null;

              return (
                <article className={`patch-glass-card ${styles.card}`} key={post.slug}>
                  <span className={styles.guideIcon}><QuoteIcon {...icon} /></span>
                  <h3>{post.title}</h3>
                  <p>{post.description}</p>
                  <Link className="text-link" href={`/blog/${post.slug}`}>Read {post.title.toLowerCase()} <ArrowIcon /></Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className={`page-container ${styles.callout}`}>
          <div><h2>How much will my patches cost?</h2><p>A small woven label and a large molded emblem have different production costs. Share your design, dimensions, and quantity for pricing specific to your order.</p><QuotePopup href="/quote?product=patches" className="button button-red">Price my patches <ArrowIcon /></QuotePopup></div>
          <Image src="/assets/products/patches/pvc-patch-collection.png" alt="Selection of molded patch designs" width={700} height={500} />
        </div>
      </section>
      <PatchFaq name="Custom patches" questions={questions} />
      <section className="section-space patch-showcase patch-showcase-portfolio">
        <div className="page-container"><h2 id="patch-gallery">Patch inspiration gallery</h2>
          <PatchPortfolioCarousel labelId="patch-gallery" slides={patchTypes.map(type => ({
            title: type.name, description: type.tip,
            image: { src: `/assets/patch-collection/${type.id}-sample.webp`, alt: type.finish, width: 900, height: 900 },
          }))} />
        </div>
      </section>
      <section className={`section-space ${styles.closingSection}`} aria-labelledby="patch-quote-heading">
        <div className={`page-container ${styles.closingBanner}`}>
          <div className={styles.closingCopy}>
            <h2 id="patch-quote-heading">Make your next custom patch</h2>
            <p>Send your artwork or tell us what you have in mind. We’ll help you choose a material and backing and price it for the quantity you need.</p>
            <QuotePopup href="/quote?product=patches" className="button button-red">Get a custom patch quote <ArrowIcon /></QuotePopup>
          </div>
          <Image
            className={styles.closingPhoto}
            src="/assets/products/patches/pvc-patch-relief.png"
            alt="Close-up of a custom mountain shield patch with raised coral and cream details"
            width={1536}
            height={1024}
            sizes="(max-width: 740px) 90vw, 46vw"
          />
        </div>
      </section>
    </>
  );
}



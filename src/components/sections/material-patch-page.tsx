import { PatchOptionsAccordion } from "@/components/sections/patch-options-accordion";
import { patchSearch } from "@/content/patch-search";
import { QuotePopup } from "@/components/forms/quote-popup";
import { PatchPhotoPrint } from "@/components/sections/patch-photo-print";
import { CustomerReviews } from "@/components/sections/customer-reviews";
import { RelatedPatchTypes } from "@/components/sections/related-patch-types";
import { WhyChoosePatchesHub } from "@/components/sections/why-choose-patcheshub";
import { PatchBuyingGuide } from "@/components/sections/patch-buying-guide";
import { PatchPlanning } from "@/components/sections/patch-planning";
import { PatchFaq } from "@/components/sections/patch-faq";
import { PatchOrderProcess } from "@/components/sections/patch-order-process";
import { PatchBenefits, PatchPortfolio } from "@/components/sections/patch-showcase";
import { ProductHeroSlider } from "@/components/sections/product-hero-slider";
import Link from "next/link";
import { patchTypes } from "@/content/patch-types";
import { patchDesigns } from "@/content/patch-designs";
import { ArrowIcon } from "@/components/ui/icons";

type Patch = Exclude<(typeof patchTypes)[number], { id: "pvc" }>;

const heroAlt: Record<Patch["id"], string> = {
  embroidered: "Three embroidered patches with raised stitching: a pine tree, sunrise, and kingfisher",
  woven: "Three fine-woven patches on lavender: a botanical rectangle, round lighthouse, and die-cut moth",
  chenille: "Three plush chenille patches: a varsity letter A, round star, and green paw print",
  leather: "Three leather patches showing mountain, oak leaf, and wave designs in tan, brown, and black",
  printed: "Three full-color printed patches featuring a sunset, vintage race car, and cut-to-shape wildflowers",
};

export function MaterialPatchPage({ patch }: { patch: Patch }) {
  const design = patchDesigns[patch.id];
  const quoteUrl = `/quote?product=patches&style=${patch.id}`;

  return (
    <>
      <section className="pvc-hero">
        <div className="page-container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/#patches">Patches</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{patch.name}</span>
          </nav>
          <div className="patch-page-grid pvc-hero-grid">
            <div>
              <p className="eyebrow"><span className="tiny-square" /> {patch.finish}</p>
              <h1>Custom {patch.name.toLowerCase()}.</h1>
              <p className="pvc-intro">{patch.description}</p>
              <div className="pvc-actions">
                <QuotePopup className="button button-red" href={quoteUrl}>Get a quote <ArrowIcon /></QuotePopup>
              </div>
            </div>
            <ProductHeroSlider
              label={`${patch.name} photos`}
              image={{
                src: `/assets/products/patches/${patch.id}-patches-hero.webp`,
                alt: heroAlt[patch.id],
                width: 1254,
                height: 1254,
                preload: true,
                sizes: "(max-width: 699px) 90vw, 52vw",
              }}
            />
          </div>
        </div>
      </section>
      <PatchOptionsAccordion
        id="design-options"
        title={design.heading}
        intro={patch.tip}
        photo={{
          src: `/assets/products/patches/${patch.id}-lifestyle.webp`,
          alt: patchSearch[patch.id].photoAlt,
          caption: `${patch.name} in use`,
        }}
        options={design.options}
      />
      <div className="pvc-benefits"><div className="page-container"><span>No minimum order quantity</span><span>Design assistance</span><span>Proof revisions</span></div></div>

      <PatchBenefits id={patch.id} name={patch.name} />

      <PatchPhotoPrint id={patch.id} />

      <RelatedPatchTypes current={patch.id} />

      <PatchPlanning id={patch.id} />
      <PatchBuyingGuide id={patch.id} />

      <PatchPortfolio id={patch.id} name={patch.name} />

      <PatchOrderProcess name={patch.name} quoteUrl={quoteUrl} />

      <WhyChoosePatchesHub />

      <CustomerReviews product={patch.id} />
      <PatchFaq name={patch.name} questions={[
        [design.question, design.answer],
        ["Do I need finished artwork?", "You can start with a sketch or description. We offer design assistance and proof revisions before production."],
        ["What affects the price?", "Your quote depends on the patch size, quantity, artwork, and attachment. Share those details and any deadline when you request a quote."],
        ["Can I review a proof before production?", "Yes. Check the layout, lettering, and shape at the intended size and request any revisions before you approve it."],
      ]} />

      <section className="pvc-quote">
        <div className="page-container patch-page-grid pvc-editorial">
          <div><h2>Have a patch in mind?</h2><p>Tell us what you’re making and where the patch will go.</p></div>
          <QuotePopup className="button button-red" href={quoteUrl}>Get a quote <ArrowIcon /></QuotePopup>
        </div>
      </section>
    </>
  );
}

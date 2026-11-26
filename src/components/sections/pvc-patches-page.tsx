import { QuotePopup } from "@/components/forms/quote-popup";
import { PatchPhotoPrint } from "@/components/sections/patch-photo-print";
import { CustomerReviews } from "@/components/sections/customer-reviews";
import { RelatedPatchTypes } from "@/components/sections/related-patch-types";
import { WhyChoosePatchesHub } from "@/components/sections/why-choose-patcheshub";
import { PatchBuyingGuide } from "@/components/sections/patch-buying-guide";
import { PatchPlanning } from "@/components/sections/patch-planning";
import { PatchFaq } from "@/components/sections/patch-faq";
import { PatchOrderProcess } from "@/components/sections/patch-order-process";
import { PatchPortfolioCarousel } from "@/components/sections/patch-portfolio-carousel";
import { PatchBenefits } from "@/components/sections/patch-showcase";
import Image from "next/image";
import Link from "next/link";
import { ArrowIcon } from "@/components/ui/icons";


const quoteUrl = "/quote?product=patches&style=pvc";
const assetPath = "/assets/products/patches";
const faqs = [
  ["What are PVC patches made of?", "PVC patches are made from flexible polyvinyl chloride molded into a shape. Raised areas and recessed channels give logos and lettering a distinct outline."],
  ["What is the difference between 2D and 3D PVC patches?", "A 2D design uses flat surfaces at different heights, like steps. A 3D design uses rounded or sculpted surfaces for a more dimensional effect. Bold lettering often works well in 2D, while a mascot may benefit from sculpted detail."],
  ["Can PVC patches have hook-and-loop backing?", "Hook-and-loop is useful when you want to swap patches on compatible gear. Tell us what the patch will attach to so we can review the backing with you."],
  ["What affects the price of custom PVC patches?", "Size, quantity, artwork complexity, and backing all help define the project. Include those details in your quote request, along with any deadline you are working toward."],
  ["Do I need finished artwork or a minimum order?", "There is no minimum order quantity. You can start with a logo, a sketch, or a description. We offer design assistance and proof revisions so you can review the artwork before production."],
  ["How do I choose the right patch size?", "Measure the area where the patch will sit, including room around seams and zippers. If your design includes small lettering, share both the artwork and your target dimensions so we can review readability."],
  ["Can I use gradients or very fine lettering?", "Molded PVC works best with distinct color areas and clear outlines. If smooth gradients or photographic details are central to your artwork, a printed patch may suit it better."],
  ["Can I review a proof before production?", "Yes. Review the proof for layout, shape, lettering, and color placement. If something needs adjusting, request a revision before approving the design."],
  ["What should I include if I have a deadline?", "Include the date you need the patches in hand and your delivery destination in your inquiry. We can review timing alongside the design and order details."],
] as const;

const orderSteps = [
  ["Share your idea", "Tell us what you’re making and where the patch will go. Include a logo, sketch, or description, plus your estimated size and quantity."],
  ["Review your options", "We’ll work through the shape, molded relief, colors, and backing with you. Share any deadline so it can be considered in your quote."],
  ["Approve your proof", "Check the layout, lettering, and color placement. Ask for revisions where needed and approve the design once it’s ready."],
  ["Move into production", "Once the proof and order details are agreed, the approved design guides production of your custom PVC patches."],
] as const;

const portfolio = [
  { file: "pvc/Alder Trail Mountain Shield Patch-3.png", title: "Alder Trail", description: "A forest-green mountain shield on a canvas pack.", alt: "Alder Trail PVC shield with a mountain and orange sun" },
  { file: "pvc/APEX 47 Motorsport Patch on Tool Roll-5.png", title: "Apex 47", description: "Cream lettering and red racing stripes on a mechanic’s tool roll.", alt: "Black Apex 47 motorsport patch beside socket wrenches" },
  { file: "pvc/Breakwater Wave Longboard Patch-4.png", title: "Breakwater", description: "A cut-to-shape wave curls around a yellow longboard.", alt: "Teal wave and longboard PVC patch on a surfboard" },
  { file: "pvc/Crag Club Mountain Goat Rubber Patch-2.png", title: "Crag Club", description: "The patch edge follows the mountain goat’s horns and rocky perch.", alt: "Ochre mountain goat patch with raised Crag Club lettering" },
  { file: "pvc/Kiln Coffee Moka Pot Patch-7.png", title: "Kiln Coffee", description: "A moka pot sits inside a terracotta arch on a café apron.", alt: "Kiln Coffee PVC apron patch with a cream moka pot" },
  { file: "pvc/Olive emperor moth field patch-8.png", title: "Emperor moth", description: "Amber and cream wing markings stand out against an olive field patch.", alt: "Round olive PVC patch with an emperor moth on a field pouch" },
  { file: "pvc/Rivet Works Anvil Patch Sample-1.png", title: "Rivet Works", description: "A raised anvil and two orange sparks fill a blue hexagon.", alt: "Blue Rivet Works PVC anvil badge on a wooden workbench" },
  { file: "pvc/Tide Survey heron dock patch-6.png", title: "Tide Survey", description: "A pale blue heron stands in molded ripples on a navy oval.", alt: "Tide Survey heron patch resting on weathered dock timber" },
  { file: "pvc-patch-collection.png", title: "Outdoor badge series", description: "Compare round, triangular, and shield outlines for a coordinated set. A shared color palette ties the badges together.", alt: "Round, triangular, and shield-shaped outdoor patch concepts" },
  { file: "pvc-patch-relief.png", title: "Layered mountain shield", description: "Raised coral and cream details separate the mountain artwork from the navy base.", alt: "Navy shield patch concept with raised coral and cream artwork" },
  { file: "pvc-patch-backpack.png", title: "Backpack emblem", description: "See how the shield fits on an outdoor pack panel and reads against olive fabric.", alt: "Red and navy mountain patch concept on an olive backpack" },
] as const;

export function PvcPatchesPage() {
  return (
    <>
      <section className="pvc-hero">
        <div className="page-container">
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/#patches">Patches</Link><span aria-hidden="true">/</span>
            <span aria-current="page">PVC patches</span>
          </nav>
          <div className="patch-page-grid pvc-hero-grid">
            <div>
              <p className="eyebrow"><span className="tiny-square" /> Molded rubber patches</p>
              <h1>Custom PVC<br />patches.</h1>
              <p className="pvc-intro">Turn your logo into a flexible rubber patch with crisp outlines, bold colors, and raised details you can feel. Made for bags, uniforms, outdoor gear, and brand merchandise.</p>
              <div className="pvc-actions">
                <QuotePopup className="button button-red" href={quoteUrl}>Get a PVC patch quote <ArrowIcon /></QuotePopup>
              </div>
            </div>
            <figure className="pvc-photo">
              <Image
                src={`${assetPath}/pvc-patches-hero.webp`}
                alt="Three molded PVC patches showing a sculpted mountain goat, round compass, and rectangular trail design"
                width={1254}
                height={1254}
                preload
                sizes="(max-width: 699px) 90vw, 52vw"
              />
            </figure>
          </div>
        </div>
      </section>
      <div className="pvc-benefits"><div className="page-container"><span>No minimum order quantity</span><span>Design assistance</span><span>Proof revisions</span></div></div>

      <PatchBenefits id="pvc" name="PVC patches" />

      <PatchPhotoPrint id="pvc" />

      <section id="pvc-design" className="section-space patch-design-section">
        <div className="page-container patch-page-grid pvc-editorial">
          <figure className="pvc-photo">
            <Image src={`${assetPath}/pvc-patch-relief.png`} alt="Close-up of raised coral and cream details molded into a navy PVC shield patch concept" width={1536} height={1024} sizes="(max-width: 699px) 90vw, 48vw" />
          </figure>
          <div>
            <p className="eyebrow">Design options</p>
            <h2>Build depth into your design.</h2>
            <p>A mold gives PVC rubber patches their shape and relief. Separate color areas help simple logos, bold lettering, and emblems stay easy to read.</p>
            <dl className="pvc-specs">
              <div><dt>2D or 3D relief</dt><dd>Use flat levels for graphic artwork or ask about rounded detail for a sculpted look.</dd></div>
              <div><dt>Shape and size</dt><dd>Choose a circle, shield, or an outline that follows your artwork. Measure the surface where the patch will go.</dd></div>
              <div><dt>Backing</dt><dd>Tell us whether you need a removable patch for a loop panel or a permanent attachment. We can discuss what fits your project.</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <RelatedPatchTypes current="pvc" />

      <PatchPlanning id="pvc" />
      <PatchBuyingGuide id="pvc" />

      <section className="section-space pvc-portfolio" id="pvc-portfolio" aria-labelledby="pvc-portfolio-title">
        <div className="page-container">
          <p className="eyebrow">Design portfolio</p>
          <h2 id="pvc-portfolio-title">PVC patch concepts</h2>
          <p className="pvc-section-intro">Explore molded lettering, raised emblems, and custom shapes for workwear, outdoor gear, and brand merchandise.</p>
          <PatchPortfolioCarousel labelId="pvc-portfolio-title" slides={portfolio.map(({ file, title, description, alt }) => ({
            title,
            description,
            image: file.startsWith("pvc/")
              ? { src: `${assetPath}/${file}`, alt, width: 1254, height: 1254 }
              : { src: `${assetPath}/${file}`, alt, width: 1536, height: 1024 },
          }))} />
        </div>
      </section>

      <PatchOrderProcess name="PVC patches" quoteUrl={quoteUrl} steps={orderSteps} sectionId="pvc-order" />

      <WhyChoosePatchesHub />

      <CustomerReviews product="pvc" />
      <PatchFaq name="PVC patches" questions={faqs} />

      <section className="pvc-quote">
        <div className="page-container patch-page-grid pvc-editorial">
          <div>
            <p className="eyebrow">Start your project</p>
            <h2>Have a patch in mind?</h2>
            <p>Share your artwork or describe the idea. Include the size, quantity, where it will go, and your deadline if you have one.</p>
          </div>
          <QuotePopup className="button button-red" href={quoteUrl}>Get a PVC patch quote <ArrowIcon /></QuotePopup>
        </div>
      </section>
    </>
  );
}

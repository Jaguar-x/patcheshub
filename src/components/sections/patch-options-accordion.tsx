import Image from "next/image";
import { PatchCardIcon } from "@/components/ui/patch-card-icon";

type Props = {
  id?: string;
  title: string;
  intro?: string;
  photo: { src: string; alt: string; caption: string };
  options: readonly (readonly [title: string, copy: string])[];
};

const icons = ["layers", "badge", "box", "pencil"] as const;

export function PatchOptionsAccordion({ id = "patch-options", title, intro, photo, options }: Props) {
  const headingId = `${id}-title`;

  return (
    <section id={id} className="section-space pin-use" aria-labelledby={headingId}>
      <div className="page-container pin-use-layout">
        <div>
          <h2 id={headingId}>{title}</h2>
          {intro && <p className="pvc-section-intro">{intro}</p>}
          <figure className="pvc-photo keychain-feature-photo product-accordion-photo">
            <Image src={photo.src} alt={photo.alt} width={1200} height={800} sizes="(max-width: 699px) 90vw, 42vw" />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        </div>
        <div className="patch-faq-list product-accordion">
          {options.map(([label, copy], index) => (
            <details className="patch-glass-card patch-faq-card" name={id} key={label} open={index === 0}>
              <summary>
                <span className="product-accordion-label"><PatchCardIcon kind={icons[index % icons.length]} /><span>{label}</span></span>
                <span className="patch-faq-toggle" aria-hidden="true" />
              </summary>
              <p>{copy}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

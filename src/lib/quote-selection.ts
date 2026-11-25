import { productCategories } from "@/content/products";
import { quoteChoices } from "@/content/quote";

export function quoteSelection(product: string | null | undefined, style: string | null | undefined) {
  const initialProduct = productCategories.find(({ slug }) => slug === product)?.slug;
  const patchStyles: Record<string, string> = {
    pvc: "PVC", embroidered: "Embroidered", woven: "Woven", chenille: "Chenille",
    printed: "Sublimated", leather: "Leather",
  };
  const requestedStyle = initialProduct === "keychains" && style === "pvc"
    ? "PVC / Rubber"
    : style && Object.hasOwn(patchStyles, style) ? patchStyles[style] : undefined;
  const initialMaterial = initialProduct && requestedStyle &&
    quoteChoices(initialProduct, "").find(({ key }) => key === "material")?.options.includes(requestedStyle)
    ? requestedStyle : undefined;
  return { initialProduct, initialMaterial };
}

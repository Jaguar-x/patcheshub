export const blogPosts = [
  {
    slug: "how-to-order",
    title: "How to order custom patches",
    description: "From your first idea to approving your proof, here’s what to expect when you order custom patches.",
    image: "/assets/editorial/make-your-mark-collection.png",
    sections: [
      { title: "Decide what you need", body: "Think about where the patch will go, how wide it should be, and how many you need. If you have a delivery deadline, include it in your request." },
      { title: "Send your artwork and request a quote", body: "Share your logo, sketch, or reference image along with your preferred material and backing. If you’re unsure about either, tell us what the patch will be used for so we can discuss the options." },
      { title: "Review your proof", body: "Check the spelling, colors, dimensions, and placement against your artwork. If you need a change, ask for it before approving the proof for production." },
    ],
  },
  {
    slug: "choosing-a-patch-material",
    title: "Choosing a patch material",
    description: "Compare embroidered, woven, printed, and PVC patches for your design.",
    image: "/assets/products/patches/woven-lifestyle.webp",
    sections: [
      { title: "Embroidered and woven", body: "Embroidery gives bold shapes and lettering a raised thread texture. Woven patches use finer threads on a flatter surface, which can help preserve small lettering and thin lines." },
      { title: "Printed and PVC", body: "Printing is a good fit for gradients and photographic artwork. Molded PVC suits designs with distinct color areas and raised details, especially for gear that gets wet." },
    ],
  },
  {
    slug: "choosing-a-patch-backing",
    title: "Choosing a patch backing",
    description: "Find a backing that suits your garment, bag, or gear.",
    image: "/assets/products/patches/pvc-lifestyle.webp",
    sections: [
      { title: "Sew-on and iron-on", body: "Sew-on backing lets you stitch the patch directly to a garment or bag. Iron-on backing uses heat to bond to compatible fabric. Check the garment’s care label before applying heat." },
      { title: "Hook-and-loop", body: "Choose hook-and-loop if you plan to swap patches. The patch attaches to a matching loop panel, so check the panel’s size before choosing your patch dimensions." },
    ],
  },
] as const;

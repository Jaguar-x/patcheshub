import { site } from "@/config/site";

// Edit titles and descriptions by URL. The title template adds the site name to inner pages.
export const titleTemplate = `%s | ${site.name}`;

const homeMetadata = {
  title: `${site.name} - Make your mark.`,
  description: "Custom patches, pins, coins, and keychains for your next idea. No minimum order quantity, with design assistance and proof revisions.",
};

export const pageMetadata = {
  "/": homeMetadata,
  "/custom-patches": {
    title: "Custom Patches in Six Materials",
    description: "Compare embroidered, woven, PVC, leather, chenille, and printed patches. Find the right finish for your design and request a quote with no minimum order.",
  },
  "/coins": {
    title: "Custom Challenge Coins & Commemorative Coins",
    description: "Design custom coins with enamel, printed, or die-struck artwork. Compare coin shapes, one- and two-sided designs, plating, and seven edge styles.",
  },
  "/pins": {
    title: "Custom Lapel Pins & Enamel Pins",
    description: "Design custom lapel pins with enamel, printed, die-struck, 3D, and cut-out styles. Compare pin backings, prepare artwork, and request a quote with no minimum order.",
  },
  "/custom-patches/pvc-patch": {
    title: "Custom PVC Patches & Molded Rubber Patches",
    description: "Create custom PVC rubber patches for backpacks, uniforms, and outdoor gear. Compare 2D and 3D relief, plan the backing, and request a quote with no minimum.",
  },
  "/custom-patches/embroidered-patch": {
    title: "Custom Embroidered Patches for Uniforms & Jackets",
    description: "Design custom embroidered patches for uniforms, jackets, and club badges. Explore stitch coverage, shape, and backing. Request a quote with no minimum.",
  },
  "/custom-patches/woven-patch": {
    title: "Custom Woven Patches for Logos & Apparel",
    description: "Create custom woven patches for apparel branding and small badges. Explore fine lettering, flat thread texture, and design options with no minimum order.",
  },
  "/custom-patches/chenille-patch": {
    title: "Custom Chenille Patches & Varsity Letters",
    description: "Design custom chenille patches, varsity letters, and plush mascot emblems for jackets. Compare outlines and placement, then request a quote with no minimum.",
  },
  "/custom-patches/leather-patch": {
    title: "Custom Leather Patches for Hats, Bags & Denim",
    description: "Create custom leather patches for hats, denim, and bags. Plan logo contrast, size, and placement, then request a quote with no minimum order.",
  },
  "/custom-patches/printed-patch": {
    title: "Custom Printed Patches for Photos & Full-Color Art",
    description: "Turn photos, gradients, and illustrations into custom printed patches. Explore image resolution, cropping, and placement. No minimum order quantity.",
  },
  "/keychains/pvc": {
    title: "Custom PVC Keychains & Molded Rubber Keyrings",
    description: "Create custom PVC rubber keychains with molded logos, raised details, and custom shapes. Compare relief and ring placement, then request a quote with no minimum.",
  },
  "/keychains/embroidered": {
    title: "Custom Embroidered Keychains & Fabric Key Fobs",
    description: "Design custom embroidered keychains and stitched fabric key fobs. Explore thread coverage, tag shapes, and artwork on both sides. No minimum order.",
  },
  "/about": {
    title: "About PatchesHub",
    description: "Learn how PatchesHub helps individuals, teams, and brands create custom patches, pins, coins, and keychains.",
  },
  "/blog": {
    title: "Blog",
    description: "Guides to designing, choosing, and ordering custom patches.",
  },
  "/contact": {
    title: "Let’s make something yours",
    description: "Tell PatchesHub about your custom patches, pins, coins, or keychains. No minimum order quantity, design assistance, and proof revisions.",
  },
  "/privacy-policy": {
    title: "Privacy Policy",
    description: "Learn how PatchesHub handles quote requests, contact details, and uploaded artwork.",
  },
  "/terms-and-conditions": {
    title: "Terms and Conditions",
    description: "Read the PatchesHub terms for quotes, custom artwork, proof approval, and orders.",
  },
  "/blog/how-to-order": {
    title: "How to order custom patches",
    description: "From your first idea to approving your proof, here’s what to expect when you order custom patches.",
  },
  "/blog/choosing-a-patch-material": {
    title: "Choosing a patch material",
    description: "Compare embroidered, woven, printed, and PVC patches for your design.",
  },
  "/blog/choosing-a-patch-backing": {
    title: "Choosing a patch backing",
    description: "Find a backing that suits your garment, bag, or gear.",
  },
  "/quote": {
    title: "Get a Quote",
    description: homeMetadata.description,
  },
};

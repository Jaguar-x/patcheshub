export const patchSearch = {
  pvc: {
    photoAlt: "Molded rubber mountain patch on an olive hiking backpack",
    choice: "Choose molded PVC for bold shapes, separated colors, and relief you can feel. Choose printed patches when photographic shading or a continuous gradient is part of the artwork.",
    proof: "Review which areas are raised, how the colors are separated, and whether any narrow lettering or outlines need more space in the mold.",
    alternative: "printed",
  },
  embroidered: {
    photoAlt: "Raised embroidered badge sewn onto a navy work jacket",
    choice: "Choose embroidery when the stitch texture is part of the look. For a small badge with thin lettering or tight gaps, compare the flatter weave and finer lines of a woven patch.",
    proof: "Check how much base fabric shows through, confirm the border shape, and review the lettering at the finished size.",
    alternative: "woven",
  },
  woven: {
    photoAlt: "Flat woven geometric badge stitched onto a canvas tote",
    choice: "Choose woven patches for compact wordmarks and fine lines that benefit from a flat thread surface. Choose embroidery if raised stitching matters more to the design.",
    proof: "Check letter spacing, thin strokes, and the contrast between the smallest details and the background.",
    alternative: "embroidered",
  },
  chenille: {
    photoAlt: "Crimson chenille varsity letter on a navy letterman jacket",
    choice: "Choose chenille for large initials or simple mascots with enough room for plush yarn. For a smaller badge with several lines of lettering, consider embroidery.",
    proof: "Review the overall silhouette, confirm where the border meets the yarn, and check that openings inside letters have enough space.",
    alternative: "embroidered",
  },
  leather: {
    photoAlt: "Tan debossed leather patch sewn onto a charcoal cap",
    choice: "Choose leather when your logo works as a simple tonal mark and the surface texture is part of the design. For logos that rely on several colors, consider printed patches.",
    proof: "Review a single-color version of the logo at the intended size and confirm that narrow gaps and letter shapes remain clear.",
    alternative: "printed",
  },
  printed: {
    photoAlt: "Full-color sunset patch on a denim jacket",
    choice: "Choose printing when smooth shading or fine color transitions are central to the artwork. For bold outlines with a raised, tactile surface, compare molded PVC.",
    proof: "Check the crop, edge clearance, and resolution at the finished size. Call out important colors and details when you submit the artwork.",
    alternative: "pvc",
  },
} as const;

export type ProjectMaterial = {
  name: string;
  description: string;
  color: string;
};

export type Project = {
  slug: string;
  title: string;
  heroTitle: string;
  category: string;
  image: string;
  accent: string;
  description: string;
  overview: string;
  approach: string;
  materials: ProjectMaterial[];
  gallery: string[];
  detailNote: string;
};

const image = (name: string) => "/stitch/" + name + ".jpg";

export const projects: Project[] = [
  {
    slug: "the-warm-minimalist-home",
    title: "The Warm Minimalist Home",
    heroTitle: "The Warm Minimalist Home",
    category: "Residential concept",
    image: image("direction-warm-minimalist"),
    accent: "#80664f",
    description: "A quiet residential direction built around natural texture, sculptural silhouettes and warm light.",
    overview: "This concept explores a home that feels calm without feeling sparse. Softly structured furniture, tactile surfaces and a restrained palette create a setting that is both composed and welcoming.",
    approach: "The visual language is grounded in a small family of materials. Timber gives the space warmth, stone brings a sense of permanence and textured upholstery softens the architecture.",
    materials: [
      { name: "Natural oak", description: "A visible grain and warm tone that bring depth to the architecture.", color: "#987653" },
      { name: "Honed limestone", description: "A quiet mineral surface with a soft, natural finish.", color: "#a99b88" },
      { name: "Textured linen", description: "A tactile layer that gives the room softness and comfort.", color: "#b5a795" },
      { name: "Brushed bronze", description: "A restrained metallic accent for lighting and hardware.", color: "#80664f" }
    ],
    gallery: [image("direction-warm-minimalist-detail"), image("direction-warm-minimalist-materials")],
    detailNote: "An illustrative design study created to communicate a possible material and atmosphere direction. It is not a completed Studio Mpho client project."
  },
  {
    slug: "the-contemporary-workplace",
    title: "The Contemporary Workplace",
    heroTitle: "The Contemporary Workplace",
    category: "Commercial concept",
    image: image("direction-contemporary-workplace"),
    accent: "#625b50",
    description: "A considered workplace direction balancing clarity, comfort and a confident material palette.",
    overview: "A workplace can feel focused and professional without becoming impersonal. This direction pairs purposeful planning with tactile finishes, layered lighting and places for both concentration and conversation.",
    approach: "The concept considers how people move, meet and work throughout the day. A clear spatial structure is balanced with warm materials and carefully placed moments of softness.",
    materials: [
      { name: "Smoked timber", description: "A rich finish that gives shared spaces a grounded character.", color: "#554235" },
      { name: "Charcoal metal", description: "A clean architectural note for screens, frames and details.", color: "#343433" },
      { name: "Acoustic textile", description: "A softer material direction for comfort and visual balance.", color: "#80796f" },
      { name: "Warm stone", description: "A mineral surface that introduces natural variation.", color: "#928778" }
    ],
    gallery: [image("direction-contemporary-workplace-detail"), image("direction-contemporary-workplace-materials")],
    detailNote: "An illustrative commercial design study. Any final workplace layout, technical requirements and specifications would be developed around the actual premises and brief."
  },
  {
    slug: "the-modern-retreat",
    title: "The Modern Retreat",
    heroTitle: "The Modern Retreat",
    category: "Residential concept",
    image: image("direction-modern-retreat"),
    accent: "#655147",
    description: "A private interior direction shaped by a deeper palette, enveloping textures and a slower rhythm.",
    overview: "The Modern Retreat is imagined as a place to pause. Tonal layers, considered lighting and generous tactile surfaces build a calm atmosphere while retaining a sense of character.",
    approach: "Rather than relying on decoration, the direction uses proportion, contrast and material transitions to create interest. Soft forms sit against more architectural surfaces for a balanced composition.",
    materials: [
      { name: "Dark walnut", description: "A deep timber note that gives the room visual weight.", color: "#49372c" },
      { name: "Veined stone", description: "Natural movement and subtle contrast across key surfaces.", color: "#71655c" },
      { name: "Velvet and wool", description: "Layered textures that add softness and depth.", color: "#66544d" },
      { name: "Warm metal", description: "A low-gloss accent that catches the light without dominating.", color: "#8a6d50" }
    ],
    gallery: [image("direction-modern-retreat-detail"), image("direction-modern-retreat-materials")],
    detailNote: "An illustrative residential concept, not a completed project. Material selections and details would be tailored to the property and client."
  },
  {
    slug: "the-hospitality-lounge",
    title: "The Hospitality Lounge",
    heroTitle: "The Hospitality Lounge",
    category: "Commercial concept",
    image: image("direction-hospitality-lounge"),
    accent: "#745844",
    description: "A welcoming commercial interior direction with a strong sense of arrival and a layered atmosphere.",
    overview: "This hospitality concept considers the experience from the moment a guest enters. A defined arrival, comfortable seating and a warm material story create an environment with presence and ease.",
    approach: "The direction brings together sculptural furniture, controlled lighting and a tactile palette. Each element contributes to the overall atmosphere while keeping circulation and practical use in view.",
    materials: [
      { name: "Warm timber", description: "A natural base for joinery and architectural surfaces.", color: "#79583e" },
      { name: "Textured plaster", description: "A subtle surface that adds depth without visual noise.", color: "#8a7c6d" },
      { name: "Leather and woven fabric", description: "Durable-looking tactile layers for a welcoming setting.", color: "#765b4b" },
      { name: "Aged bronze", description: "A warm detail for lighting and selected fittings.", color: "#80634d" }
    ],
    gallery: [image("direction-hospitality-lounge-detail"), image("direction-hospitality-lounge-materials")],
    detailNote: "An illustrative commercial concept. Final layouts, finishes and performance requirements would be considered in response to the intended use and project brief."
  }
];

export const heroItems = projects.map((project) => ({
  id: project.slug,
  title: project.heroTitle,
  image: project.image,
  accent: project.accent,
  description: project.description,
  href: "/projects/" + project.slug
}));

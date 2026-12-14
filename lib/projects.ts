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

const stitch = (name: string) => "/stitch/" + name + ".jpg";

export const projects: Project[] = [
  {
    slug: "walnut-residence", title: "The Walnut Residence", heroTitle: "The Walnut\nResidence",
    category: "Living spaces", image: stitch("the_walnut_residence"), accent: "#493326",
    description: "A warm, architectural interior grounded by expressive walnut, tactile upholstery and soft natural light.",
    overview: "The Walnut Residence explores a restrained form of luxury. Deep timber tones give the living space a sense of permanence while softer upholstery and considered lighting keep the atmosphere welcoming.",
    approach: "The layout is kept open and composed. Walnut provides the visual anchor, with stone, bronze and layered textiles bringing contrast without competing for attention.",
    materials: [
      { name: "Espresso walnut", description: "A deep timber tone with visible grain and a warm, low-sheen finish.", color: "#493326" },
      { name: "Natural stone", description: "A quiet mineral surface that balances the richness of the timber.", color: "#8e8275" },
      { name: "Tactile upholstery", description: "A soft, tonal textile selected to bring comfort and visual depth.", color: "#79685d" },
      { name: "Smoked bronze", description: "A muted metal finish for understated architectural details.", color: "#725b48" }
    ],
    gallery: [stitch("walnut_craftsmanship"), stitch("smoked_bronze_detailing"), stitch("tactile_upholstery")],
    detailNote: "The visual direction relies on the relationship between timber grain, soft textiles and warm reflective surfaces. Final product selections remain project-specific."
  },
  {
    slug: "dressing-suite", title: "The Dressing Suite", heroTitle: "The Dressing\nSuite",
    category: "Private interiors", image: stitch("the_dressing_suite"), accent: "#4c3930",
    description: "A private dressing space shaped by bespoke joinery, warm timber and quietly layered finishes.",
    overview: "The Dressing Suite treats storage as part of the architecture. Continuous joinery, carefully proportioned openings and a warm palette create a room that feels calm, practical and personal.",
    approach: "The design direction gives priority to clear circulation and integrated storage. Timber and softly reflective details provide depth while keeping the overall composition uncluttered.",
    materials: [
      { name: "Smoked oak", description: "A dark, natural timber finish that gives the joinery warmth.", color: "#49372c" },
      { name: "Bronze detailing", description: "A subdued metal finish for handles, trims and small junctions.", color: "#80634d" },
      { name: "Warm neutral panels", description: "A soft backdrop that gives the timber room to stand forward.", color: "#b7a694" },
      { name: "Textured glass", description: "A gently diffused surface for visual privacy and light.", color: "#9b9b91" }
    ],
    gallery: [stitch("bespoke_architectural_joinery"), stitch("the_entrance_hall"), stitch("attention_to_detail")],
    detailNote: "Joinery proportions, internal storage layouts and hardware selections would be resolved against the room measurements and the client's requirements."
  },
  {
    slug: "oxblood-residence", title: "The Oxblood Residence", heroTitle: "The Oxblood\nResidence",
    category: "Residential interiors", image: stitch("the_oxblood_residence"), accent: "#4a202b",
    description: "A confident residential palette bringing oxblood tones together with dark stone and warm timber.",
    overview: "The Oxblood Residence uses colour as an architectural material. Rich burgundy surfaces define the mood, while stone and timber introduce quieter textures that keep the palette balanced.",
    approach: "The concept is built around a controlled material range. Larger surfaces carry the deeper tones, with warm lighting and restrained metal accents used to soften transitions between materials.",
    materials: [
      { name: "Oxblood finish", description: "A deep wine tone with a soft, controlled sheen.", color: "#4a202b" },
      { name: "Dark marble", description: "A mineral surface with tonal movement and subtle veining.", color: "#32262a" },
      { name: "Smoked timber", description: "A warm grain that grounds the darker colour story.", color: "#493326" },
      { name: "Aged bronze", description: "A muted metal detail used to introduce warmth.", color: "#80634d" }
    ],
    gallery: [stitch("oxblood_marble_material_study"), stitch("the_material_library"), stitch("background_oxblood_marble")],
    detailNote: "The palette is a visual study of burgundy, stone and timber. Exact finishes, suppliers and fabrication details are to be confirmed during design development."
  },
  {
    slug: "residential-courtyard", title: "The Residential Courtyard", heroTitle: "The Residential\nCourtyard",
    category: "Outdoor living", image: stitch("the_residential_courtyard"), accent: "#48443b",
    description: "An outdoor living concept that brings natural textures, architectural shade and greenery into one calm setting.",
    overview: "The Residential Courtyard is conceived as an extension of the home. The space balances planted areas with clear paths and places to pause, creating an outdoor setting that feels connected to the architecture.",
    approach: "Material choices are kept grounded and tactile. Hard surfaces establish a clean structure while planting and layered light bring softness and variation.",
    materials: [
      { name: "Natural stone", description: "A textured hardscape surface with a quiet, mineral character.", color: "#8f877a" },
      { name: "Weathered timber", description: "A warm, natural finish for outdoor furniture and screening.", color: "#72533b" },
      { name: "Dark metal", description: "A fine architectural outline for fixtures and supporting details.", color: "#2d302e" },
      { name: "Greenery", description: "Layered planting to soften the geometry of the courtyard.", color: "#53634a" }
    ],
    gallery: [stitch("architectural_lighting"), stitch("the_entrance_hall"), stitch("bespoke_craftsmanship")],
    detailNote: "Planting, drainage, weather exposure and maintenance requirements would guide the final material and landscape specifications."
  },
  {
    slug: "charcoal-residence", title: "The Charcoal Residence", heroTitle: "The Charcoal\nResidence",
    category: "Living spaces", image: stitch("the_charcoal_residence"), accent: "#343536",
    description: "A composed interior with charcoal surfaces, sculptural forms and warm architectural lighting.",
    overview: "The Charcoal Residence is a study in proportion and contrast. Dark surfaces bring definition to the architecture, while warm timber and softer finishes prevent the space from feeling severe.",
    approach: "The design avoids unnecessary decoration and lets the relationship between the room, furniture and finishes do the work. Lighting is layered to give the darker palette depth throughout the day.",
    materials: [
      { name: "Charcoal limestone", description: "A dark mineral finish with a subtle, tactile surface.", color: "#3c3c3c" },
      { name: "Smoked oak", description: "A deep timber tone that adds warmth and natural grain.", color: "#574233" },
      { name: "Warm ivory", description: "A restrained light neutral that lifts the overall palette.", color: "#c6b9a8" },
      { name: "Graphite metal", description: "A low-reflection finish for architectural accents.", color: "#292a2b" }
    ],
    gallery: [stitch("background_charcoal_limestone"), stitch("architectural_lighting"), stitch("interior_design")],
    detailNote: "The finish direction depends on balancing dark, low-sheen surfaces with softer light and warmer elements. Final lighting and material specifications would be developed with the project."
  },
  {
    slug: "limestone-dining-room", title: "The Limestone Dining Room", heroTitle: "The Limestone\nDining Room",
    category: "Dining spaces", image: stitch("the_limestone_dining_room"), accent: "#777064",
    description: "A dining space defined by natural stone, warm timber and a measured balance of light and texture.",
    overview: "The Limestone Dining Room places material continuity at the centre of the design. Stone creates a grounded focal point, while timber and understated lighting bring warmth to the room.",
    approach: "The composition gives the dining table and its surrounding forms room to breathe. The palette is deliberately limited so that surface texture, proportion and light provide the visual interest.",
    materials: [
      { name: "Limestone", description: "A softly varied natural surface with warm mineral undertones.", color: "#a99b86" },
      { name: "Natural oak", description: "A warm grain that adds softness beside the stone.", color: "#9a7652" },
      { name: "Linen upholstery", description: "A tactile neutral selected for comfort and texture.", color: "#c7bba9" },
      { name: "Bronze", description: "A muted metal tone for lighting and small details.", color: "#796149" }
    ],
    gallery: [stitch("material_selection"), stitch("the_material_library"), stitch("smoked_bronze_detailing")],
    detailNote: "Stone selection would consider finish, slip resistance where relevant, maintenance and continuity between the dining surface and surrounding architecture."
  },
  {
    slug: "curated-lounge", title: "The Curated Lounge", heroTitle: "The Curated\nLounge",
    category: "Living spaces", image: stitch("the_curated_lounge"), accent: "#4b3930",
    description: "A relaxed lounge concept using tactile upholstery, rich timber and a focused arrangement of furniture.",
    overview: "The Curated Lounge is shaped around comfort and proportion. Furniture is arranged to support conversation and everyday use, while a restrained palette gives the room a distinct, intimate character.",
    approach: "The concept combines rounded forms with a grounded architectural backdrop. Textiles introduce softness and tonal variation, while timber and carefully placed lighting keep the room connected.",
    materials: [
      { name: "Textured upholstery", description: "A tactile fabric direction that brings softness and depth.", color: "#88766a" },
      { name: "Walnut", description: "A deep timber tone for visual weight and warmth.", color: "#493326" },
      { name: "Natural stone", description: "A quiet, solid surface that balances the softer forms.", color: "#938679" },
      { name: "Warm metal", description: "A restrained accent for lighting and furniture details.", color: "#80634d" }
    ],
    gallery: [stitch("tactile_upholstery"), stitch("interior_design"), stitch("walnut_craftsmanship")],
    detailNote: "Furniture dimensions, circulation and upholstery performance would be checked against the actual room and its intended day-to-day use."
  },
  {
    slug: "oxblood-powder-room", title: "The Oxblood Powder Room", heroTitle: "The Oxblood\nPowder Room",
    category: "Bathrooms", image: stitch("the_oxblood_powder_room"), accent: "#512630",
    description: "A compact powder room with a dramatic wine-toned palette and expressive stone detailing.",
    overview: "The Oxblood Powder Room uses a smaller footprint to make a focused material statement. A rich colour direction and distinctive stone bring character to the room without relying on excess decoration.",
    approach: "The design gives attention to the relationship between the vanity, mirror, lighting and finishes. Reflective surfaces are balanced with darker textures to create a contained, considered atmosphere.",
    materials: [
      { name: "Oxblood surface", description: "A saturated wine tone for a strong but controlled focal point.", color: "#512630" },
      { name: "Veined stone", description: "A natural surface with movement and tonal depth.", color: "#554347" },
      { name: "Dark timber", description: "A grounded material for contrast and warmth.", color: "#392a25" },
      { name: "Brushed bronze", description: "A warm, low-gloss finish for taps and hardware.", color: "#80634d" }
    ],
    gallery: [stitch("oxblood_marble_material_study"), stitch("background_oxblood_marble"), stitch("bespoke_architectural_joinery")],
    detailNote: "Final surface selections would account for moisture, cleaning requirements, fixture compatibility and the dimensions of the vanity and mirror."
  },
  {
    slug: "private-suite", title: "The Private Suite", heroTitle: "The Private\nSuite",
    category: "Bedrooms", image: stitch("the_private_suite"), accent: "#473236",
    description: "A quiet bedroom retreat combining soft textiles, dark timber and a warm, layered lighting scheme.",
    overview: "The Private Suite is designed as a place to slow down. Soft surfaces and gentle contrast create a calm atmosphere, while dark timber gives the room a sense of structure.",
    approach: "The design direction is tonal rather than decorative. Natural textures provide variation, and the lighting is considered in layers to support different moments throughout the day.",
    materials: [
      { name: "Smoked timber", description: "A rich wood finish that gives the room depth and structure.", color: "#493326" },
      { name: "Natural linen", description: "A breathable, tactile textile in a softened neutral tone.", color: "#c7bba9" },
      { name: "Muted burgundy", description: "A restrained wine shade used for warmth and definition.", color: "#633b43" },
      { name: "Warm bronze", description: "A low-gloss metal accent for lighting and hardware.", color: "#80634d" }
    ],
    gallery: [stitch("tactile_upholstery"), stitch("architectural_lighting"), stitch("background_espresso_walnut")],
    detailNote: "Textile performance, bedside clearances, storage and lighting controls would be resolved around the client's routine and room dimensions."
  },
  {
    slug: "stone-residence", title: "The Stone Residence", heroTitle: "The Stone\nResidence",
    category: "Bathrooms and private spaces", image: stitch("the_stone_residence"), accent: "#4b4947",
    description: "A material-led interior concept shaped by stone, softened architectural forms and warm metal finishes.",
    overview: "The Stone Residence treats material continuity as the starting point. Mineral surfaces give the architecture a calm foundation, while warmer details and controlled lighting make the space feel lived in.",
    approach: "A limited palette allows the natural variation of stone to remain visible. The supporting materials are selected for contrast, comfort and how they meet at edges and transitions.",
    materials: [
      { name: "Charcoal limestone", description: "A mineral finish with subtle texture and tonal variation.", color: "#484746" },
      { name: "Warm stone", description: "A lighter natural tone that softens the darker surfaces.", color: "#b7a895" },
      { name: "Smoked bronze", description: "A muted metal detail for fittings and junctions.", color: "#725b48" },
      { name: "Dark timber", description: "A warm grain that adds depth to the restrained palette.", color: "#493326" }
    ],
    gallery: [stitch("background_charcoal_limestone"), stitch("material_selection"), stitch("attention_to_detail")],
    detailNote: "Stone finish, sealing, maintenance and fixture compatibility would be reviewed before any final specification is issued."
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

/**
 * EDIT HERE. All copy, links and images for the site live in this file.
 * Facts come only from the supplied brief. Empty strings are placeholders:
 * the site shows them as "to be added" and never links anywhere invented.
 */

export const contact = {
  email: "mohitanandwork@gmail.com",
  instagram: "https://www.instagram.com/storiesintransitt/", // full URL
  linkedin: "https://www.linkedin.com/in/mohit-anand-274462279",
  youtube: "https://www.youtube.com/@StoriesInTransitt",
  storiesYoutube: "https://www.youtube.com/@StoriesInTransitt",
  storiesInstagram: "https://www.instagram.com/storiesintransitt/",
  bookishLink: "",
};

export const copyrightYear = 2026;

/** e.g. "/videos/showreel.mp4". Empty = the intro play button shows a labelled placeholder reel. */
export const showreel: string = "";

export type Photo = {
  src: string;
  alt: string;
  /** true = stock stand-in, shown with a visible "Placeholder" tag. Set false for Mohit's own photos. */
  placeholder: boolean;
};

const stock = (file: string, alt: string): Photo => ({
  src: `/images/${file}.jpg`,
  alt,
  placeholder: true,
});

export const photos = {
  hero: stock("crowd", "Placeholder stock photo: audience facing a lit event stage"),
  intro: stock("rig", "Placeholder stock photo: hands adjusting a camera on a slider"),
  // AI concept art, tagged on the site. Replace with real travel photos.
  stories: { src: "/images/transit-main.jpg", alt: "Concept art: a traveller on a ridge above a sea of clouds at golden hour", placeholder: true },
  storiesTrain: { src: "/images/transit-train.jpg", alt: "Concept art: a hand holding a camera at a train window beside green fields", placeholder: true },
  storiesLane: { src: "/images/transit-lane.jpg", alt: "Concept art: a lantern-lit old town lane in the evening", placeholder: true },
  vision: stock("lighting", "Placeholder stock photo: film light glowing through haze"),
  industries: {
    src: "/images/industry-corporate.jpg",
    alt: "Grand corporate gala ballroom packed with guests under warm champagne-gold stage lighting",
    placeholder: false,
  },
};

export const nav = [
  { href: "#about", label: "About" },
  { href: "#work", label: "Work" },
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#universe", label: "Personal Brands" },
  { href: "#contact", label: "Contact" },
];

export const categories = [
  "Creative Production",
  "Photography",
  "Cinematography",
  "Video Editing",
  "Graphic Design",
  "Event Experiences",
] as const;

export type Category = (typeof categories)[number];

export const workFilters = [
  "Corporate Events",
  "Conferences",
  "Exhibitions",
  "Product Meets",
  "Entertainment",
  "Cultural Programmes",
] as const;

export type WorkFilter = (typeof workFilters)[number];

export type Work = {
  id: string;
  /** Filter buttons this card appears under. */
  filters: WorkFilter[];
  /** Small gold line above the title. */
  label: string;
  title: string;
  /** Real project description. Leave empty until supplied. */
  description: string;
  image: Photo;
  /** Optional preview, e.g. "/videos/reel.mp4". Plays in the viewer. */
  video?: string;
};

/** Curated AI showcase visuals. Swap for real project photography when available. */
const showcase = (src: string, alt: string): Photo => ({
  src,
  alt,
  placeholder: false,
});

const work = (id: string, filters: WorkFilter[], label: string, title: string, image: Photo): Work => ({
  id,
  filters,
  label,
  title,
  description: "",
  image,
});

export const workFilterThumbs: Record<WorkFilter, string> = {
  "Corporate Events": "/images/work-nb-stage.jpg",
  Conferences: "/images/industry-conferences.jpg",
  Exhibitions: "/images/industry-exhibitions.jpg",
  "Product Meets": "/images/industry-product.jpg",
  Entertainment: "/images/industry-entertainment.jpg",
  "Cultural Programmes": "/images/industry-cultural.jpg",
};

// The first five form the grid under "All"; each filter shows 3 cards.
export const works: Work[] = [
  work(
    "stage",
    ["Corporate Events", "Entertainment"],
    "Event Production",
    "Stage & Event Experiences",
    showcase("/images/work-nb-stage.jpg", "Sunlit-warm luxury gala atrium with sculpted golden ceiling rings and curved LED stage"),
  ),
  work(
    "camera",
    ["Corporate Events", "Conferences"],
    "Cinematography",
    "Event & Brand Coverage",
    showcase("/images/work-nb-camera.jpg", "Cinematographer operating a ring-gimbal cinema rig beside a warmly lit event stage"),
  ),
  work(
    "edit",
    ["Entertainment"],
    "Post-Production",
    "Video Editing & Colour",
    showcase("/images/work-nb-edit.jpg", "Boutique sunlit post-production suite with dual grading monitors and rotary color console"),
  ),
  work(
    "brand",
    ["Conferences", "Product Meets"],
    "Graphic Design",
    "Branding & Visual Identity",
    showcase("/images/work-nb-brand.jpg", "Luxury travertine and walnut flat-lay of embossed stationery, brass pen and champagne VIP pass"),
  ),
  work(
    "booth",
    ["Exhibitions"],
    "Exhibitions",
    "Spatial & Booth Design",
    showcase("/images/industry-exhibitions.jpg", "Bespoke timber and champagne-gold backlit exhibition pavilion with visitors mingling"),
  ),
  work(
    "gala",
    ["Corporate Events"],
    "Corporate Events",
    "Gala Nights & Townhalls",
    showcase("/images/industry-corporate.jpg", "Grand corporate gala ballroom filled with guests and warm champagne-gold stage lighting"),
  ),
  work(
    "conference",
    ["Conferences"],
    "Conferences",
    "Conference Experiences",
    showcase("/images/industry-conferences.jpg", "Packed contemporary conference auditorium focused on a keynote speaker under warm spotlights"),
  ),
  work(
    "pavilion",
    ["Exhibitions", "Product Meets"],
    "Experiential",
    "Pavilion & Lounge Spaces",
    showcase("/images/work-booth.jpg", "Arched sculptural exhibition booth with integrated warm LED lighting and lounge seating"),
  ),
  work(
    "showcase",
    ["Exhibitions"],
    "Expo Direction",
    "Architectural Stagecraft",
    showcase("/images/work-stage.jpg", "Auditorium stage framed by glowing concentric gold ceiling halos and panoramic screens"),
  ),
  work(
    "product",
    ["Product Meets"],
    "Product & Partner Meets",
    "Launches & Reveals",
    showcase("/images/industry-product.jpg", "Guests gathered around a spotlit centerpiece pedestal in a warm bronze gallery lounge"),
  ),
  work(
    "concert",
    ["Entertainment"],
    "Entertainment",
    "Live Entertainment",
    showcase("/images/industry-entertainment.jpg", "Energized concert arena crowd beneath warm-gold volumetric stage beams and confetti"),
  ),
  work(
    "culture",
    ["Cultural Programmes"],
    "Culture",
    "Cultural Programmes",
    showcase("/images/industry-cultural.jpg", "Indian classical dance ensemble performing on a marigold-garlanded stage lit with brass diyas"),
  ),
  work(
    "heritage",
    ["Cultural Programmes"],
    "Stage Craft",
    "Classical & Ensemble Works",
    showcase("/images/work-culture.jpg", "Two classical dancers illuminated by warm amber spotlight beneath marigold stage curtains"),
  ),
  work(
    "celebration",
    ["Cultural Programmes"],
    "Community",
    "Festivals & Celebrations",
    showcase("/images/industry-family.jpg", "Joyful golden-hour outdoor cultural and family celebration under warm festoon lights"),
  ),
];

export type ServiceTag = {
  label: string;
  image: Photo | null;
};

export type ServiceItem = {
  title: string;
  tags: ServiceTag[];
  text: string;
};

const svcTag = (label: string, file: string | null, alt = ""): ServiceTag => ({
  label,
  image: file ? showcase(`/images/${file}`, alt) : null,
});

export const services: ServiceItem[] = [
  {
    title: "Creative Production",
    tags: [
      svcTag("Stage screens", "svc-01-stage-screens.jpg", "Curved panoramic LED stage screen displaying warm golden fluid light waves inside a luxury auditorium"),
      svcTag("Backdrops", "svc-01-backdrops.jpg", "Sculpted travertine and ribbed-oak event photo backdrop wall with warm LED halo arches"),
      svcTag("Entry arches", "svc-01-entry-arches.jpg", "Monumental fluted warm-oak and brushed-brass backlit entrance archway with arriving guests"),
      svcTag("Photobooths", "svc-01-photobooths.jpg", "Laughing gala guests posing on a floral-framed 360-degree illuminated ring-light photobooth"),
    ],
    text: "Shaping event environments end to end: stage screens, branding panels, backdrops, entry arches, registration areas and photobooths.",
  },
  {
    title: "Photography",
    tags: [
      svcTag("Corporate events", "svc-02-corporate-events.jpg", "Candid event photography across candlelit corporate gala tables toward a keynote speaker"),
      svcTag("Behind the scenes", "svc-02-behind-the-scenes.jpg", "Documentary backstage photo of a photographer checking exposures beside riggers and consoles"),
      svcTag("People & spaces", "svc-02-people-spaces.jpg", "Professionals mingling in golden sunlight inside a modern travertine and glass atrium"),
    ],
    text: "Corporate events, behind-the-scenes coverage, people, spaces and visual documentation that keeps the atmosphere intact.",
  },
  {
    title: "Cinematography",
    tags: [
      svcTag("Visual direction", "svc-03-visual-direction.jpg", "Director and cinematographer framing a shot on a dolly track in a golden-backlit soundstage"),
      svcTag("Team coordination", "svc-03-team-coordination.jpg", "Multi-camera film crew in intercom headsets with Steadicam operator beside a lit stage"),
      svcTag("4K workflows", "svc-03-4k-workflows.jpg", "Full-frame cinema rig with prime lens, CFexpress media case and glowing waveform monitor"),
    ],
    text: "Visual direction, camera-team coordination, cinematic capture and event storytelling, with 4K workflows on the Sony Alpha 7 IV.",
  },
  {
    title: "Video Editing",
    tags: [
      svcTag("Post-production", "svc-04-post-production.jpg", "Sunlit boutique edit bay with oak slats and dual monitors showing multi-track video timelines"),
      svcTag("Colour work", "svc-04-colour-work.jpg", "Luxury color-grading suite with illuminated trackball rings and hooded OLED reference monitor"),
      svcTag("Social-first", null),
    ],
    text: "Professional post-production, colour work and social-first content, cut around the story first.",
  },
  {
    title: "Graphic Design",
    tags: [
      svcTag("Identities", null),
      svcTag("Posters", null),
      svcTag("Mailers", null),
      svcTag("Mockups", null),
    ],
    text: "Event identities, logos, mailers, posters, standees, print artwork and creative mockups.",
  },
  {
    title: "Production Coordination",
    tags: [
      svcTag("3D designers", null),
      svcTag("Printers", null),
      svcTag("Camera teams", null),
      svcTag("Vendors", null),
    ],
    text: "Keeping 3D designers, printers, editors, camera teams and production vendors working towards one result.",
  },
];

export const experience = [
  {
    company: "Awesome Entertainment Pvt. Ltd.",
    role: "Creative Producer",
    period: "October 2023 – Present",
    place: "New Delhi",
    note: "",
    projects: [] as string[],
  },
  {
    company: "HM Production",
    role: "Freelance Creative Projects",
    period: "February 2022 – March 2023",
    place: "",
    note: "Projects mentioned:",
    projects: ["Amazon", "En:liv", "MasterChef Siddharth Talwar", "The Big F Show", "House of Meithali", "Sepoy & Co."],
  },
  {
    company: "Fewdot India Pvt. Ltd.",
    role: "Graphic Designer",
    period: "April 2021 – October 2021",
    place: "Noida",
    note: "Included Swiggy image-retouching work.",
    projects: [] as string[],
  },
];

export type Industry = {
  title: string;
  subtitle: string;
  image: Photo;
};

export const industries: Industry[] = [
  {
    title: "Corporate events",
    subtitle: "Gala dinners, leadership townhalls & milestone awards nights.",
    image: {
      src: "/images/industry-corporate.jpg",
      alt: "Grand corporate gala ballroom filled with seated guests and warm champagne-gold stage lighting",
      placeholder: false,
    },
  },
  {
    title: "Conferences",
    subtitle: "Keynote stages, multi-track summits & global speaker forums.",
    image: {
      src: "/images/industry-conferences.jpg",
      alt: "Packed conference auditorium looking toward a keynote speaker on a timber stage under warm spotlights",
      placeholder: false,
    },
  },
  {
    title: "Exhibitions",
    subtitle: "Sculpted brand pavilions, spatial architecture & expo showcases.",
    image: {
      src: "/images/industry-exhibitions.jpg",
      alt: "Bespoke timber and champagne-gold backlit exhibition pavilion with visitors mingling across the expo hall",
      placeholder: false,
    },
  },
  {
    title: "Product & partner meets",
    subtitle: "Intimate launch reveals, experiential showcases & partner summits.",
    image: {
      src: "/images/industry-product.jpg",
      alt: "Guests gathered around a spotlit reveal pedestal in an obsidian and bronze gallery lounge",
      placeholder: false,
    },
  },
  {
    title: "Employee & family days",
    subtitle: "Warm outdoor celebrations, live zones & shared community moments.",
    image: {
      src: "/images/industry-family.jpg",
      alt: "Joyful golden-hour outdoor corporate family celebration under glowing amber festoon string lights",
      placeholder: false,
    },
  },
  {
    title: "Entertainment events",
    subtitle: "High-energy concert staging, volumetric light shows & live arenas.",
    image: {
      src: "/images/industry-entertainment.jpg",
      alt: "Live concert arena crowd framed by sweeping warm-gold stage beams and drifting confetti",
      placeholder: false,
    },
  },
  {
    title: "Cultural programmes",
    subtitle: "Classical ensembles, heritage celebrations & theatrical lighting.",
    image: {
      src: "/images/industry-cultural.jpg",
      alt: "Indian classical dance ensemble performing on a marigold-garlanded stage lit with brass diyas",
      placeholder: false,
    },
  },
];

export const eventNames = [
  "Avaada",
  "Yamaha",
  "Philips",
  "Cadence",
  "Mobilla",
  "Power Storm Technology",
  "Heft Energy",
  "SmartxFence",
  "Bengaluru Space Expo",
];

export const tools = {
  Software: ["Adobe Premiere Pro", "Canva", "ElevenLabs", "NotebookLM"],
  "Camera & capture": ["Sony Alpha 7 IV", "4K XAVC HS workflows", "CFexpress Type A storage"],
};

export const stats = [
  { value: "7+", unit: "Years", label: "Cinematography experience", selfReported: true },
  { value: "4+", unit: "Years", label: "Video editing experience", selfReported: true },
  { value: "6", unit: "Disciplines", label: "Across production, image and design", selfReported: false },
  { value: "NCR", unit: "Delhi", label: "Current professional base", selfReported: false },
];

export const projectTypes = [...categories, "Something else"];

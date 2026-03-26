export const client = {
  // Business Details
  name: "Greenwave Landscaping Ltd",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Bristol.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "07926 573385",
  email: "",
  website: "",

  // Location
  address: "Bristol",
  city: "Bristol",
  county: "",
  postcode: "",
  basedIn: "Bristol",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "6",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Kelly Jenkins", rating: 5, text: "We asked Greenwave Landscaping to repoint our patio and edging, and Jamie and the team were fantastic. They removed all of the old pointing, power-washed the entire patio, and repointed it beautifully. They worked efficiently and left …  ", date: "3 months ago" },
    { name: "Bob Stone", rating: 5, text: "We had Greenwave in to remodel our back garden. From the very start, Jamie and his team were so helpful with ideas on how to make the most out of our space and the materials to use to get the look we wanted. The team was very friendly, …  ", date: "6 months ago" },
    { name: "Euan Campbell", rating: 5, text: "Really Happy with the Landscaping work Jamie and the team at Greenwave completed for us in Long Ashton. Amazing attention to detail and very professional. Would recommend to anyone looking to transform their garden. ", date: "3 months ago" },
    { name: "Joanne Young", rating: 5, text: "I am delighted with my transformed garden. I had made my own design to alter the very scruffy half of an old sloping garden and Jamie helped interpret some elements that I was struggling to place. We communicated well with flexibility on …  ", date: "2 years ago" },
    { name: "Ingrid Franklin", rating: 5, text: "Great job by Jamie and the team turning our building site of a garden into a nice lawn and patio, with room for planting and a nice looking lean-to storage area. The garden now looks wonderful and is safe for little ones to play. Thank you Green wave", date: "2 years ago" },
    { name: "Max Venn-Russell", rating: 5, text: "The Greenwave team were amazing from start to finish. Consistent communication and did such a great job with our garden. Would recommend them to anyone  ", date: "2 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Greenwave Landscaping Ltd | Landscaper in Bristol",
    description: "Professional landscaper in Bristol. 5.0-star rated on Google. Call for a free quote.",
  },
};

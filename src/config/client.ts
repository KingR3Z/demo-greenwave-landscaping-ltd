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
    { name: "Kelly Jenkins", rating: 5, text: "We asked Greenwave Landscaping to repoint our patio and edging, and Jamie and the team were fantastic. They removed all of the old pointing, power-washed the entire patio, and repointed it beautifully. They worked efficiently and left everything tidy. They even came back a couple of days later to check on the work after we’d had some very heavy rain. Highly recommended!", date: "3 months ago" },
    { name: "Euan Campbell", rating: 5, text: "Really Happy with the Landscaping work Jamie and the team at Greenwave completed for us in Long Ashton. Amazing attention to detail and very professional. Would recommend to anyone looking to transform their garden.", date: "3 months ago" },
    { name: "Bob Stone", rating: 5, text: "We had Greenwave in to remodel our back garden. From the very start, Jamie and his team were so helpful with ideas on how to make the most out of our space and the materials to use to get the look we wanted. The team was very friendly, professional and most of all hard working. They were very accommodating of a couple of changes we made along the way and made the whole process stress free. We're so happy with the garden we have now and the attention to detail taken by Jamie and his team.", date: "6 months ago" },
    { name: "liz anderson", rating: 5, text: "Greenwave came and transformed my front garden. The design was simple yet very creative using stone and slabs to give me a low maintenance space. . It was exactly what I wanted and looks amazing. Jamie and his team were friendly and professional. It was a pleasure to have them do the work. Highly recommended.", date: "a year ago" },
    { name: "Rick Clare", rating: 5, text: "Jamie and his team were fantastic. They installed a new feather-edge board fence for us that makes our garden more secure and look amazing!  Jamie's communication was brilliant throughout the quoting process - he nailed our requirements and was able to offer some great advice to help us come up with the best solution for our garden.  Jamie's team went above and beyond, even battling through some fierce snow on the first day of the build!  Highly recommended.", date: "a year ago" },
    { name: "Tarquin Pack", rating: 5, text: "Jamie and the team did a fantastic job on our garden. We have used them for a while for general maintenance, but this was a full landscape. They are fast and work hard and great to have around.", date: "a year ago", badge: "Local Guide" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Greenwave Landscaping Ltd | Landscaper in Bristol",
    description: "Professional landscaper in Bristol. 5.0-star rated on Google. Call for a free quote.",
  },
};

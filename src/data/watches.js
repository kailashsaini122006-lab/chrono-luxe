export const WATCHES = [
  {
    id: "cl-01",
    name: "Aethelgard Skeleton Tourbillon",
    subtitle: "Grand Complication Calibre 908",
    category: "Tourbillon",
    price: 18500,
    originalPrice: 21000,
    rating: 4.95,
    reviewsCount: 42,
    badge: "Masterpiece Edition",
    image: "/watch_tourbillon.png",
    accentColor: "#D4AF37",
    specs: {
      movement: "Hand-wound Calibre 908 Tourbillon",
      caseMaterial: "Polished Black Ceramic & 18K Gold",
      caseDiameter: "42 mm",
      thickness: "11.8 mm",
      powerReserve: "72 Hours",
      waterResistance: "50 m / 5 ATM",
      crystal: "Anti-reflective Sapphire Crystal",
      strap: "Hand-stitched Alligator Leather"
    },
    description: "An extraordinary feat of high horology featuring an open-worked skeleton dial exposing the 60-second flying tourbillon cage and intricate gold gear train.",
    inStock: true,
    limitedCount: 15
  },
  {
    id: "cl-02",
    name: "Neptune Deepsea Chronometer",
    subtitle: "Professional Diver 300M",
    category: "Diver",
    price: 9400,
    originalPrice: null,
    rating: 4.88,
    reviewsCount: 68,
    badge: "Bestseller",
    image: "/watch_diver.png",
    accentColor: "#10B981",
    specs: {
      movement: "Swiss Automatic Calibre 4021",
      caseMaterial: "Grade 5 Titanium & Ceramic Bezel",
      caseDiameter: "44 mm",
      thickness: "13.5 mm",
      powerReserve: "60 Hours",
      waterResistance: "300 m / 30 ATM",
      crystal: "Domed Scratch-resistant Sapphire",
      strap: "Titanium Bracelet & Rubber Strap Set"
    },
    description: "Engineered for deep ocean exploration. Features luminous Super-LumiNova markers, helium escape valve, and unidirectional 120-click ceramic bezel.",
    inStock: true,
    limitedCount: null
  },
  {
    id: "cl-03",
    name: "Chrono Luxe Sovereign Automatic",
    subtitle: "Midnight Sunburst Chronograph",
    category: "Heritage",
    price: 12800,
    originalPrice: 14200,
    rating: 4.92,
    reviewsCount: 35,
    badge: "Iconic Design",
    image: "/hero_watch.png",
    accentColor: "#3B82F6",
    specs: {
      movement: "Self-winding Swiss Calibre 9012",
      caseMaterial: "18K Rose Gold & Titanium",
      caseDiameter: "41 mm",
      thickness: "10.9 mm",
      powerReserve: "68 Hours",
      waterResistance: "100 m / 10 ATM",
      crystal: "Double Anti-Reflective Sapphire",
      strap: "Dark Navy Italian Calfskin"
    },
    description: "The flagship luxury chronograph with midnight sunburst dial, column-wheel chronograph mechanism, and transparent exhibition caseback.",
    inStock: true,
    limitedCount: null
  },
  {
    id: "cl-04",
    name: "Monaco Heritage Classique",
    subtitle: "Vintage Minimalist Rose Gold",
    category: "Heritage",
    price: 7600,
    originalPrice: null,
    rating: 4.79,
    reviewsCount: 29,
    badge: "Classic Elegance",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
    accentColor: "#E0A96D",
    specs: {
      movement: "Ultra-slim Automatic Calibre 105",
      caseMaterial: "18K Solid Rose Gold",
      caseDiameter: "38.5 mm",
      thickness: "7.9 mm",
      powerReserve: "48 Hours",
      waterResistance: "30 m / 3 ATM",
      crystal: "Heavily Curved Sapphire Glass",
      strap: "Mahogany Brown Alligator Skin"
    },
    description: "A testament to timeless understated elegance. Ultra-slim profile with hand-painted champagne dial and faceted solid gold markers.",
    inStock: true,
    limitedCount: null
  },
  {
    id: "cl-05",
    name: "Vanguard Smart Horizon Luxe",
    subtitle: "Digital Mechanical Hybrid",
    category: "Smart Luxe",
    price: 5200,
    originalPrice: 6000,
    rating: 4.85,
    reviewsCount: 51,
    badge: "Next Gen",
    image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?q=80&w=1000&auto=format&fit=crop",
    accentColor: "#8B5CF6",
    specs: {
      movement: "Hybrid Mechanical-Digital Calibre V1",
      caseMaterial: "Brushed Platinum & DLC Carbon",
      caseDiameter: "43 mm",
      thickness: "12.0 mm",
      powerReserve: "14 Days (Smart) / 60 Days (Classic)",
      waterResistance: "50 m / 5 ATM",
      crystal: "Curved Touch Sapphire Display",
      strap: "Platinum Milanese Mesh"
    },
    description: "Bridging fine watchmaking with modern intelligence. Features discrete health telemetry, global GMT sync, and customizable mechanical dial faces.",
    inStock: true,
    limitedCount: 50
  },
  {
    id: "cl-06",
    name: "Obsidian Stealth Chronograph",
    subtitle: "Forged Carbon Limited Edition",
    category: "Tourbillon",
    price: 22400,
    originalPrice: 25000,
    rating: 4.98,
    reviewsCount: 19,
    badge: "Only 25 Made",
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop",
    accentColor: "#F59E0B",
    specs: {
      movement: "In-house Calibre 990 Stealth",
      caseMaterial: "Forged Carbon Fiber & Matte DLC Titanium",
      caseDiameter: "45 mm",
      thickness: "14.2 mm",
      powerReserve: "80 Hours",
      waterResistance: "100 m / 10 ATM",
      crystal: "Smoked Dark Sapphire Glass",
      strap: "Tactical Vulcanized Rubber"
    },
    description: "Crafted from aerospace-grade forged carbon fiber. Every case possesses a unique pattern. Features monochrome stealth skeleton dial.",
    inStock: true,
    limitedCount: 3
  }
];

export const CUSTOMIZER_OPTIONS = {
  cases: [
    { id: "rosegold", name: "18K Rose Gold", price: 4500, color: "#E0A96D", previewClass: "case-rosegold" },
    { id: "platinum", name: "Brushed Platinum", price: 5800, color: "#E2E8F0", previewClass: "case-platinum" },
    { id: "ceramic", name: "Matte Black Ceramic", price: 3900, color: "#27272A", previewClass: "case-black" },
    { id: "steel", name: "Polished Stainless Steel", price: 2900, color: "#94A3B8", previewClass: "case-steel" }
  ],
  dials: [
    { id: "navy", name: "Midnight Blue Sunburst", price: 800, color: "#0F172A", hexHighlight: "#3B82F6" },
    { id: "onyx", name: "Onyx Black Engine-Turned", price: 600, color: "#09090B", hexHighlight: "#D4AF37" },
    { id: "emerald", name: "Royal Emerald Green", price: 950, color: "#064E3B", hexHighlight: "#10B981" },
    { id: "champagne", name: "Champagne Sunray", price: 700, color: "#78350F", hexHighlight: "#F59E0B" },
    { id: "skeleton", name: "Exposed Skeleton Works", price: 1800, color: "#18181B", hexHighlight: "#EC4899" }
  ],
  straps: [
    { id: "leather_black", name: "Black Italian Alligator", price: 450, texture: "leather" },
    { id: "leather_brown", name: "Mahogany Calfskin", price: 380, texture: "leather" },
    { id: "steel_mesh", name: "Milanese Steel Mesh", price: 650, texture: "metal" },
    { id: "rubber_sport", name: "Tactical Vulcanized Rubber", price: 320, texture: "sport" }
  ]
};

export const CRAFTSMANSHIP_STEPS = [
  {
    title: "Handcrafted Swiss Movement",
    desc: "Over 140 individual micro-components hand-finished and assembled by master horologists in Le Locle, Switzerland.",
    metric: "140+ Parts",
    detail: "Tolerances held within 0.001 millimeters for uncompromising mechanical accuracy."
  },
  {
    title: "Sapphire Crystal Engineering",
    desc: "Synthetic sapphire crystal rated 9 on Mohs hardness scale with dual anti-reflective coating.",
    metric: "9 Mohs Hardness",
    detail: "Impervious to scratches and crystal clear under direct sunlight."
  },
  {
    title: "Chronometric Precision",
    desc: "COSC certified chronometer testing across 5 positions and 3 temperatures over 15 consecutive days.",
    metric: "-2/+4 sec/day",
    detail: "Exceeds traditional Swiss accuracy standards."
  },
  {
    title: "Waterproof Architecture",
    desc: "Screw-down crown with quad-O-ring seal mechanism and pressure-tested shock resistance.",
    metric: "300M Tested",
    detail: "Protected against severe shock, magnetic fields up to 15,000 Gauss, and deep ocean pressure."
  }
];

export const REVIEWS_DATA = [
  {
    id: 1,
    name: "Alexander von Berg",
    role: "Horology Collector, Zurich",
    rating: 5,
    title: "A Masterpiece of Mechanical Artistry",
    comment: "The Aethelgard Skeleton Tourbillon exceeds expectations. The finishing on the tourbillon cage and gear bridge is comparable to watchmaking houses charging double. Remarkable wrist presence.",
    date: "July 2026",
    verified: true
  },
  {
    id: 2,
    name: "Claire Vance",
    role: "Architect & Watch Enthusiast",
    rating: 5,
    title: "Unmatched Craftsmanship & Service",
    comment: "Used the customizer to build my bespoke Rose Gold Chronograph with Navy dial. Arrived in a hand-crafted wooden presentation box with certificate of authenticity. Exquisite.",
    date: "June 2026",
    verified: true
  },
  {
    id: 3,
    name: "Marcus Thorne",
    role: "Yachting Skipper & Adventurer",
    rating: 5,
    title: "Built Like a Tank, Styled Like Royalty",
    comment: "Took the Neptune Deepsea Diver on three deep dives in the Mediterranean. Impervious to water, hyper-legible under low light, and turns heads at dinner afterward.",
    date: "May 2026",
    verified: true
  }
];

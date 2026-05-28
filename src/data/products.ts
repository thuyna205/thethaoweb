export interface Product {
  id: string;
  name: string;
  category: 'shoes' | 'apparel' | 'accessories';
  price: number;
  description: string;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviewsCount: number;
  badge?: string;
  inStock: boolean;
  featured?: boolean;
  details: string[];
}

export const products: Product[] = [
  {
    id: "vapor-fly-elite",
    name: "Vapor Fly Elite Carbon",
    category: "shoes",
    price: 249,
    description: "Built for breaking records. The Vapor Fly Elite Carbon features a full-length carbon fiber flyplate and responsive cushioning, engineered to propel your stride forward during marathon races and intense high-speed training runs.",
    images: ["/images/sneaker_running.png"],
    sizes: ["7", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"],
    colors: [
      { name: "Ignition Crimson", hex: "#FF2E3B" },
      { name: "Stealth Black", hex: "#121212" },
      { name: "Pure White", hex: "#FFFFFF" }
    ],
    rating: 4.9,
    reviewsCount: 142,
    badge: "LIMITED RELEASE",
    inStock: true,
    featured: true,
    details: [
      "Full-length carbon fiber Flyplate creates a highly responsive propulsive feel.",
      "Responsive zoom cushioning foam delivers outstanding energy return.",
      "Ultra-breathable engineered mesh upper conforms to your foot for a snug fit.",
      "Reinforced rubber outsole offers multi-surface traction and high-speed cornering stability."
    ]
  },
  {
    id: "court-commander-high",
    name: "Court Commander High 'Onyx'",
    category: "shoes",
    price: 189,
    description: "Command the court. Blending premium full-grain leather overlays with responsive high-top collar structures, this basketball sneaker delivers superior ankle locking, premium bounce cushion, and sharp lateral court traction.",
    images: ["/images/sneaker_basketball.png"],
    sizes: ["8", "8.5", "9", "9.5", "10", "10.5", "11", "12", "13"],
    colors: [
      { name: "Stealth Onyx", hex: "#1C1C1E" },
      { name: "Alpine White", hex: "#E5E5EA" },
      { name: "Crimson Spark", hex: "#E51B24" }
    ],
    rating: 4.8,
    reviewsCount: 89,
    badge: "BEST SELLER",
    inStock: true,
    featured: true,
    details: [
      "Structured high-top design ensures locked-in ankle protection and comfort.",
      "Impact absorbing cushioning cushioning in the heel protects during hard landings.",
      "Premium breathable grain leather and mesh fusion upper.",
      "Multidirectional herringbone tread pattern for lightning-fast cuts and stops."
    ]
  },
  {
    id: "apex-storm-windbreaker",
    name: "Apex Storm Shield Windbreaker",
    category: "apparel",
    price: 135,
    description: "Ultimate weather protection. A high-performance running and training jacket crafted from double-weave ripstop, offering windproofing and water repellency while maintaining excellent core breathability through rear ventilation flaps.",
    images: ["/images/apparel_windbreaker.png"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Matte Black", hex: "#121212" },
      { name: "Ignition Crimson", hex: "#FF2E3B" }
    ],
    rating: 4.7,
    reviewsCount: 64,
    badge: "NEW ARRIVAL",
    inStock: true,
    featured: true,
    details: [
      "Water-repellent (DWR) coating shields against light rain and heavy mist.",
      "Concealed rear mesh venting system releases heat during high-exertion workouts.",
      "Elastic drawcords on the hem and hood offer a customized, secure fit.",
      "Zippered hand pockets with internal audio cord port."
    ]
  },
  {
    id: "techwear-fleece-hoodie",
    name: "Techwear Performance Fleece Hoodie",
    category: "apparel",
    price: 110,
    description: "Premium casual, engineered for action. Crafted from thick, double-sided spacer knit fabric, this structured hoodie locks in natural body heat without adding weight. Perfect for cool-weather outdoor training or premium street style.",
    images: ["/images/apparel_hoodie.png"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Dark Charcoal", hex: "#2C2C2E" },
      { name: "Matte Black", hex: "#121212" },
      { name: "Pure White", hex: "#FFFFFF" }
    ],
    rating: 4.9,
    reviewsCount: 198,
    badge: "MUST HAVE",
    inStock: true,
    featured: true,
    details: [
      "Premium double-sided structured knit fabric provides incredible warmth and shape retention.",
      "Ergonomically contoured hood with adjustable premium crimson cords.",
      "Articulated sleeves allow natural, unrestricted arm motion.",
      "Seamless hidden zippered sleeve pocket for secure key or card storage."
    ]
  },
  {
    id: "apex-utility-backpack",
    name: "Apex Utility Training Backpack",
    category: "accessories",
    price: 95,
    description: "The ultimate training companion. Engineered with heavy-duty weatherproofing and modular storage, this backpack houses everything from training sneakers in a dedicated ventilated base compartment to standard high-tech gear.",
    images: ["/images/accessory_backpack.png"],
    sizes: ["One Size"],
    colors: [
      { name: "Matte Black", hex: "#121212" }
    ],
    rating: 4.6,
    reviewsCount: 51,
    inStock: true,
    featured: false,
    details: [
      "Heavy-duty waterproof matte nylon body ensures total elements protection.",
      "Separate, bottom ventilated compartment keeps wet gear and shoes isolated.",
      "Padded, fleece-lined laptop sleeve handles up to 16-inch laptops.",
      "Shock-absorbing ergonomic shoulder straps distribute heavy cargo loads evenly."
    ]
  },
  {
    id: "quantum-court-low",
    name: "Quantum Court Low Trainer",
    category: "shoes",
    price: 140,
    description: "Sleek low-profile court shoes with retro sportswear visual cues. Designed with clean minimalist aesthetics, high durability rubber cupsole, and breathable lining for everyday casual wear and light indoor sports.",
    images: ["/images/sneaker_basketball.png"], // Reuses basketball asset for catalog diversity with styling
    sizes: ["7", "8", "9", "10", "11", "12"],
    colors: [
      { name: "Pure White", hex: "#FFFFFF" },
      { name: "Stealth Black", hex: "#121212" }
    ],
    rating: 4.5,
    reviewsCount: 78,
    inStock: true,
    featured: false,
    details: [
      "Premium synthetic and leather upper for lightweight durability.",
      "Plush padded tongue and ankle collar.",
      "Stitched full-perimeter rubber cupsole ensures lasting wear.",
      "Perforations on toe box provide micro-breathability."
    ]
  },
  {
    id: "aero-compression-tights",
    name: "Aero Compression Training Tights",
    category: "apparel",
    price: 75,
    description: "Elite compression tights offering targeted muscle support and advanced moisture-wicking technology. Keeps you dry and energized through the most taxing training and running cycles.",
    images: ["/images/apparel_windbreaker.png"], // Reuses windbreaker for placeholder mesh
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Stealth Black", hex: "#121212" }
    ],
    rating: 4.7,
    reviewsCount: 42,
    inStock: false,
    featured: false,
    details: [
      "High-power elastane compression supports quadriceps and glutes.",
      "Sweat-wicking technical fabric dries in seconds.",
      "Flatlock seams prevent chafing over high-distance runs.",
      "Reflective accents ensure night visibility."
    ]
  },
  {
    id: "pro-vacuum-bottle",
    name: "Pro Vacuum Insulated Bottle",
    category: "accessories",
    price: 45,
    description: "Keep hydrated in premium style. Double-wall stainless steel insulation keeps your drinks ice cold for up to 24 hours or steaming hot for 12. Complete with leakproof magnetic cap and textured grip finish.",
    images: ["/images/accessory_backpack.png"], // Reuses backpack for accessory group
    sizes: ["24 oz", "32 oz"],
    colors: [
      { name: "Matte Black", hex: "#121212" },
      { name: "Ignition Crimson", hex: "#FF2E3B" },
      { name: "Pure White", hex: "#FFFFFF" }
    ],
    rating: 4.8,
    reviewsCount: 112,
    badge: "HOT ITEM",
    inStock: true,
    featured: false,
    details: [
      "Premium food-grade 18/8 stainless steel structure.",
      "Double-wall vacuum barrier blocks thermal conduction entirely.",
      "Durable powdered external coating feels dry and offers superior grip.",
      "Leakproof cap is magnetically held back while drinking."
    ]
  }
];

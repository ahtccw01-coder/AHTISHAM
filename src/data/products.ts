export interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  images: string[];
  category: string;
  description: string;
  features: string[];
  sizes: string[];
  colors: string[];
  isNew?: boolean;
  isLimited?: boolean;
  stock: number;
}

export const products: Product[] = [
  {
    id: "p1",
    name: "Heavyweight Oversized Tee",
    price: 45,
    rating: 4.8,
    reviews: 342,
    images: [
      "https://picsum.photos/seed/tee1/800/1000",
      "https://picsum.photos/seed/tee2/800/1000",
      "https://picsum.photos/seed/tee3/800/1000"
    ],
    category: "Tees",
    description: "Built for the everyday hustle. Our heavyweight oversized tee features premium 280gsm cotton, dropped shoulders, and a relaxed fit that drapes perfectly. Wear confidence.",
    features: [
      "100% Premium Heavyweight Cotton (280gsm)",
      "Oversized, relaxed boxy fit",
      "Dropped shoulders",
      "Pre-shrunk for zero shrinkage"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "White", "Washed Grey"],
    isNew: true,
    stock: 15
  },
  {
    id: "p2",
    name: "Essential Street Hoodie",
    price: 85,
    rating: 4.9,
    reviews: 512,
    images: [
      "https://picsum.photos/seed/hoodie1/800/1000",
      "https://picsum.photos/seed/hoodie2/800/1000"
    ],
    category: "Hoodies",
    description: "The ultimate streetwear staple. Crafted from ultra-soft 400gsm French terry, this hoodie features a double-lined hood, kangaroo pocket, and ribbed trims.",
    features: [
      "400gsm French Terry Cotton",
      "Double-lined hood",
      "Kangaroo pouch pocket",
      "Ribbed cuffs and hem"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "Sand", "Olive"],
    isLimited: true,
    stock: 7
  },
  {
    id: "p3",
    name: "Washed Cargo Pants",
    price: 95,
    rating: 4.7,
    reviews: 128,
    images: [
      "https://picsum.photos/seed/cargo1/800/1000",
      "https://picsum.photos/seed/cargo2/800/1000"
    ],
    category: "Bottoms",
    description: "Utility meets street. These cargo pants offer a relaxed fit with multiple functional pockets, adjustable cuffs, and a vintage wash finish.",
    features: [
      "Durable cotton twill",
      "6-pocket utility design",
      "Adjustable drawstring cuffs",
      "Vintage wash finish"
    ],
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Washed Black", "Khaki"],
    stock: 45
  },
  {
    id: "p4",
    name: "Graphic Boxy Tee",
    price: 50,
    rating: 4.6,
    reviews: 89,
    images: [
      "https://picsum.photos/seed/graphic1/800/1000"
    ],
    category: "Tees",
    description: "Make a statement. Featuring a bold back graphic and subtle chest logo, printed on our signature boxy fit tee.",
    features: [
      "100% Cotton",
      "High-density screen print",
      "Boxy fit",
      "Ribbed collar"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black"],
    stock: 20
  },
  {
    id: "p5",
    name: "Nylon Track Jacket",
    price: 110,
    rating: 4.9,
    reviews: 64,
    images: [
      "https://picsum.photos/seed/track1/800/1000"
    ],
    category: "Outerwear",
    description: "Lightweight layering for transitional weather. Water-resistant nylon, mesh lining, and a two-way zipper.",
    features: [
      "Water-resistant nylon shell",
      "Breathable mesh lining",
      "Two-way YKK zipper",
      "Elasticated cuffs"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Navy", "Black"],
    isNew: true,
    stock: 30
  },
  {
    id: "p6",
    name: "Signature Beanie",
    price: 25,
    rating: 4.8,
    reviews: 420,
    images: [
      "https://picsum.photos/seed/beanie1/800/1000"
    ],
    category: "Accessories",
    description: "The finishing touch. A classic ribbed knit beanie with our signature woven label.",
    features: [
      "100% Acrylic knit",
      "Fold-over cuff",
      "Woven logo label",
      "One size fits all"
    ],
    sizes: ["OS"],
    colors: ["Black", "Grey", "Orange"],
    stock: 100
  },
  {
    id: "p7",
    name: "Distressed Denim Jacket",
    price: 130,
    rating: 4.7,
    reviews: 112,
    images: [
      "https://picsum.photos/seed/denim1/800/1000"
    ],
    category: "Outerwear",
    description: "Vintage-inspired denim jacket with subtle distressing and a relaxed, drop-shoulder fit.",
    features: [
      "100% Cotton Denim",
      "Hand-distressed details",
      "Button closure",
      "Chest and side pockets"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: ["Light Blue Wash", "Washed Black"],
    stock: 12
  },
  {
    id: "p8",
    name: "Minimalist Zip Hoodie",
    price: 90,
    rating: 4.8,
    reviews: 215,
    images: [
      "https://picsum.photos/seed/ziphoodie1/800/1000"
    ],
    category: "Hoodies",
    description: "Everyday comfort. A clean, logo-free zip hoodie made from premium fleece.",
    features: [
      "Premium fleece interior",
      "YKK metal zipper",
      "Split kangaroo pocket",
      "Relaxed fit"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Heather Grey", "Black"],
    stock: 50
  }
];

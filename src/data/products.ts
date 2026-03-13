export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  category: string;
  size: "large" | "small";
  images: string[];
  info: string;
  impact: string;
  details: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Air Max Pulse",
    price: "$150",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1000&auto=format&fit=crop",
    category: "Running",
    size: "large",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=1000&auto=format&fit=crop"
    ],
    info: "One of two, woven together. Designed in collaboration with elite athletes, the Air Max Pulse is a tribute to the power of forward momentum. An homage to the connectors of communities, through acts of movement and care.",
    impact: "With every pair purchased, another identical pair is donated to someone in a local community shelter - a warm hug for those who need one most this winter.",
    details: "100% recycled mesh upper with woven jacquard decoration + synthetic overlays. Custom Air Max design. Fits true to size."
  },
  {
    id: "2",
    name: "Dunk Low Retro",
    price: "$110",
    image: "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1000&auto=format&fit=crop",
    category: "Lifestyle",
    size: "small",
    images: [
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=1000&auto=format&fit=crop"
    ],
    info: "A classic silhouette that transcends time. The Dunk Low Retro brings back the iconic color blocking and premium leather that made it a staple on the courts and the streets.",
    impact: "Every dollar you spend is a vote for a world you want to live in. With every single purchase made, 50% of profits are reinvested into local youth sports programs.",
    details: "Premium leather upper. Perforated toe box for breathability. Classic rubber cupsole."
  },
  {
    id: "3",
    name: "ZoomX Vaporfly",
    price: "$250",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1000&auto=format&fit=crop",
    category: "Racing",
    size: "small",
    images: [
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop"
    ],
    info: "Built for breaking records. The ZoomX Vaporfly features the most responsive foam and a full-length carbon fiber plate to propel you forward with every stride.",
    impact: "We believe in people, until they believe in themselves again. 10% of all Vaporfly sales go directly to funding track and field equipment for underfunded schools.",
    details: "ZoomX foam midsole. Full-length carbon fiber plate. Ultra-lightweight VaporWeave upper."
  },
  {
    id: "4",
    name: "Blazer Mid '77",
    price: "$105",
    image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1000&auto=format&fit=crop",
    category: "Classic",
    size: "large",
    images: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=2000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?q=80&w=1000&auto=format&fit=crop"
    ],
    info: "Vintage style, modern comfort. The Blazer Mid '77 delivers a timeless look with a retro midsole finish, making it look like you've been saving them for years.",
    impact: "With every pair purchased, another identical pair is donated to someone in a local community shelter - a warm hug for those who need one most this winter.",
    details: "Leather and synthetic upper. Vintage treatment on the midsole. Exposed foam on the tongue."
  }
];

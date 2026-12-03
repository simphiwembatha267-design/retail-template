import heavyTalk from "@/assets/Heavy-Talk.jpg";

// Black Tee Assets
import youVsYouBlackFront from "@/assets/YOUVSYOU-front(black).png";
import youVsYouBlackBack from "@/assets/YOUVSYOU-back(black).png";
import youVsYouBlackBoth from "@/assets/YOUVSYOU-front-back(black).png";
import ChaosTheoryBlackFront from "@/assets/ChaosTheory-front(black).png";
import ChaosTheoryBlackBack from "@/assets/ChaosTheory-back(black).png";
import ChaosTheoryBlackBoth from "@/assets/ChaosTheory-front-back(black).png";

// White Tee Assets
import youVsYouWhiteFront from "@/assets/YOUVSYOU-front(white).png";
import youVsYouWhiteBack from "@/assets/YOUVSYOU-back(white).png";
import youVsYouWhiteBoth from "@/assets/YOUVSYOU-front-back(white).png";
import ChaosTheoryWhiteFront from "@/assets/ChaosTheory-front(white).png";
import ChaosTheoryWhiteBack from "@/assets/ChaosTheory-back(white).png";
import ChaosTheoryWhiteBoth from "@/assets/ChaosTheory-front-back(white).png";

// Reflections Tee Assets
import reflectionsWhiteFront from "@/assets/Reflections-front(white).png";
import reflectionsWhiteBack from "@/assets/Reflections-back(white).png";
import reflectionsWhiteBoth from "@/assets/Reflections-front-back(white).png";

// Sweetclub Tee Assets
import sweetclubWhiteFront from "@/assets/Sweetclub-front(white).png";
import sweetclubWhiteBack from "@/assets/Sweetclub-back(white).png";
import sweetclubWhiteBoth from "@/assets/Sweetclub-front-back(white).png";

// Palmtrees Tee Assets
import palmtreesWhiteFront from "@/assets/Palmtrees-front(white).png";
import palmtreesWhiteBack from "@/assets/Palmtrees-back(white).png";
import palmtreesWhiteBoth from "@/assets/Palmtrees-front-back(white).png";



export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  category: "Tracksuits" | "Tees" | "Polos" | "Headwear";
  images: string[];
  badge?: "New" | "Best Seller" | "Low Stock";
  sizes: string[];
  stock: number;
  description: string;
  createdAt: number;
  sold: number;
};

export const products: Product[] = [
{
    id: "1",
    slug: "you-vs-you-tee-white",
    name: "YOU VS YOU Heavyweight Tee - White",
    price: 490,
    category: "Tees",
    images: [youVsYouWhiteFront, youVsYouWhiteBack, youVsYouWhiteBoth],
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    stock: 42,
    description:
      "Structured heavyweight cotton tee featuring front and back graphic prints with a clean boxy fit in white.",
    createdAt: 5,
    sold: 120,
  },
  {
    id: "2",
    slug: "you-vs-you-tee-black",
    name: "YOU VS YOU Heavyweight Tee - Black",
    price: 490,
    category: "Tees",
    images: [youVsYouBlackFront, youVsYouBlackBack, youVsYouBlackBoth],
    badge: "Best Seller",
    sizes: ["S", "M", "L", "XL"],
    stock: 42,
    description:
      "Structured heavyweight cotton tee featuring front and back graphic prints with a clean boxy fit in black.",
    createdAt: 4,
    sold: 640,
  },
    {
    id: "2",
    slug: "core-boxy-tee",
    name: "Core Boxy Tee", // or change to your product name
    price: 490,
    category: "Tees",
    images: [heavyTalk],
    badge: "Best Seller",
    sizes: ["S", "M", "L", "XL"],
    stock: 42,
    description:
      "Structured heavyweight cotton tee with a clean boxy fit.",
    createdAt: 4,
    sold: 640,
  },

   {
    id: "3",
    slug: "reflections-tee-white",
    name: "Reflections Heavyweight Tee - White",
    price: 490,
    category: "Tees",
    images: [reflectionsWhiteFront, reflectionsWhiteBack, reflectionsWhiteBoth],
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    stock: 42,
    description:
      "Structured heavyweight cotton tee featuring front and back graphic prints with a clean boxy fit in white.",
    createdAt: 5,
    sold: 120,
  },
  {
    id: "4",
    slug: "chaos-theory-tee-white",
    name: "ChaosTheory Heavyweight Tee - White",
    price: 490,
    category: "Tees",
    images: [ChaosTheoryWhiteFront, ChaosTheoryWhiteBack, ChaosTheoryWhiteBoth],
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    stock: 42,
    description:
      "Structured heavyweight cotton tee featuring front and back graphic prints with a clean boxy fit in white.",
    createdAt: 5,
    sold: 120,
  },
  {
    id: "5",
    slug: "chaos-theory-tee-black",
    name: "ChaosTheory Heavyweight Tee - Black",
    price: 490,
    category: "Tees",
    images: [ChaosTheoryBlackFront, ChaosTheoryBlackBack, ChaosTheoryBlackBoth],
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    stock: 42,
    description:
      "Structured heavyweight cotton tee featuring front and back graphic prints with a clean boxy fit in black.",
    createdAt: 5,
    sold: 120,
  },
{
    id: "6",
    slug: "sweetclub-tee-white",
    name: "Sweetclub Heavyweight Tee - White",
    price: 490,
    category: "Tees",
    images: [sweetclubWhiteFront, sweetclubWhiteBack, reflectionsWhiteBoth],
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    stock: 42,
    description:
      "Structured heavyweight cotton tee featuring front and back graphic prints with a clean boxy fit in white.",
    createdAt: 5,
    sold: 120,
  },
{
    id: "7",
    slug: "palmtrees-tee-white",
    name: "Palmtrees Heavyweight Tee - White",
    price: 490,
    category: "Tees",
    images: [palmtreesWhiteFront, palmtreesWhiteBack, palmtreesWhiteBoth],
    badge: "New",
    sizes: ["S", "M", "L", "XL"],
    stock: 42,
    description:
      "Structured heavyweight cotton tee featuring front and back graphic prints with a clean boxy fit in white.",
    createdAt: 5,
    sold: 120,
  },
  
];

export const categories = ["Tees"] as const;

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (v: number) =>
  new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(v);

export const WHATSAPP = "067 807 2044";
export const WHATSAPP_LINK = "https://wa.me/0678072044";


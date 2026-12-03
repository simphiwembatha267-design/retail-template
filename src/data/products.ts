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



const coverHero = { url: "" };
const creamJersey = { url: "" };
const blackLongsleeveFront = { url: "" };
const blackLongsleeveBack = { url: "" };
const storeEditorial = { url: "" };
const blackTracksuit = { url: "" };
const greenPoloFront = { url: "" };
const greenPoloStreet = { url: "" };
const logoCap = { url: "" };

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
    slug: "west-street-polo",
    name: "Main Street Polo",
    price: 520,
    category: "Polos",
    images: [greenPoloStreet.url, greenPoloFront.url],
    badge: "New",
    sizes: ["S", "M", "L", "XL", "2XL"],
    stock: 33,
    description:
      "Green polo with the A.L.O.N.E shoulder tape, photographed on the street. Built for everyday wear.",
    createdAt: 6,
    sold: 95,
  },
  {
    id: "7",
    slug: "yaconsa-striped-polo",
    name: "Yaconsa Striped Polo",
    price: 650,
    category: "Polos",
    images: [coverHero.url, storeEditorial.url],
    sizes: ["S", "M", "L", "XL"],
    stock: 7,
    description:
      "Black-and-white striped polo with the encircled A monogram. A statement piece with classic collar detail.",
    createdAt: 2,
    sold: 76,
  },
  {
    id: "8",
    slug: "encircled-a-bucket-hat",
    name: "Encircled A Bucket Hat",
    price: 320,
    category: "Headwear",
    images: [blackLongsleeveBack.url, logoCap.url],
    sizes: ["One Size"],
    stock: 0,
    description: "White bucket hat with A.L.O.N.E vertical branding. Lightweight cotton with a structured brim.",
    createdAt: 1,
    sold: 260,
  },
];

export const categories = ["Tracksuits", "Tees", "Polos", "Headwear"] as const;

export const findProduct = (slug: string) => products.find((p) => p.slug === slug);

export const formatPrice = (v: number) =>
  new Intl.NumberFormat("en-ZA", {
    style: "currency",
    currency: "ZAR",
    maximumFractionDigits: 0,
  }).format(v);

export const WHATSAPP = "067 807 2044";
export const WHATSAPP_LINK = "https://wa.me/0678072044";


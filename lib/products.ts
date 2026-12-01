export type Product = {
  id: string;
  name: string;
  price: number;
  tag: string;
  image: string;
  description: string;
  category: string;
  rating: number;
  reviews: number;
  benefits: { text: string }[];
  ingredients: string;
  howToUse: string;
  secondaryImage?: string;
};

export const ALL_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    name: "Ankh Silver Pendant",
    price: 45,
    tag: "Royal Choice",
    image: "/prod-1.jpg",
    description:
      "A magnificent hand-crafted sterling silver Ankh pendant, symbol of eternal life in ancient Egyptian mythology. Each piece is individually finished to a mirror polish and hung on an 18-inch silver chain.",
    category: "Jewellery",
    rating: 4.9,
    reviews: 87,
    benefits: [
      { text: "925 Sterling Silver" },
      { text: "Handcrafted in Egypt" },
      { text: "Certificate of Authenticity" },
    ],
    ingredients: "925 Sterling Silver, Rhodium Plated Finish",
    howToUse:
      "Store in the provided anti-tarnish pouch when not in use. Avoid contact with perfume and water.",
  },
  {
    id: "prod-2",
    name: "Nile Lotus Silver Ring",
    price: 55,
    tag: "Best Seller",
    image: "/prod-2.jpg",
    description:
      "Inspired by the sacred blue lotus of the Nile, this adjustable sterling silver ring features a delicately engraved lotus blossom. A timeless symbol of rebirth and beauty, now available for the Australian market.",
    category: "Jewellery",
    rating: 4.8,
    reviews: 143,
    benefits: [
      { text: "925 Sterling Silver" },
      { text: "Adjustable Band" },
      { text: "Artisan Engraved" },
    ],
    ingredients: "925 Sterling Silver",
    howToUse:
      "Gently adjust band size as needed. Wipe with a soft polishing cloth to restore shine.",
  },
  {
    id: "prod-3",
    name: "Scarab Silver Bracelet",
    price: 60,
    tag: "New Arrival",
    image: "/prod-3.jpg",
    description:
      "The sacred scarab beetle was the ultimate Egyptian symbol of good luck and protection. This articulated silver bracelet links twelve individual scarab charms, each engraved with hieroglyphic detail.",
    category: "Jewellery",
    rating: 4.7,
    reviews: 62,
    benefits: [
      { text: "925 Sterling Silver" },
      { text: "12 Scarab Charms" },
      { text: "Lobster Clasp Closure" },
    ],
    ingredients: "925 Sterling Silver, Rhodium Plated Detail",
    howToUse: "Fasten with lobster clasp. Store flat in the provided pouch.",
  },
  {
    id: "prod-4",
    name: "Eye of Horus Silver Necklace",
    price: 75,
    tag: "Aussie Favorite",
    image: "/prod-4.jpg",
    description:
      "The Eye of Horus is ancient Egypt's most powerful protective symbol. This statement necklace features a large, hand-engraved Eye of Horus pendant set on a 22-inch sterling silver box chain.",
    category: "Jewellery",
    rating: 4.9,
    reviews: 201,
    benefits: [
      { text: "925 Sterling Silver" },
      { text: "22-inch Box Chain" },
      { text: "Gift-Ready Packaging" },
    ],
    ingredients: "925 Sterling Silver",
    howToUse:
      "Fasten with lobster clasp. Clean with a silver polishing cloth and store in the anti-tarnish bag.",
  },
  {
    id: "prod-6",
    name: "Kings of Egypt Silver Pendant",
    price: 150,
    tag: "Royal Heritage",
    image: "/assets/new-kings-of-egypt-pendant.jpg",
    secondaryImage: "/assets/secondary-kings-of-egypt.jpg",
    description:
      "This exquisite silver pendant captures the essence of Egyptian royalty. Featuring a classic cartouche design with royal figures, it represents the power and legacy of the Pharaohs.",
    category: "Collectibles",
    rating: 5.0,
    reviews: 28,
    benefits: [
      { text: "Authentic Cartouche Design" },
      { text: "925 Sterling Silver" },
      { text: "Limited Royal Edition" },
    ],
    ingredients: "925 Sterling Silver",
    howToUse: "Wear with pride. Avoid contact with harsh chemicals.",
  },
  {
    id: "prod-7",
    name: "Ankh Cartouche Silver Pendant",
    price: 130,
    tag: "Eternal Life",
    image: "/assets/new-ankh-cartouche.jpg",
    secondaryImage: "/assets/ankh-cartouche-pendant.jpg",
    description:
      "The Ankh, symbol of life, beautifully encased in a traditional Egyptian cartouche. Handcrafted from premium silver with gold-toned accents for a truly luxurious look.",
    category: "Gift Sets",
    rating: 4.9,
    reviews: 56,
    benefits: [
      { text: "Symbol of Life" },
      { text: "Two-Tone Silver/Gold Style" },
      { text: "925 Sterling Silver" },
    ],
    ingredients: "925 Sterling Silver, Gold-Plated Accents",
    howToUse: "Perfect for daily wear or special royal occasions.",
  },
  {
    id: "prod-8",
    name: "Tutankhamun Silver Mask Pendant",
    price: 160,
    tag: "Golden Pharaoh",
    image: "/assets/new-tutankhamun.jpg",
    secondaryImage: "/assets/tutankhamun-pendant.jpg",
    description:
      "A stunning silver recreation of the world-famous death mask of Tutankhamun. This pendant is a masterpiece of craftsmanship, capturing every detail of the boy king's iconic features.",
    category: "Collectibles",
    rating: 5.0,
    reviews: 84,
    benefits: [
      { text: "Iconic Pharaoh Mask" },
      { text: "Highly Detailed Relief" },
      { text: "Premium 925 Silver" },
    ],
    ingredients: "925 Sterling Silver",
    howToUse: "Keep in a velvet pouch when not in use to protect the fine details.",
  },
  {
    id: "prod-9",
    name: "Thoth (Humanoid) Silver Pendant",
    price: 140,
    tag: "Mystical Magic",
    image: "/assets/new-thoth-humanoid.jpg",
    secondaryImage: "/assets/thoth-pendant.jpg",
    description:
      "A unique depiction of Thoth in humanoid form, holding the symbols of knowledge. This large-format silver pendant is a statement piece for those who appreciate ancient Egyptian mysticism.",
    category: "Collectibles",
    rating: 4.8,
    reviews: 31,
    benefits: [
      { text: "Detailed Humanoid Form" },
      { text: "Large Statement Piece" },
      { text: "Hand-Crafted in Egypt" },
    ],
    ingredients: "925 Sterling Silver",
    howToUse: "Avoid wearing while swimming or in high-humidity environments.",
  },
  {
    id: "prod-10",
    name: "The Pharaoh King Silver Pendant",
    price: 155,
    tag: "Royal Profile",
    image: "/assets/new-pharaoh-king-v2.jpg",
    secondaryImage: "/assets/pharaoh-king-pendant.jpg",
    description:
      "A stunning silver cartouche featuring the side profile of a Pharaoh King in raised gold relief. A symbol of leadership and divine authority from the ancient world.",
    category: "Collectibles",
    rating: 5.0,
    reviews: 18,
    benefits: [
      { text: "Gold-Plated Relief" },
      { text: "Hand-Chased Border" },
      { text: "925 Sterling Silver" },
    ],
    ingredients: "925 Sterling Silver, Gold Accents",
    howToUse: "Keep polished with a soft cloth. Store in the provided luxury box.",
  },
  {
    id: "prod-11",
    name: "Golden Scarab Ankh Pendant",
    price: 170,
    tag: "Divine Protection",
    image: "/assets/new-golden-scarab.jpg",
    secondaryImage: "/assets/golden-scarab-ankh.jpg",
    description:
      "A powerful combination of the Ankh and the Scarab. This pendant features a solid gold-toned scarab beetle set within a silver Ankh frame, representing life and transformation.",
    category: "Gift Sets",
    rating: 4.9,
    reviews: 24,
    benefits: [
      { text: "Scarab and Ankh Combined" },
      { text: "High-Contrast Two-Tone" },
      { text: "Authentic Egyptian Symbolism" },
    ],
    ingredients: "925 Sterling Silver, Gold-Toned Body",
    howToUse: "A perfect statement piece for special occasions.",
  },
  {
    id: "prod-12",
    name: "Queen Nefertiti Silver Pendant",
    price: 145,
    tag: "Iconic Beauty",
    image: "/assets/new-nefertiti.jpg",
    secondaryImage: "/assets/nefertiti-pendant.jpg",
    description:
      "The legendary beauty of Queen Nefertiti captured in 925 sterling silver. Her iconic crown is finished with a rich gold plating, highlighting the elegance of the 'Beautiful One Has Come'.",
    category: "Jewellery",
    rating: 5.0,
    reviews: 45,
    benefits: [
      { text: "Iconic Nefertiti Bust" },
      { text: "Gold-Plated Crown" },
      { text: "Exquisite Detail" },
    ],
    ingredients: "925 Sterling Silver, Gold Plating",
    howToUse: "Store in a dry, dark place to preserve the gold finish.",
  },
  {
    id: "prod-13",
    name: "The Pharaonic Cat (Bastet) Pendant",
    price: 135,
    tag: "Sacred Guardian",
    image: "/assets/new-cat-pendant.jpg",
    secondaryImage: "/assets/pharaonic-cat-pendant.jpg",
    description:
      "Inspired by the goddess Bastet, this silver cat pendant features a graceful seated pose with gold accents on its hindquarters. A symbol of protection, home, and fertility.",
    category: "Collectibles",
    rating: 4.7,
    reviews: 39,
    benefits: [
      { text: "Inspired by Bastet" },
      { text: "Elegant Seated Form" },
      { text: "Sterling Silver with Gold" },
    ],
    ingredients: "925 Sterling Silver, Gold Accents",
    howToUse: "Clean gently with a soft cloth to avoid scratching the gold details.",
  },
  {
    id: "prod-14",
    name: "Bell of Lotus Silver Pendant",
    price: 125,
    tag: "Purity & Rebirth",
    image: "/assets/new-bell-of-lotus.jpg",
    secondaryImage: "/assets/bell-of-lotus.jpg",
    description:
      "A unique lotus flower designed as a bell-shaped pendant. Hand-crafted silver petals descend from a gold-toned crown, symbolizing the daily rebirth of the sun.",
    category: "Gift Sets",
    rating: 4.8,
    reviews: 21,
    benefits: [
      { text: "Unique Bell Design" },
      { text: "Sacred Lotus Petals" },
      { text: "925 Sterling Silver" },
    ],
    ingredients: "925 Sterling Silver, Gold-Toned Top",
    howToUse: "The perfect gift for a new beginning or celebration of beauty.",
  },
  {
    id: "prod-15",
    name: "Pyramids Silver Pendant",
    price: 115,
    tag: "Ancient Wonder",
    image: "/assets/new-pyramids.jpg",
    secondaryImage: "/assets/secondary-pyramids.jpg",
    description:
      "A magnificent tribute to the ancient wonders of Egypt. This sterling silver pendant features a detailed, textured design of the Great Pyramids, symbolizing eternity, strength, and monumental achievement.",
    category: "Collectibles",
    rating: 4.9,
    reviews: 42,
    benefits: [
      { text: "Iconic Pyramids Design" },
      { text: "Detailed Texture" },
      { text: "925 Sterling Silver" },
    ],
    ingredients: "925 Sterling Silver, Tri-Tone Finish",
    howToUse: "Keep polished and wear as a statement of enduring strength.",
  },
  {
    id: "prod-16",
    name: "The Last Pharaoh Silver Pendant",
    price: 165,
    tag: "Royal Legacy",
    image: "/assets/new-pharaoh-king-pendant.jpg",
    secondaryImage: "/assets/secondary-last-pharaoh.jpg",
    description:
      "A stunning silver tribute to the last of the great Pharaohs. This intricately designed pendant showcases the enduring legacy of ancient Egyptian royalty, perfect for those who carry the spirit of leadership.",
    category: "Collectibles",
    rating: 5.0,
    reviews: 34,
    benefits: [
      { text: "Exclusive Royal Design" },
      { text: "Detailed Relief" },
      { text: "925 Sterling Silver" },
    ],
    ingredients: "925 Sterling Silver, Dark Antique Finish",
    howToUse: "Wear proudly as a symbol of power and history.",
  },
];

export function getProductById(id: string): Product | undefined {
  return ALL_PRODUCTS.find((p) => p.id === id);
}

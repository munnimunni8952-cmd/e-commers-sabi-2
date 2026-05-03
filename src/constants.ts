export const BRAND_COLORS = {
  black: '#0a0a0a',
  gold: '#d4af37',
  white: '#f5f5f5',
  goldGlow: 'rgba(212, 175, 55, 0.4)',
};

export const NAVIGATION_LINKS = [
  { name: 'Home', href: '#' },
  { name: 'Shop', href: '#' },
  { name: 'Collections', href: '#' },
  { name: 'About', href: '#' },
  { name: 'Contact', href: '#' },
];

export const PRODUCTS = [
  {
    id: "prod_1",
    name: "Royal Chronograph Gold",
    price: 12500,
    currency: "$",
    description: "Handcrafted with 18k yellow gold and featuring a precision automatic movement, the Royal Chronograph is the ultimate statement of success.",
    image: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Watches",
    featured: true,
    stock: 5
  },
  {
    id: "prod_2",
    name: "Classic Noir Timepiece",
    price: 8900,
    currency: "$",
    description: "Elegant minimalism meets technical perfection. The Classic Noir features a matte black finish with polished silver accents.",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1508685096489-7a669f1bd446?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Watches",
    featured: true,
    stock: 12
  },
  {
    id: "prod_3",
    name: "Aura Diamond Bracelet",
    price: 5200,
    currency: "$",
    description: "Woven from the finest threads of platinum and studded with conflict-free diamonds, the Aura bracelet radiates pure class.",
    image: "https://images.unsplash.com/photo-1573408302185-9127ffed2784?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1573408302185-9127ffed2784?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1602751584412-7005a0a27540?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Bracelets",
    featured: false,
    stock: 8
  },
  {
    id: "prod_4",
    name: "Midnight Scent de Lux",
    price: 450,
    currency: "$",
    description: "An intoxicating blend of rare oud, dark vanilla, and sandalwood. A scent that lingers in the memory of those who pass by.",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Perfumes",
    featured: false,
    stock: 25
  },
  {
    id: "prod_5",
    name: "Elite Aviators Gold",
    price: 1200,
    currency: "$",
    description: "Protect your vision with style. These aviators feature polarized Zeiss lenses and a titanium frame dipped in 24k gold.",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1511499767390-a7335958648d?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Sunglasses",
    featured: true,
    stock: 15
  },
  {
    id: "prod_6",
    name: "Signature Leather Wallet",
    price: 750,
    currency: "$",
    description: "Crafted from hand-selected full-grain Italian leather, this wallet ages beautifully, developing a unique patina over time.",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=1200",
    images: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1614859130107-1bc59223788a?auto=format&fit=crop&q=80&w=1200"
    ],
    category: "Wallets",
    featured: false,
    stock: 30
  },
];

export const CATEGORIES = [
  { name: "Watches", icon: "Watch" },
  { name: "Sunglasses", icon: "Glasses" },
  { name: "Bracelets", icon: "Gem" },
  { name: "Perfumes", icon: "Flame" },
  { name: "Wallets", icon: "Wallet" },
  { name: "Cufflinks", icon: "Minimize2" },
];

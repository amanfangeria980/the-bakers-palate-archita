// Centralised content for The Baker's Palate.
//
// Each cake has BOTH:
//   - `image`    → local path under /public/cakes (real Archita photo)
//   - `fallback` → curated Unsplash URL used until the local file is dropped in
// The <CakeImage /> component swaps automatically. Drop the photos into
// /public/cakes/ with the exact filenames in the README and they'll appear.

export type Cake = {
  slug: string;
  name: string;
  category:
    | "Signature"
    | "Wedding"
    | "Anniversary"
    | "Birthday"
    | "Theme"
    | "Cupcakes"
    | "Donuts"
    | "Brownies";
  description: string;
  flavour: string;
  image: string;
  fallback: string;
  tags: string[];
  feature?: boolean;
};

export const cakes: Cake[] = [
  {
    slug: "butterfly-bows",
    name: "Butterfly & Bows",
    category: "Signature",
    description:
      "Soft white buttercream finished with hand-piped scallops, pearls and satin black bows — crowned with a mirrored gold butterfly topper. Baked as a Mother's Day surprise.",
    flavour: "Cherry Chocolate Truffle",
    image: "/cakes/butterfly-bows.jpg",
    fallback:
      "https://images.unsplash.com/photo-1623428454614-abaf00244e52?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Pearls & Bows", "Mother's Day"],
    feature: true,
  },
  {
    slug: "fifty-fabulous",
    name: "Fifty & Fabulous",
    category: "Birthday",
    description:
      "Ivory buttercream, gilded with edible gold leaf, and a dramatic cluster of black-and-gold chocolate spheres. Because fifty deserves nothing less than pure luxury.",
    flavour: "Mix Fruit",
    image: "/cakes/fifty-fabulous.jpg",
    fallback:
      "https://images.unsplash.com/photo-1562440499-64c9a111f713?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Milestone", "Black & Gold"],
    feature: true,
  },
  {
    slug: "whispers-of-blue",
    name: "Whispers of Blue",
    category: "Birthday",
    description:
      "Whispers of blue, touches of golden, and a whole lot of love — soft watercolour buttercream with gold-leaf flecks and metallic spheres.",
    flavour: "Mix Fruit",
    image: "/cakes/whispers-of-blue.jpg",
    fallback:
      "https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Watercolour", "Gold Spheres"],
    feature: true,
  },
  {
    slug: "chocolate-main-character",
    name: "Chocolate is the Main Character",
    category: "Signature",
    description:
      "Dark chocolate ganache drip loaded with Cadbury, Oreo, hazelnut truffles and edible gold — for the days only chocolate will do.",
    flavour: "Belgian Dark Chocolate",
    image: "/cakes/chocolate-main-character.jpg",
    fallback:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Loaded", "Chocolate"],
    feature: true,
  },
  {
    slug: "welcome-home",
    name: "Welcome Home",
    category: "Theme",
    description:
      "A travel-themed welcome cake for a family reunion — sky-blue buttercream, edible passport, flags and a tiny plane charting the journey back.",
    flavour: "Mix Fruit",
    image: "/cakes/welcome-home.jpg",
    fallback:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Custom Theme", "Storytelling"],
  },
  {
    slug: "ajay-pooja-anniversary",
    name: "Ajay ❤️ Pooja · 25th Anniversary",
    category: "Anniversary",
    description:
      "Three-tier silver anniversary cake with wafer-paper ruffles, fresh red roses, baby's breath and gilded butterflies. Top tier strawberry-white chocolate mousse, bottom tier mix fruit.",
    flavour: "Strawberry White-Chocolate Mousse + Mix Fruit",
    image: "/cakes/ajay-pooja-anniversary.jpg",
    fallback:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Tiered", "Heirloom"],
  },
  {
    slug: "labubu-birthday",
    name: "Labubu Birthday",
    category: "Theme",
    description:
      "Soft pastel pink buttercream with hand-piped ruffles, satin bows, pearl detailing and a cast of Labubu characters on top — a little moment of happiness captured in a cake.",
    flavour: "Chocolate Strawberry",
    image: "/cakes/labubu-birthday.jpg",
    fallback:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Kids", "Pastel"],
  },
  {
    slug: "kesar-pista-thandai",
    name: "Kesar Pista Thandai",
    category: "Signature",
    description:
      "A festive Indian-fusion bake — soft kesar-pista sponge layered with creamy thandai ganache. Saffron warmth, pista richness, and those nostalgic Holi notes in every bite.",
    flavour: "Kesar Pista with Thandai Ganache",
    image: "/cakes/kesar-pista-thandai.jpg",
    fallback:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Indian Fusion", "Seasonal"],
  },
  {
    slug: "sofia-the-first",
    name: "Sofia the First",
    category: "Theme",
    description:
      "Lilac drip on lavender buttercream with sugar pearls, glitter stars and a Sofia the First topper — bringing little birthday dreams to life.",
    flavour: "Chocolate Mousse",
    image: "/cakes/sofia-the-first.jpg",
    fallback:
      "https://images.unsplash.com/photo-1535141192574-5d4897c12636?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Kids", "Drip"],
  },
  {
    slug: "strawberry-shortcake",
    name: "Strawberry Shortcake",
    category: "Signature",
    description:
      "Soft sponge crowned with whipped strawberry cream, glossy strawberry coulis, fresh seasonal strawberries and gold pearls. Light, balanced and full of natural flavour.",
    flavour: "Strawberry Shortcake",
    image: "/cakes/strawberry-shortcake.jpg",
    fallback:
      "https://images.unsplash.com/photo-1557925923-cd4648e211a0?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Fruit", "Light"],
  },
  {
    slug: "caramel-almond-tier",
    name: "Caramel Almond Two-Tier",
    category: "Signature",
    description:
      "A fresh take on a classic — two-tier dry cake soaked in caramel, scattered with almonds and dressed in soft florals and gold spheres. Rich, nutty, baked to perfection.",
    flavour: "Caramel Almond",
    image: "/cakes/caramel-almond-tier.jpg",
    fallback:
      "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Dry Cake", "Tiered"],
  },
  {
    slug: "filled-donuts",
    name: "Stuffed Donuts",
    category: "Donuts",
    description:
      "Soft, fluffy filled donuts — half glazed in Cookies & Cream with an Oreo crown, half slathered in Nutella with chopped hazelnuts. One bite turns into the whole box.",
    flavour: "Cookies & Cream + Choco Hazelnut",
    image: "/cakes/filled-donuts.jpg",
    fallback:
      "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Box of 6", "Indulgent"],
  },
  {
    slug: "chocolate-cupcakes",
    name: "Cookies & Nutella Cupcakes",
    category: "Cupcakes",
    description:
      "Two flavours, one box — Cookies & Cream cupcakes topped with whole Oreos and chocolate drizzle, alongside Choco-Nutella cupcakes finished with toasted hazelnuts.",
    flavour: "Cookies & Cream + Choco Nutella",
    image: "/cakes/chocolate-cupcakes.jpg",
    fallback:
      "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Box of 6", "Two Flavours"],
  },
  {
    slug: "buttercream-rosettes",
    name: "Buttercream Rosettes",
    category: "Birthday",
    description:
      "Square sponge framed in piped mocha and white buttercream rosettes, finished with gold pearls and a gold birthday topper. Soft, classic, photo-ready.",
    flavour: "Chocolate Mousse",
    image: "/cakes/buttercream-rosettes.jpg",
    fallback:
      "https://images.unsplash.com/photo-1586788224331-947f68671cf1?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Piped", "Classic"],
  },
  // Placeholder slots — drop in real photos to replace.
  {
    slug: "rose-pistachio-tier",
    name: "Rose & Pistachio Tier",
    category: "Wedding",
    description:
      "Two-tier vanilla-rose sponge layered with pistachio cream, finished with edible rose petals and gold leaf.",
    flavour: "Rose & Pistachio",
    image: "/cakes/rose-pistachio-tier.jpg",
    fallback:
      "https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Floral", "Tiered"],
  },
  {
    slug: "fudge-brownie-stack",
    name: "Fudge Brownie Stack",
    category: "Brownies",
    description:
      "Dense, fudgy eggless brownies with a crackly top — boxed by the dozen or stacked into a cake.",
    flavour: "Dark Chocolate",
    image: "/cakes/fudge-brownie-stack.jpg",
    fallback:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=1200&q=80&auto=format&fit=crop",
    tags: ["Eggless", "Chocolate", "Gift Box"],
  },
];

export const categories = [
  { name: "Signature", count: cakes.filter((c) => c.category === "Signature").length, color: "bg-blush-200 text-cocoa-700" },
  { name: "Anniversary", count: cakes.filter((c) => c.category === "Anniversary").length, color: "bg-cream-200 text-cocoa-700" },
  { name: "Wedding", count: cakes.filter((c) => c.category === "Wedding").length, color: "bg-cream-200 text-cocoa-700" },
  { name: "Birthday", count: cakes.filter((c) => c.category === "Birthday").length, color: "bg-butter-200 text-cocoa-700" },
  { name: "Theme", count: cakes.filter((c) => c.category === "Theme").length, color: "bg-pistachio-200 text-cocoa-700" },
  { name: "Cupcakes", count: cakes.filter((c) => c.category === "Cupcakes").length, color: "bg-blush-300 text-cocoa-700" },
  { name: "Donuts", count: cakes.filter((c) => c.category === "Donuts").length, color: "bg-butter-300 text-cocoa-700" },
  { name: "Brownies", count: cakes.filter((c) => c.category === "Brownies").length, color: "bg-cocoa-100 text-cocoa-700" },
];

export const testimonials = [
  {
    name: "Pooja & Ajay",
    location: "Ludhiana",
    text: "Our 25th anniversary cake was breathtaking. The wafer-paper textures, the fresh roses, the strawberry mousse top tier — guests are still talking about it. Archita made our silver feel like a wedding all over again.",
    cake: "Ajay ❤️ Pooja · 25th Anniversary",
  },
  {
    name: "Simran K.",
    location: "Model Town, Ludhiana",
    text: "The Butterfly & Bows cake I ordered for Mum's birthday was a moment. The cherry chocolate truffle was rich without being heavy — and you genuinely could not tell it was eggless.",
    cake: "Butterfly & Bows",
  },
  {
    name: "Manpreet S.",
    location: "Civil Lines",
    text: "I'm fussy about eggless cakes — most are dry. Archita's are pillowy and moist. The Fifty & Fabulous she made for my mother-in-law had everyone asking for her number.",
    cake: "Fifty & Fabulous",
  },
  {
    name: "Harleen B.",
    location: "BRS Nagar",
    text: "Customised a welcome-home cake when my brother flew back from Toronto. The little passport, plane, the flags — every detail mattered. He almost didn't want to cut it.",
    cake: "Welcome Home",
  },
];

export const process = [
  {
    step: "01",
    title: "Slide into the DMs",
    body: "Tell me your occasion, vibe, flavour preferences and headcount. Pinterest boards welcome.",
  },
  {
    step: "02",
    title: "We co-design",
    body: "I'll send back a sketch, a quote and a timeline. We tweak until it feels exactly right.",
  },
  {
    step: "03",
    title: "Baked fresh",
    body: "Your cake is baked, layered and finished in my home kitchen 24–48 hours before pickup.",
  },
  {
    step: "04",
    title: "Pickup & delight",
    body: "Collect from Ludhiana or arrange a careful local drop-off. Then watch faces light up.",
  },
];

export const stats = [
  { label: "Eggless, always", value: "100%" },
  { label: "Cake categories", value: "8" },
  { label: "Typical lead time", value: "2–3 days" },
  { label: "Home kitchen", value: "1 of 1" },
];

export const faqs = [
  {
    q: "Are the cakes really 100% eggless?",
    a: "Yes — every single bake. No eggs, no compromises on texture. I've spent years perfecting eggless recipes that are pillowy, moist and never dense.",
  },
  {
    q: "How much notice do you need?",
    a: "Two to three days for most cakes. Tiered and fondant pieces need a week. For weddings & anniversaries, please reach out 3–4 weeks ahead so we can plan properly.",
  },
  {
    q: "Do you deliver?",
    a: "Pickup from my home kitchen in Ludhiana is the default. I can arrange a careful local drop-off within Ludhiana for an additional fee.",
  },
  {
    q: "Can I see allergens / ingredients?",
    a: "Always. I'll share a full ingredient list before confirming any order, and can accommodate nut-free, dairy-light and vegan requests where possible.",
  },
  {
    q: "What are your price ranges?",
    a: "Half-kilo signature cakes start at ₹950. Custom designs, fondant work and tiered cakes are quoted individually based on detailing and serving size.",
  },
];

export const brand = {
  name: "The Baker's Palate",
  tagline: "Custom, eggless, made with love in Ludhiana",
  owner: "Archita Jain",
  city: "Ludhiana, Punjab",
  instagram: "https://www.instagram.com/thebakerspalate_tbp",
  instagramHandle: "@thebakerspalate_tbp",
  ownerInstagram: "https://www.instagram.com/archita_jain26",
  ownerHandle: "@archita_jain26",
  email: "hello@thebakerspalate.in",
  whatsappNumber: "+91 98XXX XXXXX",
};

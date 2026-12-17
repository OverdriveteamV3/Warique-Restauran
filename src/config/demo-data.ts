import type { Category, ModifierGroup, Product } from "@/types/catalog";
import { demoBusiness } from "@/config/business";
import { VEGETARIAN_TAG } from "@/lib/catalog/dietary";
import { slugify } from "@/lib/utils";

const vegetarianProductNames = new Set([
  "Ensalada de Aguacate",
  "Ensalada Warique",
  "Papa a la Huancaína",
  "Yuca a la Huancaína",
  "Chicha Morada",
  "Maduros",
  "Arroz and Frijoles",
  "French Fries",
  "Yuca Frita",
  "Tostones",
  "Avocado Slices",
  "Salsa Criolla",
]);

const categoryDefinitions = [
  ["ceviches", "Ceviches", "Fresh fish and seafood in leche de tigre.", "/demo/products/ceviches.jpg"],
  ["appetizers", "Appetizers", "Anticuchos, empanadas, and Peruvian bites.", "/demo/products/appetizers.jpg"],
  ["soups", "Soups", "Aguadito, parihuela, and chupe de camarones.", "/demo/products/soups.jpg"],
  ["salads", "Salads", "Crisp greens, avocado, and house dressing.", "/demo/products/salads.jpg"],
  ["main-courses", "Main Courses", "Lomo saltado, ají de gallina, and Peruvian classics.", "/demo/products/main-courses.jpg"],
  ["pollo-a-la-brasa", "Pollo a la Brasa", "Jungle-seasoned rotisserie chicken.", "/demo/products/pollo-a-la-brasa.jpg"],
  ["rice-and-noodles", "Rice & Noodles", "Chaufa fried rice and tallarines.", "/demo/products/rice-and-noodles.jpg"],
  ["seafood", "Seafood", "Jalea, sudado, and fish specialties.", "/demo/products/seafood.jpg"],
  ["beverages", "Beverages", "Chicha morada and refreshing pours.", "/demo/products/beverages.jpg"],
  ["desserts", "Desserts", "Picarones, tres leches, and lucuma ice cream.", "/demo/products/desserts.jpg"],
  ["sides", "Sides", "Maduros, yuca, rice, and beans.", "/demo/products/sides.jpg"],
] as const;

export const categories: Category[] = categoryDefinitions.map(([slug, name, description, image], index) => ({
  id: `00000000-0000-4000-8000-1000000000${String(index + 1).padStart(2, "0")}`,
  businessId: demoBusiness.id,
  name,
  slug,
  description,
  image,
  sortOrder: index,
}));

const chaufaProtein: ModifierGroup = {
  id: "chaufa-protein",
  name: "Protein",
  required: true,
  minimum: 1,
  maximum: 1,
  options: [
    { id: "vegetables", name: "Vegetables", priceCents: 0 },
    { id: "carne", name: "Beef", priceCents: 200 },
    { id: "pollo", name: "Chicken", priceCents: 200 },
    { id: "shrimp", name: "Shrimp", priceCents: 500 },
  ],
};

const polloSides: ModifierGroup = {
  id: "pollo-side",
  name: "Choose a side",
  required: true,
  minimum: 1,
  maximum: 1,
  options: [
    { id: "maduros", name: "Maduros", priceCents: 0 },
    { id: "arroz-frijoles", name: "Arroz and Frijoles", priceCents: 200 },
    { id: "fries", name: "French Fries", priceCents: 0 },
    { id: "yuca", name: "Yuca Frita", priceCents: 0 },
    { id: "tostones", name: "Tostones", priceCents: 0 },
    { id: "arroz-blanco", name: "Arroz Blanco", priceCents: 0 },
    { id: "avocado", name: "Avocado Slices", priceCents: 0 },
    { id: "salsa", name: "Salsa Criolla", priceCents: 0 },
  ],
};

const descriptions: Record<string, string> = {
  "Ceviche de Pescado":
    "Peru's national dish — fresh fish marinated in leche de tigre with sweet potato, canchita, and Peruvian corn.",
  "Ceviche Mixto":
    "Fish, shrimp, and calamari in rocotto leche de tigre with sweet potato, corn, and canchita.",
  "Ceviche Warique": "House ceviche with our signature tiger's milk and classic garnishes.",
  "Leche de Tigre": "Refreshing citrus-marinated fish and seafood — the soul of Peruvian ceviche.",
  "Yuca a la Huancaína": "Fried yuca with huancaína sauce, lettuce, and hard-boiled egg.",
  "Papa a la Huancaína": "Boiled potato with creamy huancaína sauce over lettuce and egg.",
  Anticuchos: "Grilled veal heart skewers with potatoes, Peruvian corn, and fries.",
  "Tamal Criollo": "Yellow corn tamal stuffed with chicken, served with salsa criolla.",
  "Empanadas de Pollo o Carne": "Two pastry turnovers — chicken or beef.",
  "Trio Marino": "Fish calamari, causita tuna, and fish ceviche.",
  "Aguadito de Pollo": "Cilantro chicken soup with potatoes, peas, carrots, corn, and rice.",
  Salchipapa: "Kosher sausage with french fries.",
  "Ensalada Warique": "Lettuce, corn, cucumber, tomato, avocado, cranberries, and quinoa.",
  "Ensalada de Aguacate": "Avocado salad with fresh vegetables and house dressing.",
  "Lomo Saltado":
    "Stir-fried beef tenderloin with onion, tomato, cilantro, soy, and fries — served with white rice.",
  "Pollo Saltado": "Peruvian-style stir-fried chicken with the classic saltado garnish and rice.",
  "Tallarín a la Huancaína con Lomo Saltado":
    "Huancaína pasta topped with stir-fried beef tenderloin and tomatoes.",
  "Ají de Gallina": "Shredded chicken in creamy ají amarillo sauce with potato, egg, olives, and rice.",
  "Arroz Chaufa": "Peruvian fried rice with egg, scallions, and soy sauce.",
  "Tacu Tacu con Lomo Saltado":
    "Beef saltado over tacu tacu rice and sweet plantains, topped with a fried egg.",
  Jalea: "Crispy mixed seafood platter with fried yuca and salsa criolla.",
  "Pescado Warique": "Crispy fish fillet with yellow rice, fried yuca, and salsa criolla.",
  "Warique Combo": "Whole chicken, salchipapa, avocado salad, rice and beans, and maduros.",
  "1/4 Pollo": "Quarter rotisserie chicken with small salad and one side.",
  "1/2 Pollo": "Half chicken with fried rice and sweet plantains.",
  "1 Pollo": "Whole organic rotisserie chicken, jungle-seasoned 12 hours.",
  "Chicha Morada": "Traditional purple corn drink, lightly sweetened.",
  Picarones: "Pumpkin and sweet potato doughnuts with spiced chancaca syrup.",
  "Tres Leches": "Moist sponge cake soaked in three milks.",
  "Lucuma Ice Cream": "Peruvian lucuma fruit ice cream.",
  "Soup of the Day": "Chef's daily soup — ask your server.",
  Parihuela: "Spicy mixed seafood soup.",
  "Chupe de Camarones": "Hearty shrimp chowder with Peruvian corn and cheese.",
  "Sudado de Corvina": "Corvina fillet steamed in tomato-cilantro broth with seafood.",
  "Pescado en Salsa Macho":
    "Pan-fried fish topped with shrimp, mussels, and calamari in salsa macho.",
  "Shrimp Ceviche": "Cold marinated steamed shrimp in leche de tigre.",
  "Mixed Ceviche": "Fish, shrimp, and calamari marinated in rocotto leche de tigre.",
  Maduros: "Sweet fried plantains.",
  "Arroz and Frijoles": "Red beans and rice.",
  "French Fries": "Crispy fries.",
  "Yuca Frita": "Fried cassava.",
  Tostones: "Twice-fried green plantain.",
  "Avocado Slices": "Fresh avocado.",
  "Salsa Criolla": "Lime-marinated red onion and tomato.",
};

type Definition = [category: string, name: string, cents: number, featured?: boolean];

const definitions: Definition[] = [
  ["ceviches", "Ceviche de Pescado", 1500, true],
  ["ceviches", "Ceviche Mixto", 1800, true],
  ["ceviches", "Ceviche Warique", 1900, true],
  ["ceviches", "Leche de Tigre", 1400, true],
  ["ceviches", "Shrimp Ceviche", 1700],
  ["ceviches", "Mixed Ceviche", 1900],
  ["appetizers", "Yuca a la Huancaína", 800],
  ["appetizers", "Papa a la Huancaína", 990],
  ["appetizers", "Anticuchos", 1000],
  ["appetizers", "Tamal Criollo", 700],
  ["appetizers", "Empanadas de Pollo o Carne", 700],
  ["appetizers", "Trio Marino", 2100],
  ["appetizers", "Aguadito de Pollo", 950],
  ["appetizers", "Salchipapa", 700],
  ["soups", "Soup of the Day", 990],
  ["soups", "Parihuela", 2170],
  ["soups", "Chupe de Camarones", 1780],
  ["salads", "Ensalada Warique", 1000],
  ["salads", "Ensalada de Aguacate", 800],
  ["main-courses", "Lomo Saltado", 1600, true],
  ["main-courses", "Pollo Saltado", 1400],
  ["main-courses", "Tallarín a la Huancaína con Lomo Saltado", 1900, true],
  ["main-courses", "Ají de Gallina", 1400],
  ["main-courses", "Arroz Chaufa", 1200],
  ["main-courses", "Tacu Tacu con Lomo Saltado", 1800],
  ["main-courses", "Jalea", 2500],
  ["main-courses", "Pescado Warique", 1600],
  ["rice-and-noodles", "Tallarín Verde", 2170],
  ["rice-and-noodles", "Tallarín Warique", 2370],
  ["seafood", "Sudado de Corvina", 2770],
  ["seafood", "Pescado en Salsa Macho", 2770],
  ["pollo-a-la-brasa", "Warique Combo", 3200],
  ["pollo-a-la-brasa", "1/4 Pollo", 1000, true],
  ["pollo-a-la-brasa", "1/2 Pollo", 1200],
  ["pollo-a-la-brasa", "1 Pollo", 1299],
  ["beverages", "Chicha Morada", 440],
  ["desserts", "Picarones", 700],
  ["desserts", "Tres Leches", 850],
  ["desserts", "Lucuma Ice Cream", 890], // used as sold-out example in unit tests
  ["sides", "Maduros", 400],
  ["sides", "Arroz and Frijoles", 600],
  ["sides", "French Fries", 400],
  ["sides", "Yuca Frita", 400],
  ["sides", "Tostones", 400],
  ["sides", "Avocado Slices", 400],
  ["sides", "Salsa Criolla", 400],
];

export const products: Product[] = definitions.map(([categorySlug, name, basePriceCents, featured], index) => {
  const category = categories.find((item) => item.slug === categorySlug)!;
  const modifiers: ModifierGroup[] = [];
  if (name === "Arroz Chaufa") modifiers.push(chaufaProtein);
  if (name === "1/4 Pollo") modifiers.push(polloSides);
  const description = descriptions[name] ?? `Our ${name.toLowerCase()}, prepared fresh with Peruvian tradition.`;
  return {
    id: `00000000-0000-4000-8000-2${String(index + 1).padStart(11, "0")}`,
    businessId: demoBusiness.id,
    categoryId: category.id,
    categorySlug,
    name,
    slug: slugify(name),
    description,
    shortDescription: description,
    basePriceCents,
    imageUrl: `/demo/products/${categorySlug}.jpg`,
    gallery: [],
    ingredients: [],
    allergens: [],
    dietaryTags: vegetarianProductNames.has(name) ? [VEGETARIAN_TAG] : [],
    isFeatured: Boolean(featured),
    isSeasonal: false,
    isAvailable: name !== "Lucuma Ice Cream",
    trackInventory: false,
    inventoryQuantity: null,
    sortOrder: index,
    modifierGroups: modifiers,
    demo: true,
  };
});

export const events = [
  {
    id: "event-1",
    name: "Weekend Pollo a la Brasa",
    date: "2026-12-20",
    time: "11:30 AM – 10:00 PM",
    location: "90-04 37th Ave, Jackson Heights",
    description: "Whole and half chickens, chaufa specials, and chicha morada all weekend.",
    image: "/demo/gallery/warique-storefront.jpg",
  },
  {
    id: "event-2",
    name: "Ceviche Sunday",
    date: "2026-12-21",
    time: "12:00 PM – 4:00 PM",
    location: "Warique Restauran",
    description: "Fresh ceviche flights, leche de tigre, and pisco-less refreshments for the neighborhood.",
    image: "/demo/products/ceviches.jpg",
  },
];
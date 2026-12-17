import type { Category, ModifierGroup, Product } from "@/types/catalog";
import { demoBusiness } from "@/config/business";
import { VEGETARIAN_TAG } from "@/lib/catalog/dietary";
import { slugify } from "@/lib/utils";

const vegetarianProductNames = new Set([
  "Pandebono",
  "Arepa Santandereana",
  "Avocado Toast",
  "Egg & Cheese Croissant",
  "Greek Yogurt & Granola",
  "Caprese Sandwich",
  "Roasted Vegetable Focaccia",
  "Burrata Salad",
  "Classic Caesar Salad",
  "Butter Croissant",
  "Chocolate Croissant",
  "Almond Croissant",
  "Blueberry Muffin",
  "Banana Bread",
  "French Toast",
  "Basque Cheesecake",
  "Chocolate Tart",
  "Tiramisu",
  "Strawberry Shortcake",
]);

const categoryDefinitions = [
  ["coffee", "Coffee", "Espresso classics and slow mornings.", "/demo/products/coffee.jpg"],
  ["matcha", "Matcha", "Vibrant, smooth, and made to order.", "/demo/products/matcha.jpg"],
  ["pastries", "Pastries", "Laminated by hand, baked every morning.", "/demo/products/pastries.jpg"],
  ["artisan-bread", "Artisan Bread", "Naturally leavened with time and care.", "/demo/products/bread.jpg"],
  ["breakfast", "Breakfast", "A generous start to the day.", "/demo/products/breakfast.jpg"],
  ["lunch", "Lunch", "Seasonal plates and café sandwiches.", "/demo/products/lunch.jpg"],
  ["desserts", "Desserts", "A little something for the afternoon.", "/demo/products/desserts.jpg"],
  ["refreshments", "Refreshments", "Bright, cooling, and comforting pours.", "/demo/products/refreshments.jpg"],
  ["seasonal-specials", "Seasonal Specials", "Here for a good time, not a long time.", "/demo/products/seasonal.jpg"],
  ["vegetarian", "Vegetarian", "Meat-free pastries, plates, and café favorites.", "/demo/products/breakfast.jpg"],
] as const;

export const categories: Category[] = categoryDefinitions.map(([slug, name, description, image], index) => ({
  id: `00000000-0000-4000-8000-1000000000${String(index + 1).padStart(2, "0")}`,
  businessId: demoBusiness.id, name, slug, description, image, sortOrder: index,
}));

const size: ModifierGroup = {
  id: "size", name: "Size", required: true, minimum: 1, maximum: 1,
  options: [{ id: "small", name: "Small", priceCents: 0 }, { id: "medium", name: "Medium", priceCents: 75 }, { id: "large", name: "Large", priceCents: 150 }],
};
const milk: ModifierGroup = {
  id: "milk", name: "Milk", required: true, minimum: 1, maximum: 1,
  options: [{ id: "whole", name: "Whole", priceCents: 0 }, { id: "skim", name: "Skim", priceCents: 0 }, { id: "oat", name: "Oat", priceCents: 75 }, { id: "almond", name: "Almond", priceCents: 75 }, { id: "coconut", name: "Coconut", priceCents: 75 }],
};
const drinkExtras: ModifierGroup = {
  id: "drink-extras", name: "Make it yours", required: false, minimum: 0, maximum: 4,
  options: [{ id: "shot", name: "Extra Espresso Shot", priceCents: 125 }, { id: "vanilla", name: "Vanilla Syrup", priceCents: 75 }, { id: "caramel", name: "Caramel Syrup", priceCents: 75 }, { id: "foam", name: "Cold Foam", priceCents: 125 }],
};
const foodExtras: ModifierGroup = {
  id: "food-extras", name: "Add something extra", required: false, minimum: 0, maximum: 4,
  options: [{ id: "egg", name: "Extra Egg", priceCents: 150 }, { id: "avocado", name: "Avocado", priceCents: 250 }, { id: "salmon", name: "Smoked Salmon", priceCents: 450 }, { id: "cheese", name: "Extra Cheese", priceCents: 100 }],
};

const descriptions: Record<string, string> = {
  Espresso: "A concentrated shot with a rich crema and balanced finish.",
  "Double Espresso": "Two shots of our seasonal espresso, bold and smooth.",
  Americano: "Espresso lengthened with hot water for a clean, rounded cup.",
  Cappuccino: "Espresso, steamed milk, and a generous cap of microfoam.",
  "Flat White": "A double shot softened with silky, finely textured milk.",
  "Café Latte": "Espresso and steamed milk, smooth and quietly comforting.",
  "Vanilla Latte": "Our café latte with a measured touch of vanilla.",
  "Caramel Latte": "Espresso and steamed milk with mellow caramel sweetness.",
  "Spanish Latte": "A creamy espresso drink with gentle condensed-milk sweetness.",
  Mocha: "Espresso, chocolate, and steamed milk in easy balance.",
  "Cold Brew": "Slow-steeped coffee served cold, smooth and full-bodied.",
  "Iced Brown Sugar Latte": "Espresso over ice with milk and caramelized brown sugar.",
};

type Definition = [category: string, name: string, cents: number, featured?: boolean, imageFile?: string];
const definitions: Definition[] = [
  ["coffee", "Espresso", 325], ["coffee", "Double Espresso", 425], ["coffee", "Americano", 400],
  ["coffee", "Cappuccino", 525], ["coffee", "Flat White", 550], ["coffee", "Café Latte", 575],
  ["coffee", "Vanilla Latte", 625], ["coffee", "Caramel Latte", 650], ["coffee", "Spanish Latte", 675],
  ["coffee", "Mocha", 650], ["coffee", "Cold Brew", 550], ["coffee", "Iced Brown Sugar Latte", 675],
  ["matcha", "Classic Matcha Latte", 650], ["matcha", "Iced Matcha Latte", 675], ["matcha", "Strawberry Matcha", 750],
  ["matcha", "Vanilla Matcha", 700], ["matcha", "Coconut Matcha", 725], ["matcha", "Blueberry Matcha", 750],
  ["pastries", "Butter Croissant", 425], ["pastries", "Chocolate Croissant", 495], ["pastries", "Almond Croissant", 575],
  ["pastries", "Pistachio Croissant", 650], ["pastries", "Seasonal Fruit Danish", 550], ["pastries", "Cinnamon Morning Bun", 525],
  ["pastries", "Blueberry Muffin", 450], ["pastries", "Chocolate Chip Cookie", 375], ["pastries", "Banana Bread", 475], ["pastries", "Lemon Loaf", 450],
  ["artisan-bread", "Country Sourdough", 900], ["artisan-bread", "French Baguette", 550], ["artisan-bread", "Rosemary Focaccia", 750], ["artisan-bread", "Multigrain Sourdough", 1000],
  ["breakfast", "Avocado Toast", 1250], ["breakfast", "Egg & Cheese Croissant", 950], ["breakfast", "Smoked Salmon Toast", 1500],
  ["breakfast", "Breakfast Brioche Sandwich", 1150], ["breakfast", "Greek Yogurt & Granola", 900], ["breakfast", "French Toast", 1350], ["breakfast", "Breakfast Burrito", 1275],
  ["lunch", "Turkey & Brie Sandwich", 1450], ["lunch", "Caprese Sandwich", 1250], ["lunch", "Chicken Pesto Sandwich", 1475],
  ["lunch", "Roasted Vegetable Focaccia", 1350], ["lunch", "Burrata Salad", 1550], ["lunch", "Classic Caesar Salad", 1200], ["lunch", "Soup of the Day", 850],
  ["desserts", "Basque Cheesecake", 850], ["desserts", "Chocolate Tart", 750], ["desserts", "Tiramisu", 800], ["desserts", "Strawberry Shortcake", 850], ["desserts", "Pistachio Cake", 875],
  ["refreshments", "Fresh Orange Juice", 600], ["refreshments", "Sparkling Lemonade", 550], ["refreshments", "Strawberry Lemonade", 625],
  ["refreshments", "Iced Hibiscus Tea", 525], ["refreshments", "Chai Latte", 600], ["refreshments", "Hot Chocolate", 550],
  ["seasonal-specials", "Honey Lavender Latte", 725], ["seasonal-specials", "Maple Cinnamon Latte", 700], ["seasonal-specials", "Strawberry Cream Croissant", 750], ["seasonal-specials", "Pistachio Cream Latte", 750],
  ["pastries", "Pandebono", 350, true, "pandebono-basket.jpg"],
  ["pastries", "Arepa Santandereana", 475, true, "arepa-santandereana.jpg"],
  ["lunch", "Empanada Colombiana", 450, true, "empanada-colombiana.jpg"],
  ["coffee", "Café Colombiano", 375, true, "cafe-colombiano.jpg"],
];

const pastryDescriptions: Record<string, string> = {
  "Butter Croissant": "Crisp, deeply golden layers with a soft, buttery center.",
  "Chocolate Croissant": "Flaky laminated pastry wrapped around dark chocolate batons.",
  "Almond Croissant": "A buttery croissant filled with fragrant almond cream.",
  "Pistachio Croissant": "Golden pastry with a rich pistachio filling and delicate crunch.",
  "Seasonal Fruit Danish": "Vanilla custard and ripe seasonal fruit on flaky pastry.",
  "Cinnamon Morning Bun": "Cinnamon, orange zest, and caramelized raw sugar.",
  "Country Sourdough": "Naturally leavened with a crisp crust and open crumb.",
  Pandebono: "Colombian cheese bread.",
  "Arepa Santandereana": "Corn arepa with cheese.",
  "Empanada Colombiana": "Beef or chicken.",
  "Café Colombiano": "100% Colombian coffee.",
};

export const products: Product[] = definitions.map(([categorySlug, name, basePriceCents, featured, imageFile], index) => {
  const category = categories.find((item) => item.slug === categorySlug)!;
  const isCoffee = categorySlug === "coffee";
  const isMilkDrink = isCoffee && !["Espresso", "Double Espresso", "Americano", "Cold Brew"].includes(name);
  const isMatcha = categorySlug === "matcha";
  const isFood = ["breakfast", "lunch"].includes(categorySlug);
  const isSeasonal = categorySlug === "seasonal-specials";
  const modifiers: ModifierGroup[] = [];
  if (isMilkDrink || isMatcha || isSeasonal && name.includes("Latte")) modifiers.push(size, milk, drinkExtras);
  else if (isCoffee && !["Espresso", "Double Espresso"].includes(name)) modifiers.push(drinkExtras);
  if (isFood) modifiers.push(foodExtras);
  const imageCategory = categorySlug === "artisan-bread" ? "bread" : categorySlug === "seasonal-specials" ? "seasonal" : categorySlug;
  const description = descriptions[name] ?? pastryDescriptions[name] ?? `Our ${name.toLowerCase()}, prepared fresh and served with care.`;
  return {
    id: `00000000-0000-4000-8000-2${String(index + 1).padStart(11, "0")}`,
    businessId: demoBusiness.id, categoryId: category.id, categorySlug,
    name, slug: slugify(name), description, shortDescription: description,
    basePriceCents,
    imageUrl: imageFile ? `/demo/products/${imageFile}` : `/demo/products/${imageCategory}.jpg`,
    gallery: [], ingredients: [], allergens: [],
    dietaryTags: vegetarianProductNames.has(name) ? [VEGETARIAN_TAG] : [],
    isFeatured: Boolean(featured), isSeasonal, isAvailable: name !== "Pistachio Cake",
    trackInventory: false, inventoryQuantity: null, sortOrder: index, modifierGroups: modifiers, demo: true,
  };
});

export const events = [
  { id: "event-1", name: "Saturday at Greene Market", date: "2026-12-19", time: "9:00 AM – 2:00 PM", location: "Greene Market, Brooklyn", description: "Our weekend coffee cart, morning buns, and a limited batch of country sourdough.", image: "/demo/gallery/popup.jpg" },
  { id: "event-2", name: "Winter pastry morning", date: "2026-12-27", time: "10:00 AM – 1:00 PM", location: "Morrow & Bloom Café", description: "A festive pastry counter, seasonal lattes, and coffee with the neighborhood.", image: "/demo/gallery/seasonal.jpg" },
];

import burger from "@/assets/dish-burger.jpg";
import pasta from "@/assets/dish-pasta.jpg";
import steak from "@/assets/dish-steak.jpg";
import dessert from "@/assets/dish-dessert.jpg";
import salad from "@/assets/dish-salad.jpg";
import tartare from "@/assets/dish-tartare.jpg";
import salmon from "@/assets/dish-salmon.jpg";
import wine from "@/assets/dish-wine.jpg";
import calamari from "@/assets/dish-calamari.jpg";
import ravioli from "@/assets/dish-ravioli.jpg";
import brulee from "@/assets/dish-brulee.jpg";

export type Category = "Starters" | "Mains" | "Pasta" | "Desserts" | "Cellar";

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  description?: string;
  popular?: boolean;
  discount?: number; // percent, e.g. 20 means 20% off
}

export const CATEGORIES: ("All" | Category)[] = [
  "All",
  "Starters",
  "Mains",
  "Pasta",
  "Desserts",
  "Cellar",
];

export const MENU: MenuItem[] = [
  // Starters
  { id: "tartare", name: "Yellowfin Tuna Tartare", category: "Starters", price: 18, image: tartare, description: "Avocado, sesame, crispy wonton.", popular: true },
  { id: "calamari", name: "Crispy Calamari", category: "Starters", price: 16, image: calamari, description: "Lemon aioli, fresno chili." },
  { id: "caesar", name: "Heritage Caesar", category: "Starters", price: 15, image: salad, description: "Grilled chicken, parmesan, sourdough croutons.", discount: 20 },
  { id: "burrata", name: "Heirloom Burrata", category: "Starters", price: 17, image: tartare, description: "Tomatoes, basil oil, balsamic pearls." },

  // Mains
  { id: "ribeye", name: "Bone-In Ribeye", category: "Mains", price: 56, image: steak, description: "28-day aged, rosemary butter.", popular: true },
  { id: "burger", name: "The American Burger", category: "Mains", price: 22, image: burger, description: "Smoked bacon, aged cheddar, brioche.", popular: true },
  { id: "salmon", name: "Pan-Seared Salmon", category: "Mains", price: 32, image: salmon, description: "Asparagus, lemon brown butter." },
  { id: "chicken", name: "Buttermilk Roast Chicken", category: "Mains", price: 28, image: salmon, description: "Yukon mash, jus.", discount: 15 },

  // Pasta
  { id: "tagliatelle", name: "Wild Mushroom Tagliatelle", category: "Pasta", price: 26, image: pasta, description: "Black truffle, parmesan.", popular: true },
  { id: "ravioli", name: "Short Rib Ravioli", category: "Pasta", price: 28, image: ravioli, description: "Brown butter sage, pine nuts." },
  { id: "carbonara", name: "Classic Carbonara", category: "Pasta", price: 24, image: pasta, description: "Guanciale, pecorino, fresh black pepper." },
  { id: "linguine", name: "Lobster Linguine", category: "Pasta", price: 38, image: pasta, description: "Maine lobster, white wine, chili.", discount: 10 },

  // Desserts
  { id: "lava", name: "Dark Chocolate Lava", category: "Desserts", price: 12, image: dessert, description: "Vanilla bean ice cream, raspberry.", popular: true },
  { id: "brulee", name: "Vanilla Crème Brûlée", category: "Desserts", price: 11, image: brulee, description: "Fresh berries, caramelized sugar." },
  { id: "cheesecake", name: "New York Cheesecake", category: "Desserts", price: 11, image: brulee, description: "Graham crust, strawberry compote." },
  { id: "tiramisu", name: "Espresso Tiramisu", category: "Desserts", price: 12, image: dessert, description: "Mascarpone, cocoa, ladyfingers.", discount: 25 },

  // Cellar
  { id: "cab", name: "Napa Cabernet", category: "Cellar", price: 18, image: wine, description: "By the glass. Stags Leap District." },
  { id: "pinot", name: "Willamette Pinot Noir", category: "Cellar", price: 16, image: wine, description: "Bright cherry, soft tannins." },
  { id: "chard", name: "Sonoma Chardonnay", category: "Cellar", price: 15, image: wine, description: "Stone fruit, light oak." },
  { id: "old", name: "Old Fashioned", category: "Cellar", price: 14, image: wine, description: "Bulleit rye, demerara, orange.", popular: true },
];

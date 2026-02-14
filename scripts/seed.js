import mongoose from "mongoose";
import dotenv from "dotenv";
import MenuItem from "../models/MenuItem.js";

dotenv.config();

const menuItems = [
  // Pizza
  {
    name: "Margherita Pizza",
    description: "Classic pizza with tomato sauce, mozzarella, and fresh basil",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    category: "Pizza",
    available: true,
  },
  {
    name: "Pepperoni Pizza",
    description:
      "Traditional pizza topped with pepperoni and mozzarella cheese",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400",
    category: "Pizza",
    available: true,
  },

  {
    name: "Hawaiian Pizza",
    description: "Ham, pineapple, and mozzarella cheese - a tropical delight",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    category: "Pizza",
    available: true,
  },
  {
    name: "Veggie Supreme Pizza",
    description:
      "Loaded with bell peppers, mushrooms, onions, olives, and tomatoes",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    category: "Pizza",
    available: true,
  },
  {
    name: "Meat Lovers Pizza",
    description: "Pepperoni, sausage, ham, and bacon with mozzarella cheese",
    price: 17.99,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    category: "Pizza",
    available: true,
  },
  {
    name: "Four Cheese Pizza",
    description: "Mozzarella, cheddar, parmesan, and gorgonzola cheese blend",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
    category: "Pizza",
    available: true,
  },
  // Burgers
  {
    name: "Classic Burger",
    description:
      "Juicy beef patty with lettuce, tomato, onion, and special sauce",
    price: 9.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    category: "Burgers",
    available: true,
  },

  {
    name: "BBQ Bacon Burger",
    description: "Beef patty with crispy bacon, cheddar cheese, and BBQ sauce",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    category: "Burgers",
    available: true,
  },
  {
    name: "Double Cheeseburger",
    description:
      "Two beef patties with double cheese, lettuce, and special sauce",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    category: "Burgers",
    available: true,
  },
  {
    name: "Veggie Burger",
    description:
      "Plant-based patty with avocado, lettuce, tomato, and vegan mayo",
    price: 10.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    category: "Burgers",
    available: true,
  },
  {
    name: "Mushroom Swiss Burger",
    description: "Beef patty topped with sautéed mushrooms and Swiss cheese",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    category: "Burgers",
    available: true,
  },
  {
    name: "Spicy Jalapeño Burger",
    description:
      "Beef patty with jalapeños, pepper jack cheese, and spicy sauce",
    price: 11.99,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
    category: "Burgers",
    available: true,
  },
  // Pasta
  {
    name: "Pasta Carbonara",
    description: "Creamy pasta with bacon, eggs, and parmesan cheese",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    category: "Pasta",
    available: true,
  },
  {
    name: "Spaghetti Bolognese",
    description: "Classic spaghetti with rich meat sauce and parmesan",
    price: 14.99,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    category: "Pasta",
    available: true,
  },
  {
    name: "Fettuccine Alfredo",
    description: "Creamy alfredo sauce with fettuccine pasta and parmesan",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    category: "Pasta",
    available: true,
  },
  {
    name: "Penne Arrabbiata",
    description: "Spicy tomato sauce with garlic, red chili, and penne pasta",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    category: "Pasta",
    available: true,
  },
  {
    name: "Lasagna",
    description: "Layered pasta with meat sauce, cheese, and béchamel",
    price: 15.99,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    category: "Pasta",
    available: true,
  },

  {
    name: "Pesto Pasta",
    description: "Fresh basil pesto with pine nuts and parmesan over pasta",
    price: 13.99,
    image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
    category: "Pasta",
    available: true,
  },
  // Desserts
  {
    name: "Chocolate Cake",
    description: "Rich chocolate cake with chocolate frosting",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    category: "Desserts",
    available: true,
  },
  {
    name: "New York Cheesecake",
    description: "Creamy cheesecake with graham cracker crust",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    category: "Desserts",
    available: true,
  },
  {
    name: "Tiramisu",
    description: "Classic Italian dessert with coffee, mascarpone, and cocoa",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    category: "Desserts",
    available: true,
  },
  {
    name: "Chocolate Brownie",
    description: "Warm fudgy brownie served with vanilla ice cream",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    category: "Desserts",
    available: true,
  },
  {
    name: "Apple Pie",
    description: "Homemade apple pie with cinnamon and flaky crust",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    category: "Desserts",
    available: true,
  },
  {
    name: "Ice Cream Sundae",
    description: "Vanilla ice cream with chocolate sauce, nuts, and cherry",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    category: "Desserts",
    available: true,
  },
  {
    name: "Strawberry Shortcake",
    description: "Fresh strawberries with whipped cream and sponge cake",
    price: 7.99,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
    category: "Desserts",
    available: true,
  },
  // Juice
  {
    name: "Fresh Orange Juice",
    description: "Freshly squeezed orange juice, rich in vitamin C",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
    category: "Juice",
    available: true,
  },
  {
    name: "Apple Juice",
    description: "Crisp and refreshing 100% pure apple juice",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
    category: "Juice",
    available: true,
  },
  {
    name: "Mango Smoothie",
    description: "Tropical mango blended with yogurt and ice",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
    category: "Juice",
    available: true,
  },
  {
    name: "Strawberry Banana Smoothie",
    description: "Fresh strawberries and bananas blended to perfection",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
    category: "Juice",
    available: true,
  },
  {
    name: "Watermelon Juice",
    description: "Refreshing watermelon juice, perfect for summer",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
    category: "Juice",
    available: true,
  },
  {
    name: "Pineapple Juice",
    description: "Sweet and tangy pineapple juice",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
    category: "Juice",
    available: true,
  },
  {
    name: "Mixed Berry Smoothie",
    description: "Blueberries, strawberries, and raspberries blended together",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
    category: "Juice",
    available: true,
  },
  {
    name: "Green Detox Juice",
    description: "Kale, spinach, cucumber, and green apple - healthy and fresh",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
    category: "Juice",
    available: true,
  },
  // Salads
  {
    name: "Caesar Salad",
    description:
      "Fresh romaine lettuce with caesar dressing, croutons, and parmesan",
    price: 8.99,
    image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400",
    category: "Salads",
    available: true,
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/food-delivery",
    );
    console.log("Connected to MongoDB");

    await MenuItem.deleteMany({});
    console.log("Cleared existing menu items");

    await MenuItem.insertMany(menuItems);
    console.log(`Seeded ${menuItems.length} menu items`);

    await mongoose.connection.close();
    console.log("Database seeding completed");
    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();

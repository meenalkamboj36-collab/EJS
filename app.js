 const express = require("express");
const app = express();
const PORT = 3000;

app.set("view engine", "ejs");

// ================= RESTAURANT DATA =================

const RESTAURANT = {
  name: "The Green Byte Bistro",
  isOpen: true,
  address: "742 Evergreen Rd, Mapleview, OS 45502",
  phone: "555-321-9876",
  menu: [
    {
      id: 1,
      name: "Quantum Quinoa Mushroom Burger",
      price: 15.0,
      rating: 4,
      category: "mains",
      details:
        "A vegetarian burger made with a quinoa and mushroom patty."
    },
    {
      id: 2,
      name: "Binary Berry Cheesecake",
      price: 10.11,
      rating: 3,
      category: "desserts",
      details:
        "A creamy cheesecake bursting with flavor."
    },
    {
      id: 3,
      name: "Recursive Rigatoni",
      price: 17.0,
      rating: 5,
      category: "mains",
      details:
        "A classic rigatoni pasta dish with rich tomato sauce."
    },
    {
      id: 4,
      name: "Pumpkin Pi Squared",
      price: 3.14,
      rating: 5,
      category: "desserts",
      details:
        "A delightful pumpkin dessert."
    },
    {
      id: 5,
      name: "Fibonacci String Bean Fries",
      price: 11.23,
      rating: 5,
      category: "sides",
      details:
        "Crispy and lightly seasoned string bean fries."
    }
  ]
};

// ================= ROUTES =================

// Home Page
app.get("/", (req, res) => {
  res.render("home", { restaurant: RESTAURANT });
});

// Full Menu Page
app.get("/menu", (req, res) => {
  res.render("menu", { menu: RESTAURANT.menu });
});

// Category Page
app.get("/menu/:category", (req, res) => {
  const category = req.params.category.toLowerCase();

  const filteredItems = RESTAURANT.menu.filter(
    (item) => item.category === category
  );

  const capitalized =
    category.charAt(0).toUpperCase() + category.slice(1);

  res.render("category", {
    items: filteredItems,
    category: capitalized
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
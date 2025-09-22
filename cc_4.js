let products = [
{ 
    name: "Apple", 
    category: "Produce", 
    price: 1, 
    inventory: 200 
},
{ 
    name: "Computer", 
    category: "Electronics", 
    price: 800, 
    inventory: 10 
},
{ 
    name: "Blueberry Muffin", 
    category: "Baked Goods", 
    price: 5, 
    inventory: 100 
},
{ 
    name: "Skittlz", 
    category: "Candy", 
    price: 3, 
    inventory: 150 
},
{ 
    name: "Baseball Bat", 
    category: "Sporting Goods", 
    price: 50, 
    inventory: 10 
}
];

// Define customer types
let customerTypes = [
    "student", 
    "senior", 
    "regular"
];

// Simulate 3 customers checking out
for (let customer = 1; customer <= 3; customer = customer +1) {
  let totalCost = 0;
  let customerType = customerTypes[customer - 1];

  console.log(`\n--- Customer ${customer} Checkout (${customerType}) ---`);

  // Category discount
  for (let product of products) {
    let discount = 0;
    switch (product.category) {
      case "Electronics":
        discount = 0.25;
        break;
      case "Produce":
        discount = 0.20;
        break;
      case "Baked Goods":
        discount = 0.15
        break;
      case "Candy":
      case "Sporting Goods":
        discount = 0.10;
        break;
      default:
        discount = 0;
    }

    // Apply category discount
    let promoPrice = product.price * (1 - discount);

    // Apply customer type discount
    let discountedPrice;
    if (customerType === "student") {
      discountedPrice = promoPrice * (1 - 0.05).toFixed(2);
    } else if (customerType === "senior") {
      discountedPrice = promoPrice * (1 - 0.07).toFixed(2);
    } else {
      discountedPrice = promoPrice;
    }

    totalCost += discountedPrice;

    // Reduce inventory
    if (product.inventory > 0) {
      product.inventory -= 1;
    }
  }

  // Display customer totals
  console.log(`Customer ${customer} total: $${totalCost.toFixed(2)}`);
}

// Display final inventory
console.log("\n--- Final Inventory ---");
console.log(products);



// Log each key/value pair for a single product after discounts are applied

// Example product
let product = { name: "Apple", category: "Produce", price: 1, inventory: 200 };
let customerType = "senior";

// Apply category discount
let discount = 0;
switch (product.category) {
  case "Electronics":
    discount = 0.25;
    break;
  case "Produce":
    discount = 0.20;
    break;
  case "Baked Goods":
    discount = 0.15
    break;
  case "Candy":
  case "Sporting Goods":
    discount = 0.10;
    break;
  default:
    discount = 0;
}

let promoPrice = product.price * (1 - discount);

// Apply customer type discount
let finalPrice;
if (customerType === "student") {
  finalPrice = promoPrice * (1 - 0.05).toFixed(2);
} else if (customerType === "senior") {
  finalPrice = promoPrice * (1 - 0.07).toFixed(2);
} else {
  finalPrice = promoPrice;
}

// Update inventory
product.inventory -= 1;

// Add final price info to object
product.finalPrice = finalPrice.toFixed(2);

// Use Object.entries() with destructuring
for (let [key, value] of Object.entries(product)) {
  console.log(`${key}: ${value}`);
}
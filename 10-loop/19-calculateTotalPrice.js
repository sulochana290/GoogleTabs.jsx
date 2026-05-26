
let cart = [
  { name: "Book", price: 500 },
  { name: "Pen", price: 50 },
  { name: "Notebook", price: 150 }
];

function calculateTotalPrice(items) {
  return items.reduce((total, item) => total + item.price, 0);
}

console.log(calculateTotalPrice(cart));

/*
TODO: Create a function called calculateTotalPrice that takes an array of items (each with price property) and returns the total price.

Example:
calculateTotalPrice(cart) ➞ 700
*/

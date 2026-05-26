
let users = [
  {
    name: "ram",
    subjects: [
      { name: "python", price: 1000 },
      { name: "ai", price: 2000 },
    ],
  },
  {
    name: "hari",
    subjects: [
      { name: "python", price: 1000 },
      { name: "ai", price: 2000 },
    ],
  },
  {
    name: "sita",
    subjects: [
      { name: "python", price: 1000 },
      { name: "ai", price: 2000 },
      { name: "ml", price: 2000 },
    ],
  },
];

users.forEach(user => {
  const subjectNames = user.subjects.map(sub => sub.name).join(", ");
  const totalCost = user.subjects.reduce((sum, sub) => sum + sub.price, 0);

  console.log(`${user.name} is studying ${subjectNames} and his total cost is ${totalCost}`);
});

/* 
    output:
    ram is studying python, ai, ml and his total cost is  3000

*/
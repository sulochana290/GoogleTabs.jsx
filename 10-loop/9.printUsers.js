let users = [
  {
    name: "ram",
    subjects: ["python", "ai", "ml"],
  },
  {
    name: "sita",
    subjects: ["python", "ml"],
  },
  {
    name: "hari",
    subjects: ["js", "node"],
  },
];
users.forEach(user => {
  console.log(`${user.name} is studying ${user.subjects.join(", ")}`);
});

/* 
    output:
    ram is studying python, ai, ml
    sita is studying python, ml
    hari is studying js, node 

*/
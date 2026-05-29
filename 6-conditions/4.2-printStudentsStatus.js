let users = [
  { name: "ram", percentage: 39 },
  { name: "sita", percentage: 50 },
  { name: "hari", percentage: 40 },
];

// 40 and > pass
// 40 and < fail


/*  EXPECTED-OUTPUT:

    ram has failed
    sita has passed 
    hari has passed 

*/
function findUsers() {
  for (let user of users) {
    if (user.percentage >= 40) {
      console.log(user.name + " has passed");
    } else {
      console.log(user.name + " has failed");
    }
  }
}

findUsers();

let users = [
  { name: "ram", member: true, hasTicket: false },
  { name: "hari", hasTicket: false },
  { name: "sita", member: false, hasTicket: false },
  { name: "shyam", member: false, hasTicket: true },
];


users.forEach(user => {
  if (user.member || user.hasTicket) {
    console.log(`${user.name} can enter the event`);
  } else {
    console.log(`${user.name} can not enter the event`);
  }
});

/* EXPECTED-OUTPUT
    ram can enter the event 
    ram can not enter the event 
    sita can not enter the event 
    shyam can enter the event 
*/

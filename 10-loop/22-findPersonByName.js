

let people = [
    { name: "Ram", age: 25 },
    { name: "Sita", age: 22 },
    { name: "Hari", age: 30 }
];

function findPersonByName(peopleArray, name) {
    return peopleArray.find(person => person.name === name);
}
{
console.log(findPersonByName(people, "Sita"));
}

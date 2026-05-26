

let person1 =
{
    age: 18,
    consent: true
}


let person2 =
{
    age: 20,
    consent: true
}

/* 
    TODO: find if they are able to marry with each other. person1&2 , 3&4
    - criteras
        - both shuld be greater than 18
        - both shoulb have consent
*/

function checkfegibility(person1, person2) {
    if (person1.age >= 18 && person2.age >= 18) {
        console.log("yes they can marry");
    }
    else {
        console.log("no they cannot marry");
    }
}
console.log(person1, person2)
let person3 =
{
    age: 20,
    consent: true
}


let person4 =
{
    age: 20,
    consent: false
}
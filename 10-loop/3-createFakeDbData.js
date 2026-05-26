

const nepaliNames = ["Aarav", "Aarya", "Aasha", "Anisha"];

const users = nepaliNames.map((name, index) => {
    return {
        name: name,
        email: name.toLowerCase() + "@gmail.com",
        password: name.toLowerCase() + index
    };
});

console.log(users);

/* 
 

TODO: 
    From the above array create an new array of users with email and password 


    OUTPUT should be like following
    [
        { name: 'Aarav', email: 'aarav@gmail.com', password: 'aarav0' },
        { name: 'Aarya', email: 'aarya@gmail.com', password: 'aarya1' },
        { name: 'Aasha', email: 'aasha@gmail.com', password: 'aasha2' },
        { name: 'Anisha', email: 'anisha@gmail.com', password: 'anisha3' },
    ] 

*/

const users = [
    {
        name:"Ram",
        percentage:98
    },
    {
        name:"john",
        percentage:65
    },
    {
        name:"sita",
        percentage:80
    },
]


/* 
Score Range	Letter Grade
90 - 100	A
80 - 89.9	B
70 - 79.9	C
60 - 69.9	D 
Below 60	F 
*/
users.forEach(user => {
    if (user.percentage >= 90) {
        user.grade = "A";
    } else if (user.percentage >= 80) {
        user.grade = "B";
    } else if (user.percentage >= 70) {
        user.grade = "C";
    } else if (user.percentage >= 60) {
        user.grade = "D";
    } else {
        user.grade = "F";
    }
});

console.log(users);

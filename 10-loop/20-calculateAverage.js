

let numbers = [10, 20, 30, 40, 50];

function calculateAverage(arr) {
    const sum = arr.reduce((total, num) => total + num, 0);
    return sum / arr.length;
}

console.log(calculateAverage(numbers)); // 30
/*
TODO: Create a function called calculateAverage that takes an array of numbers and returns their average.

Example:
calculateAverage(numbers) ➞ 30
calculateAverage([1, 2, 3]) ➞ 2
calculateAverage([5]) ➞ 5
*/

function calculateAverage(arr) {
    // your code here
}

console.log(calculateAverage(numbers));

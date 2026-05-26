let numbers = [2, 3, 4, 5];

/*
TODO: Create a function called multiplyArray that takes an array of numbers and returns their product (all multiplied together).

Example:
multiplyArray(numbers) ➞ 120
multiplyArray([1, 2, 3]) ➞ 6
multiplyArray([10]) ➞ 10
*/

function multiplyArray(arr) {
    let numbers = [2, 3, 4, 5];

function multiplyArray(arr) {
    let product = 1;

    for (let i = 0; i < arr.length; i++) {
        product *= arr[i];
    }

    return product;
}

console.log(multiplyArray(numbers)); 
}


console.log(multiplyArray(numbers));

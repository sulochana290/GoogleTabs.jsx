/*
TODO: Create a function called evenOrOdd that takes a number and returns "even" if the number is even, "odd" if it's odd.

Example:
evenOrOdd(4) ➞ "even"
evenOrOdd(7) ➞ "odd"
evenOrOdd(0) ➞ "even"
*/

function evenOrOdd(num) {
  if (num % 2 === 0) {
    console.log(num + " is even");
  } else {
    console.log(num + " is odd");
  }
}

evenOrOdd(8);
evenOrOdd(7);
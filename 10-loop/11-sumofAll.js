function sum(...args) {
    return args.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2));       
console.log(sum(1, 2, 3));     
console.log(sum(1, 2, 3, 4));  
/* TODO: create a function is such a way that the function should handle all the arguements we pass to it.  */
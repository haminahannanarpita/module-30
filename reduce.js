const numbers = [1, 5, 36, 10, 45, 2, 7];

// let sum = 0;
// for(num of numbers){
//     sum = sum + num
// }

// console.log(sum)


// reduce 

const total = numbers.reduce((acc, curr) => acc + curr, 0)

console.log(total)
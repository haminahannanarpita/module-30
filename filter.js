const numbers = [1, 5, 6, 10, 45, 2, 7]

const greaterThan = numbers.filter(x => x >10);
const evenNumbers = numbers.filter(num => num % 2 === 0)
console.log(greaterThan);
console.log(evenNumbers)

const nums = [1,2,3,4,5];
let output = nums.filter(n => n%2);
console.log(output);
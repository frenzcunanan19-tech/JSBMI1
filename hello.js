// test data 1
let markMass1 = 78;
let markHeigth1 = 1.69;
let johnMass1 = 92;
let johnHeigth1 = 1.95;

let markBMI1 = markMass1 / markHeigth1 ** 2;
let johnBMI1 = johnMass1 / johnHeigth1 ** 2;

let markHigherBMI1 = markBMI1 > johnBMI1;
let johnHigherBMI1 = johnBMI1 > markBMI1;

console.log("test data 1:");
console.log("Mark's BMI :", markBMI1);
console.log("John's :", johnBMI1);
console.log("Is Mark's BMI higher?", markHigherBMI1);
console.log("Is Johns's BMI higher?", johnHigherBMI1);

// TEST DATA 2
let markMass2 = 95;
let markHeigth2 = 1.88;
let johnMass2 = 85;
let johnHeigth2 = 1.76;

let markBMI2 = markMass1 / markHeigth1 ** 2;
let johnBMI2 = johnMass1 / johnHeigth1 ** 2;

let markHigherBMI2 = markBMI1 > johnBMI1;
let johnHigherBMI2 = johnBMI1 > markBMI1;

console.log("TEST DATA 2:");
console.log("Mark's BMI :", markBMI2);
console.log("John's :", johnBMI2);
console.log("Is Mark's BMI higher?", markHigherBMI2);
console.log("Is Johns's BMI higher?", johnHigherBMI2);
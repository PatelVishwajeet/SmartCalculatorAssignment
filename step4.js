console.log(x);
var x = 100;

//output : undefined

// JavaScript initializes a var binding with undefined before executing the statements. The assignment of 100 happens later.


console.log(y);
let y = 200;

// ReferenceError: Cannot access 'y' before initialization

console.log(z);
const z = 300;

// ReferenceError: Cannot access 'z' before initialization

// The Temporal Dead Zone is the period between entering the variable's scope and its initialization, during which a let or const variable cannot be accessed.
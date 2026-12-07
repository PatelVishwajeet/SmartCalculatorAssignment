var x = add(10,20);
var y = sub(30,10);
var z = mul(5,6);
var w = div(20,10);

console.log(x);
console.log(y);
console.log(z);
console.log(z);


function add(a,b){
    return a + b;
}

function sub(a,b){
    return a - b;
}

function mul(a,b){
    return a *b;
}

function div(a,b){
    return a/b;
}


// JavaScript makes function declarations available before executing the code. This behaviour is called hoisting.
// Function declarations are fully hoisted in JavaScript. Both the function name and its implementation are available before the execution of the code. Therefore, we can call a function before its declaration without getting an error.
const add = function(a,b){
    return a+b;
}

const sub = function(a,b){
    return a-b;
}

const mul = function(a,b){
    return a*b;
}

const div = function(a,b){
    return a/b;
}

console.log(add(10,20));
console.log(sub(20,10));
console.log(mul(5,6));
console.log(div(20,10));

// Function expressions are not fully hoisted like function declarations. The variable declared using const is hoisted but remains uninitialized in the Temporal Dead Zone until its declaration is executed. Accessing it before initialization causes a ReferenceError.

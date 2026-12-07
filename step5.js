const name = "Calculator";

let x = 20;
let y = 10;

var  z = add(x,y);

function add(a,b){
    return a+b;
}

//Function expressions
const sub = function(a,b){
    return a-b;
};

const mul = function(a,b){
    return a*b;
};

const div = function(a,b){
    return a/b;
}

//calling after initialization
let p = sub(x,y);
let q = mul(x,y);
let r = div(x,y);


console.log(add(x,y));
console.log(sub(x,y));
console.log(mul(x,y));
console.log(div(x,y));
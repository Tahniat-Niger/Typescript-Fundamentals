"use strict";
/*
let greet = ()=>{
    console.log("Hello");
}
*/
// or 
let greet;
greet = () => {
    console.log("Hello");
};
const add = (a, b, c = 10) => {
    console.log(a + b);
    console.log(c);
};
// can add a default value for c
// ? additng this make the parameter optional
add(5, 10); // give error for another parameter c mention in function
const minus = (a, b) => {
    return a + b;
};
let result = minus(10, 8);

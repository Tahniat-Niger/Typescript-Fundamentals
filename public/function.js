"use strict";
/*
let greet = ()=>{
    console.log("Hello");
}
*/
Object.defineProperty(exports, "__esModule", { value: true });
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
//# sourceMappingURL=function.js.map
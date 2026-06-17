// TypeScript is the javascrips Superset
// it allows us to use stric type
// it supports modern features - arrow function, let,const
// extra featurees - generics, interfaces, tuples etc
// less error prones, js is dynamic type that can lead to error but typescript less error prone. 


// tsc sandbox.ts -w

// tsc --init  // to create tsconfig.json, otherwise create  sandbox.js to compile 
const char = "Tahniat";

console.log(char);

const inputs = document.querySelectorAll('input');

console.log(inputs);

inputs.forEach(input =>{
    console.log(input);
})

// Type Basics

// main difference between TS and JS are, TS use strict type but JS does not
// in TS if some type is String, it will not change later

let age = 30;
let isBlackBelt = false;

//age ="string"; //will not work in ts

//age = 40 // will work if same type


// function 

const circle =  (diameter:number) => {
    return Math.PI*diameter;
}

console.log(circle(7.5));

// arrays and objects

let names = ["Mari","Abi","Jason","Archer"];
//name = ["ttt"] // error
names.push("Nari");
names.push("Nari");
names[1]="Nari";
console.log(names);

let mixed = ["ken", 4, "Hello", 9, 10];
mixed.push(5);
mixed.push("Lov");
console.log(mixed);


//Objects

let obj = {
    name: 'Tahniat',
    age: 19,
    alive : true
};

obj.age = 29;
//obj.skill = ["",""];  // error

obj={
    name:"Yamin",
    age:30,
    alive:false
    //skill : "" // give err
};


// explicit type 
let char1 : string; // i still dont know what would be the value of this char variable , so for now just mentioned the type
let age1 : number;

//age1 = "fff" // not allowed


// arrays explicit type

let arr : string[] = [];
arr = ["abc","def"];

// union type

let mixed1 : (string|number)[]=[];
mixed1.push("hello");
mixed.push(5);
//mixed.boolean(true);  // error


//union type

let uid : string|number;
uid = "kkk";
uid = 5;


// object

let obj1 : object;
obj1 = 
{name:"mmm", age:4};

let obj3 : {
    name2: string, 
    age2: number
};

obj3 = {name2:"aa", age2:5};

// any type

let agex : any = 25;

agex = true;
console.log(agex)
agex = "hello"
agex = {name:"aaa"};

let mixedx: any[] =[];
mixedx.push(5);
mixedx.push("lll");
let mmm : {name: any, age: any};




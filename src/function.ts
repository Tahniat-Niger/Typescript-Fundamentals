/*
let greet = ()=>{
    console.log("Hello");
}
*/

// or 
let greet: Function;

greet = ()=>{
    console.log("Hello");

}

const add = (a: number, b:number, c:number|string = 10): void=>{
    console.log(a+b);
    console.log(c);
}
// can add a default value for c
// ? additng this make the parameter optional
add(5,10); // give error for another parameter c mention in function

const minus = (a: number , b: number): number=>{  // return type number
    return a+ b;
}
let result = minus(10,8);

type aliasname = number|string;  // type = need to write first

const a = (num : aliasname)=>{
    console.log("alias in type");

}

type objType = {name:string, age:number};

const o = (obj: objType)=>{
    console.log(`name is ${obj.name}`);
}

// function signature

let greet1 : Function;

let cal : (a: number, b:number, c:string)=>number;

cal = (number1:number, number2:number, action : string):number=>{
    if(action === 'add'){
        return number1 + number2;
    }
    else{
        return number1-number2;
    }

}

// for object

let objalias :(obj:{name: string, age: number})=>void;

objalias = (anotherobj:{name: string, age: number})=>{

}
// primitive 
//  7 types : string, NUmber, Boolean , null, Undefined, Symbol, BigInt

// js Dynamic typed
const score = 100
const scoreValue = 100.3

const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')
// console.log(id==anotherId);

const bigNumber = 345678906789n

// Reference(Non premitive)
//  Array, Objects,Functions

const heros = ["shaktiman","naagraj", "doga"]
let myObj = {
    name : "hitesh",
    age : 22,
}

const myFunction = function(){
    // console.log("Hello world");
}
// console.log(typeof bigNumber);
// console.log(typeof outsideTemp);

// https://tc39.es/ecma262/#sec-typeof-operator


// +++++++++++++++++++++++++++++++++++

// Stack (Primitive), Heap (Non-Primitive)

// Stack*******
let mylaptopname = "asusv16"
let anothername = "mylaptop"
console.log(mylaptopname);
console.log(anothername);

//  heap**********
let userOne = {
    email : "mani@google.com",
    upi:"user@ybl"
}

let userTwo =userOne
userTwo.email = "user@google.com"
console.log(userOne.email);
console.log(userTwo.email);





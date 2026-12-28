//  Singleton


// objects literals


const mySym = Symbol("Key1")
const JsUser ={
    name : "manohar",
    [mySym]: "myKey1",
    age: 20,
    location:"Delhi",
    gmail:"123@gmail.com",
    lastLoginDays :["Monday","Sunday"]
}
// console.log(JsUser.gmail)
// console.log(JsUser["gmail"])
// console.log(JsUser["name"])
// console.log( JsUser[mySym])

JsUser.gmail = "123@gmamil.com"
// Object.freeze(JsUser)
JsUser.gmail = "manii@gmail.com"
// console.log(JsUser)

JsUser.greeting =  function(){
    console.log(`Hello JS user`)
}
JsUser.greetingTwo =  function(){
    console.log(`Hello JS user, ${this.name}`)
}
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());

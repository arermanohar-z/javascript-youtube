const user = {
    username : "Manohar",
    price :999,

    welcomeMessage:function(){
        console.log(`${this.username},welcome to website`);
        console.log(this)
    }
}

// this keyworld refers to the object that is currently exceuting the function
// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

// console.log(this);


// function chai(){
//     let username = "Manohar"
//     console.log(this.username)
// }
// chai()

// const chai = function(){
//        let username = "Manohar"
//        console.log(this.username)
// }
// chai()

const chai =()=>{ //basic of arrow
       let username = "Manohar"
       console.log(this.username)
}
// chai()

// () => {} // arrow function
// In arrow function  no use of this functions,no arguments,no parametres
// const addTwo = (num1,num2) =>{ // in curly bracket  we use return
//     return num1+num2
// }    
const addTwo = (num1,num2) => num1+num2  //implict no use of {} and return
const addTwo = (num1,num2) => (num1+num2)
console.log(addTwo(3,4))
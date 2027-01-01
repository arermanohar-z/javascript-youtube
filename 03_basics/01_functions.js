function myName (){
    console.log("A")
    console.log("B")
    console.log("C")
    console.log("D")
    console.log("E")
}

// myName();

// function addTwoNumber(number1,number2){
    // console.log(number1+number2)
// }
// const result  = addTwoNumber(3,4)
// console.log("Result:",result)


function addTwoNumber(number1,number2){

    // let result = number1 + number2
    // return result
    return number1 +number2
}
const result  = addTwoNumber(3,4)
// console.log("Result:",result)


function loginUserMessage(username){  // here we  defined username = " sam " then  it not mpove to if codn because it will be  notundefined

    if(username===undefined){ // if(!username)
        console.log("Please enter a username")
        return

    }
    return `${username} just logged in `
}
// console.log(loginUserMessage("Manohar"))
// console.log(loginUserMessage())

// function calculateCurdPrice( val1,val2,...num1){ //rest operator ...
//     return num1
// }
// console.log(calculateCurdPrice(200,300,400,2000))

const userName = {
    username : "Manohar",
    prices : 199
}
function handleObejct(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`)
}
// handleObejct(userName)
handleObejct({
    username : "sam",
    price : 399
})
 const myNewArray = [200,400,500,100]
 function returnSecondValue(getArray){
    return getArray[1]

 }
 console.log(returnSecondValue(myNewArray));
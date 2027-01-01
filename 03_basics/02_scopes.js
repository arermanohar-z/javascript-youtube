// var c =  300
let a =300  //global scope
if (true){
    let a =10    //local scope
    const b = 20
    // var c = 30
    // console.log("INNER:",a)
}

    

// console.log(a);
// console.log(b);
// console.log(c);

function one(){
    const username= "Manohar"

    function two(){
        const website = "youtube"
        console.log(username);

    }
    // console.log(website); // it will  give error because website  ouside the scope
    two()

}
// one()


if(true){
    const username = "manohar"
    if(username === "manohar"){
       const website = "youtube"
    //    console.log(username+website )
    }
    // console.log(website);
}
// console.log(username)


//+++++++++++++++interesting++++++++++++++++++

 console.log(addone(5))

function addone(num){
    return num +1
}

console.log(addTwo(5))            // we cannot use before declaration in this case
const addTwo = function(num){
    return num+2
}
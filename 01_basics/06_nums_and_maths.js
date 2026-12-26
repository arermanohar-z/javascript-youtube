const score = 400
// console.log(score)

const balance =new Number(100)
// console.log(balance);
// console.log(balance.toString());
// console.log(balance.toString().length);
// console.log(balance.toFixed(3));

const otherNumber = 123.7892
// console.log(otherNumber.toPrecision(3));

const hundreads = 100000
// console.log(hundreads.toLocaleString())
// console.log(hundreads.toLocaleString('en-IN'))



// *****************Maths*****************

// console.log(Math);

// console.log(Math.abs(-4));
// console.log(Math.round(4.6));
 console.log(Math.ceil(3.2));
console.log(Math.floor(4.9));
// console.log(Math.min(4,3,6,8));
// console.log(Math.max(4,3,6,8));


console.log(Math.random());  //it gives  on btw 0 -1
console.log(Math.random()*10); // it gives in btw 0-10
console.log((Math.random()*10)+1); // it gives in btw 1-10 ,if we use floor 

const min = 10
const max = 20
console.log(Math.floor(Math.random()*(max-min+1))+min)
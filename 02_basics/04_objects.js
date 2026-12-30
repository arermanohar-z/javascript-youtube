// const tinderUser =  new Object(); // singleton object
const tinderUser ={};
tinderUser.id = "12345";
tinderUser.name = "John Doe";
tinderUser.isLoggedIn = false;

// console.log(tinderUser);

const regularUser =   {
    email:"john@example.com",
    fullname:{
        userFullname:{
            firstName:"John",
            lastName:"Doe"
        }
    }
}
// console.log(regularUser.fullname)
// console.log(regularUser.fullname.userFullname.firstName);

const obj1 = {1:"a", 2:"b"};
const obj2 = {3:"c", 4:"d"};
// console.log(obj1,obj2); //  whole object will be printed

const obj3 = Object.assign({},obj1,obj2); //
//  console.log(obj3);

const obj4 = {...obj1, ...obj2}; // good way to merge objects
//  console.log(obj4);  

const users = [
    {
        id:"01",
        email:"mani@example.com"
    },

    {
        id:"01",
        email:"mani@example.com"
    },

    {
        id:"01",
        email:"mani@example.com"
    },

    {
        id:"01",
        email:"mani@example.com"
    },
]
// console.log(users[1].email);
// console.log(tinderUser);
// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));
// console.log(tinderUser.hasOwnProperty("name"));


const course = {
    coursename:"JS",
    price:999,
    courseInstructor:"Manohar",
}

// Course.courseInstructor 

const {courseInstructor:instructor} = course;
// console.log(course.courseInstructor);
console.log(instructor);

// API OVERVIEW
// all api r jsons format
// json is javascript object notation 
{
    "name":"Manohar",
    "age":20,
    "location":"Delhi",
    
}

[
    {},
    {},
    {},

]
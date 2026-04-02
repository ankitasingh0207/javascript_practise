// console.log("Hello World");

// let city = "Jharkhand";
// city = "Ranchi";
// console.log("city",city);

// const country = "India";
// country = "USA";
// console.log("country",country);


// let marks = 90;
// let student = "Rahul";
// let isPassed = true;
// let x;
// let y = null;

// console.log("marks,student,isPassed,x,y---->",marks,student,isPassed,x,y);


// let student = "Rahul";
// let x=5;
// let z=typeof x;
// typeof student;

// console.log("Z-->",z);


// let a = 10;
// let b = 3.5;

// let inf = Infinity;
// let notANumber = NaN;

// console.log("type of inf",typeof inf);
// console.log("type of nan",typeof NaN);

// console.log(typeof notANumber);

// let age = "20";A
// Number(age);
// parseInt("10.5");

// console.log(typeof(parseInt("10.5")))

// console.log("age-->",typeof Number(age));


// let firstName = "Ankita";
// let course = "javaScript";

// firstName.length
// firstName.toUpperCase();
// firstName.tolowerCase()
// firstName.include("Ank")

// console.log(firstName.include("java"));

// let first = "Ankita";
// let last = "Singh";

// let full = first + " " + last;
// console.log(full);


// let firstName = "Ankita";
// let course = "java";

// firstName.length
// firstName.toLowerCase();
// firstName.toUpperCase();
// firstName.includes("raunak");

// console.log(firstName.includes("raunak"))

// let first= "Ankita";
// let last = "rajput";
//  let full = first+" "+last;
//  console.log(full)

// let firstName = "Ankita";
// let age = 19;

// let msg = `My name is ${firstName} and my age is ${age}`;

// console.log("message",msg);

// let a = 10, b = 20;
// let Sum = `Sum is ${a+b}`;

// console.log("Sum", Sum);


// let a = 10;
// let b = "abc";

// let result = a * b;
// console.log(typeof result);


// 5+5
// "5"+5
// "5"*5
// 25*"abc"


//scope

// let a = 10;

// if (true) {
//     let b = 20;
//     console.log(a);
// }b
// console.log(b);
// let b=20;


// // var (old,function scoped)
// if (true) {
//     var x = 10;
//     var x = 20;
// }
// console.log(x); // (accesible outside the block)


//hosting

// console.log(a); //undefined
// var a = 10;

// console.log(b); //error
// let b = 20;

// var z;
// console.log(z);


// Loose (==) vs strict (===) Equality

// s == "s"
// true == 1
// null == undefined

// s=== "S"
// true === 1
// null === undefined

// forEach()

// let numbers = [10, 20, 30, 40];

// numbers.forEach()

// numbers.forEach(function(i){
//     console.log(i)
// })

// numbers.forEach()

// numbers.forEach(function(value){
      
// })


// Arrow function

// function fib(n){   // let fib = (n)=>{}
//     if(n==1){
//         return 1;
//     }
//     if(n<=0){
//         return 0;
//     }

//     return fib(n-1)+fib(n-2);
// }

// console.log(fib(10))


//IIFE function

// (function(){
//     console.log("I am running automatically");
// })();

// (function (name) {
//     console.log("Hello " + name);

// })
// ("Swati");

// (function(){

// })();

//object

// let user = {
//     name: "Swati",
//     age: 21,
//     isAdmin: true
// };

// for(let key in user){
//     console.log("key : ",key , "value :",user[key]);
// }


// console.log("USER", user);

// let user2 = new Object();
// user2.name = "SWati";
// user2.age = 21;

// console.log("USER",user2);

// console.log("user 2 name", user2.name);

// dot notation

// console.log(user["name"]);

// bracket notation
// console.log(user["name"]);

// objects with function and this keyword

// let firstName = "Mumbai";
// let person = {
//     firstName: "Ananya",
//     greet: function() {
//         return "Hello " + this.firstName;
//     }
// };
// console.log(person.greet());

// // nested objects

// let company = {
//     name: "Google",
//     location: {
//         city: "Bangalore",
//         pincode: 560001,
//         googlemap:{
//             latitude:" ",
//             longitute:" "
//         }
//     }
// };

// console.log(company.location.pincode);

// // Traversal of object in js

// let company = {
//     name: "Google",
//     location: {
//         city: "Bangalore",
//         pincode: 560001,

//     }
// };

// function printObject(company) {
//     for (key in company) {
//         if (typeof company[key] === 'object') {
//             // for (let innerkey in company[key]) {
//             //     console.log(innerkey, company[key][innerkey]);
//             // }
//             console.log("Object",company[key]);
//             printObject(company[key]);
//         }
//         else {
//             console.log(key, company[key]);
//         }
//     }                    
// }

// printObject(company);

// // arrays

// let a1 = [1,2,3];
// let a2 = a1;

// a2.push(4);
// console.log(a1);  //[1,2,3,4]

// //copy methods 
// let b = a1;
// b.push(55);
// console.log(a1);

// let c =[...a1];
// c.push(90);
// console.log(a1);

// //clone method / deep copy method
// let d = structuredClone(a1);
// d.push(99);
// console.log(a1);






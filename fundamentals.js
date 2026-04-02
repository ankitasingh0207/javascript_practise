// callbacks

// function greet(name,callback) {
//     console.log("Hello " + name);
//     callback();  // or sayBye
// }

// function sayBye() {
//     console.log("Bye!");
// }

// greet("Ankita", sayBye);


//callbacks
// function greet(name, sayBye) {
//     console.log("hello " + name);
//     sayBye();
//     console.log("call returning back to greet")
// }

// function sayBye() {
//     console.log("say bye!");
// }

// greet("Ankita", ()=>{
//     console.log("say bye");
// };


// function sayBye(){
// }


// HDF--> High Order Function

// function calculate(a,b, operation) {
//     return operation(a,b);
// }

// function add(x,y) {
//     return x + y;
// }

// console.log(calculate(10, 5, add));

// Every callback is passed to a HDF
// Function using another function = Higher Order Function
// Function being passed = Callback


//forEach
// let students = ["Ankita", "Swati", "Raunak"];

// students.forEach((name, index ,array) => {
//     console.log(index + " -> " + name);
// });

// students.forEach((i,j,k)=>{
//     console.log("array log",i,j,k);
// })


// let prices = [100, 200, 300];

// let gstPrices = prices.map(p => p + p * 0.18);

// let gstPrices2 = prices.map((value)=>{
//     return value + value * 0.18;
// })
// console.log(gstPrices,prices);

// let r1 = prices.map(
//     (x)=>{
//         return x*x;
//     }
// )
// console.log("Map result",r1);


//Area of Circle

// let radius = [1,2,3];

// let area = radius.map((r)=> 3.1*r*r);
// console.log("area",area);


// Circumference of circle

// let radius =[1,2,3];

// let circumference = radius.map((r)=>{
//     return 3.14*2*r;
// })

// console.log(circumference);


// create a new array with elements

// let users = [
//     {name: "A", age: 17, height:170},
//     {name: "B", age: 22, height:168},
//     {name: "C", age: 15, height:176}
// ];


// let adults = users.filter(u => u.age >= 18);

// let adults = users.filter((u)=>{
//     return  users ? u.age>18 : u.name ;
// });

// console.log(adults)


// Reduce array toa single value.

// let cart = [
//     {item: "Book", price: 200 , loss:50},
//     {item: "Pen", price: 50 , loss:90},
//     {item: "Bag", price: 1000 , loss:50},
// ]

// let initalLoss = 10;

// // let total = cart.reduce((sum, obj) => {
// //     return sum + obj.price},
// //     0);

// let loss = cart.reduce((loss,obj)=>{
//     return loss+obj.loss;
// },initalLoss);

// console.log(total);
// console.log(loss);


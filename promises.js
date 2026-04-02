// let success = true

// let myPromise = new Promise ((resolve,reject)=>{
//     if(success){
//         resolve("SUCCESS")
//     }
//     else{
//         reject("FAILURE")
//     }
// }) 

// Or

let success = true

let myPromise = new Promise ((resolve,reject)=>{
    if(success){
        resolve("Printing from resolve block ")
    }
    else{
        reject("Printing from reject block")
    }
}) 


// handling promises

myPromise.then(result =>{
    console.log("result",result);
})
.catch(error=>{
    console.log("error",error)
})
.finally(()=>{
    console.log("Completed");
})


//Example

fetch("https://dummyjson.com/products")
.then(response => response.json())
.then(data => {
    console.log(data.products);
})
.catch(error => {
    console.log("Error:", error);
});

// Example

fetch("https://dummyjson.com/products")
.then((response)=>{ 
    console.log("raw response",response);
    return response.json
})
.then(data => {
    console.log(data.products);
}) 
.catch(error => {
    console.log("Error:", error);
});

// fetch("").then(res=>res.json).then(data=>console.log(data.products)).catch()


//promises vs Callback

// function getData(callback) {
//     setTimeout(() => {
//         callback("Data");
//     }, 5000);
// }

// getData(data => {
    // console.log()

// })
// console.dir(document);


//getElemenById

// let h = document.getElementById("heading");
// console.log(h);


// //getElementByClass

//  let items = document.getElementsByClassName("text");
//  console.log(items[0].innerHTML);
// consosle.log(items);


//Query selector

// let item =document.querySelector(".text");
// let item2 =document.querySelectorAll(".text");

// let box = document.getElementById("box");
// console.log(box.innerHTML);
// console.log(box.innerText);


// Providing Styling

// box.style.color = "red";
// box.style.background = "yellow";
// box.style.fontSize = "24";


// Creating New Element

let newP = document.createElement("p");
newP.innerText = "I am created by JS";

// newelement.style.fontWeight = "bold";
// newelement.style.color = "red";
// newelement.style.fontsize = "300px";

document.body.appendChild(newP);
// newP.remove();
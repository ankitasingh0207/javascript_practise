let btn = document.getElementById("btn");
console.log(btn);

let msg = document.getElementById("msg");
btn.addEventListener("click",show);
console.log("msg",msg)

function show(){
    console.log("show");
    msg.innerHTML="I am clicked"
}


btn.addEventListener("click", function(event) {
    console.log(event);
    console.log(event.type);
    console.log(event.target);
});


// keystrokes
document.addEventListener("keydown", function(e) {
    console.log(e.key);
});


// bubbling
parent.addEventListener("click", () => {
    console.log("Child clicked");
},true);


// stop propagation

// child.addEventListener("click",function(e){
//     e.stopPropagation()
//     console.log("stop propagation");
// })
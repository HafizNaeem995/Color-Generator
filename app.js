let box = document.getElementsByClassName("color-box");
let p = document.getElementsByClassName("color-id");
let btn = document.getElementsByClassName("btn");
console.log(box[0])
let code = 123456789;
let number  = "#";
btn[0].addEventListener("click", ()=>{
    let hex= number + Math.floor(Math.random() * 1000000  ) + "ff";
    box[0].style.backgroundColor = hex
    console.log(hex);
});



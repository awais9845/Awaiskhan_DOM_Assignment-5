// task 1

let showalert = document.getElementById("showalert");

showalert.addEventListener("click", () => {
  alert("Button clicked succesfully");
});

// task 2

let updateparagraph = document.getElementById("updateparagraph");
let para1 = document.getElementById("para1");
updateparagraph.addEventListener("click", () => {
  para1.innerText = "Text Updated Succesfully";
});

// task 3

let body = document.body;
let changeBodyColor = document.getElementById("changeBodyColor");

changeBodyColor.addEventListener("click", () => {
  body.style.backgroundColor = "gray";
});

// task 4
let typing = document.getElementById("typing");
let liveTyping = document.getElementById("liveTyping");

typing.addEventListener("input", () => {
  liveTyping.innerText = typing.value;
});

// task 5

// let mouseover = document.getElementById("m");
mouseover.addEventListener("mouseenter", () => {
  mouseover.style.backgroundColor = "lightgray";
});
mouseover.addEventListener("mouseleave", () => {
  mouseover.style.backgroundColor = "white";
});

// task 6
let DCM = document.getElementById("DCM");

DCM.addEventListener("dblclick", () => {
  alert("Double Click Detected");
});

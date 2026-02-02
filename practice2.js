// get p element
// let contentElement = document.getElementById("content");
// // console.log(contentElement)
// contentElement.style.background = "blue";

// let h1Element=document.getElementById("title")
// h1Element.style.background="yellow"
// h1Element.style.color="red"

// let boxes=document.getElementsByClassName("box");
// console.log(boxes)

// // 
// for(i=0;i<boxes.length;i++){
//     boxes[i
//     ].style.background="blue";
// }
// // 
// let pTag=document.getElementsByTagName("p");
// console.log(pTag)
// for(i=0; i<pTag.length; i++){
//     pTag[i].style.background="cyan"
// }

// let elemnt=document.querySelector("#title"); id 
// elemnt.style.background="blue" 

// let element2=document.querySelector(".box"); class
// element2.style.background="green";

// let ALLboxes=document.querySelectorAll(".box");
// for(i=0;i<ALLboxes.length;i++){
//     ALLboxes[i].style.background="grey"
// }


// SECTION A : SELECTING ELEMENTS (1–10)
// 1:
let title = document.getElementById("mainTitle");
title.innerHTML = "Welcome to the DOM Laboratory";
// 2
let info = document.getElementsByClassName("info");

for (item of info) {
  item.style.color = "red";
}
// 3
let section1 = document.getElementById("section1"); // .getElementsByTagName("p")

allPragraph = section1.getElementsByTagName("p");

for (item of allPragraph) {
  item.style.background = "lightblue";
}
// 4
let pragraph1 = section1.querySelector("p");
pragraph1.style.fontWeight = "bold";
// 5
let items = document.querySelector("#myList").querySelectorAll("li");
console.log(items);

for (item of items) {
  item.style.border = "1px solid black";
}
// 6
let links=document.querySelector("#myLink")
links.textContent="Visit google"
// 7:
let crd=document.querySelector("#section4",".card")
crd.style.background="orange";
// 8:
let secondinfo=document.querySelectorAll(".info")
secondinfo[1].style.fontSize="30px"
// 9:
// let allDivs = document.getElementsByTagName("div");
// for (div of allDivs) {
// div.classList.add("highlight");
// }
// 10:
let outputchange = document.querySelector("#output h2");
outputchange.textContent = "DOM Output Area";

//    SECTION B : CHANGING CONTENT, ATTRIBUTES & STYLES (11–17
// 11:

pragraph1.textContent = "This text was updated using textContent()";
// 12:
let section2 = document.querySelector("#section2");

section2Link = document.querySelectorAll("a");
for (link of section2Link) {
  link.innerHTML = "new Dynamic link";
}
// 13:
let value = document.getElementById("myLink").getAttribute("id");
console.log(value);
// 14:
let myLink = document.getElementById("myLink");
myLink.setAttribute("href", "https://example.com");

// 15:
let sec1=document.getElementById("section1")
sec1.style.background= "green"

let sec3=document.getElementById("section3")
sec3.style.color= "blue"
// 16:
let highlight=document.getElementById("section1")
highlight.classList.add("highlight")
// 17:
let highlightRemove=document.getElementById("section1")
highlightRemove.classList.remove("highlight")

link = document.getElementsByClassName("link");
for (i of link) {
  i.style.background = "cyan";
}

// SECTION C: CREATING & INSERTING ELEMENTS (18–25)
// 18

// let p = document.createElement("p");
// p.innerHTML = "this is the created pragraph";
// let output = document.getElementById("output");
// output.appendChild(p);

let p= document.createElement("p")
p.innerHTML = "New paragraph created";
let output = document.getElementById("output")
output.appendChild(p)
// 19:
let li= document.createElement("li")
li.innerHTML = "Item D";
let mYLIST = document.getElementById("myList")
mYLIST.appendChild(li)

// 20:
let Newdv=document.createElement("div")
Newdv.className = "card";
Newdv.textContent = "Dynamically Added Box"
document.body.appendChild(Newdv)



// 21:
let txtX = document.createElement("li");
txtX.innerHTML = "Item X";

let myList = document.getElementById("myList");
let allLi = myList.getElementsByTagName("li");

for (let l of allLi) {
  if (l.innerHTML === "Item B") {
    myList.insertBefore(txtX, l);
    break;
  }
}

// 22:
let newInsert = document.createElement("p");
newInsert.innerHTML = " Before the First Paragraph";
let insert = document.querySelector("#section1 p");
insert.before(newInsert);

// 23:
let button= document.createElement("button")
button.textContent = "alert"
button.onclick= () => alert("Hello");
newbtn=document.getElementById("section4")
newbtn.appendChild(button)

// 24:

let otput=document.getElementById("output")
otput.innerHTML += "<h2>Extra Output</h2>";

// 25:
let prgraph = document.getElementById("p1").cloneNode(true);
let duplicate = document.getElementById("section3");
duplicate.appendChild(prgraph);

// SECTION D: REMOVING & REPLACING ELEMENTS (26–34)

// 26:
// let ItemA = document.getElementById("myList").getElementsByTagName("li")
// ItemA.removeChild(ItemA[1])
// ItemA.remove();
let ItemA = document.getElementById("myList");
let RemoveItem = ItemA.getElementsByTagName("li");
ItemA.removeChild(RemoveItem[1]);

// 27:
// section4.remove();

// 28:
myList.lastElementChild.remove();

// 29:
let btnMsg = document.getElementById("btnMsg");
btnMsg.remove();

// 30:
let ItemB = document.querySelector("#myList li:nth-child(2)");
let replacedItem = document.createElement("li");
replacedItem.innerHTML = "Replaced Item";
ItemB.replaceWith(replacedItem);

// 31:
let headreplace = document.createElement("h1");
headreplace.innerHTML = "DOM Mastery in Progress";
document.getElementById("mainTitle")
title.replaceWith(headreplace)

// // 32:
let replaceInfo = document.querySelectorAll(".info");
for (info of replaceInfo) {
  let newP = document.createElement("p");
  newP.innerHTML = "Replaced Info Paragraph";
  info.replaceWith(newP);
}

// 33:

let sctn2 = document.getElementById("section2");
let oldLink = section2.querySelector("a");

let newButton = document.createElement("button");
newButton.textContent = "Click Here";

sctn2.replaceChild(newButton, oldLink);

// 34:
let replaceH2= document.getElementById("output");
let oldH2 = replaceH2.querySelector("h2");

let newH2 = document.createElement("h2");
newH2.textContent = "Replaced Output Heading";

replaceH2.replaceChild(newH2, oldH2);

title.remove();

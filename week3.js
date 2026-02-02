clickMe.addEventListener("click" ,function (){
    clickMe.style.background="red"
})
let dblclickMe= document.getElementById("dblClickBtn");
let outparagraph1=document.getElementById("clickOutput")
dblclickMe.addEventListener("dblclick" , function(){
    outparagraph1.innerHTML="dbl button clicked "
})
dblclickMe.innerText="wow"

clickMe.addEventListener("click" , function(){
    console.log("click")
})
dblclickMe.addEventListener("dblclick" , function(){
    console.logO("dblclick")
})

// hover event

let hover=document.getElementById("hoverBox");
hover.addEventListener("mouseover", function(){
    hover.style.background="green"
    
})
hover.addEventListener("mouseout", function(){
    hover.style.background="red"
     hover.innerHTML=""
})
let phover=document.getElementById("hoverOutput")
hover.addEventListener("mouseenter", ()=>phover.innerHTML="mouse enter")
hover.addEventListener("mouseleave", ()=>phover.innerHTML="mouse leave")

hover.addEventListener("mouseover", function(){
   hover.innerHTML="Hovering!"
})
hover.addEventListener("mouseout", function(){
   hover.innerHTML="hover over me!"
})

// focus/blur
let Focus=document.getElementById("focusInput")
let focusoutput=document.getElementById("focusOutput")
Focus.addEventListener("focus", ()=>{
    focusoutput.innerHTML="input focused"
})
let Blur=document.getElementById("focusInput")
Blur.addEventListener("blur", ()=>{
    focusoutput.innerHTML="input blurred"
})
Focus.addEventListener("focus", ()=>{
    Focus.style.border="2px solid blue";
})
Blur.addEventListener("blur", ()=>{
    Blur.style.borderColor=""
})
Focus.addEventListener("blur", ()=>{
    console.log('input focused')
})
// input AND change

let output=document.getElementById("inputOutput")
let Selecttext=document.getElementById("liveInput")
Selecttext.addEventListener("change", (event)=>{
    output.innerHTML=event.target.value
})

let SelectValue=document.getElementById("selectInput")
SelectValue.addEventListener("change", (event)=>{
    output.innerHTML=event.target.value
})
let Selecttext1=document.getElementById("liveInput")
Selecttext1.addEventListener("keyup", (event)=>{
    output.innerText+= event.key
})

let SelectValue1=document.getElementById("selectInput")
SelectValue1.addEventListener("change", (event)=>{
    output.innerHTML=event.target.value
})

SelectValue1.addEventListener("change", ()=>{
    alert(SelectValue.value)
})

// keyboard event

let keyOutput=document.getElementById("keyOutput")
let key=document.getElementById("keyInput")
key.addEventListener("keydown", (event)=>{
    keyOutput.innerHTML=event.target.value
})
key.addEventListener("keydown", ()=>{
    keyOutput.innerHTML="enter pressed"
})
key.addEventListener("keydown", (event)=>{
    if (event.key === "backspace"){
        keyOutput.textContent=""
    }
})

// scroll event

let scroll=document.getElementById("scrollContent").parentElement;
let scrollOutput=document.getElementById("scrollOutput")
scroll.addEventListener("scroll",()=>scrollOutput.innerHTML="scrolling...")
scroll.addEventListener("scroll",()=>{
    if(scroll.scrollTop > 100){
        scroll.style.backgroundColor="red"
    }
})
scroll.addEventListener("scroll",()=>{
    scrollOutput.innerHTML="scrolled to bottom!"
    
})

// content menu

let contextbox=document.getElementById("contextBox")
let contextOutput=document.getElementById("contextOutput")
contextbox.addEventListener("contextmenu", (event)=>{
    event.preventDefault();
    contextOutput.textContent= "right click detected!"
})
contextbox.addEventListener("contextmenu", ()=>{
    contextbox.style.backgroundColor="yellow"
})

// Event Delegation

let delegationList=document.getElementById("delegationList")
let outputList=document.getElementById("delegationOutput")
delegationList.addEventListener("click", (event)=>{
    if(event.target.tagName ==="LI"){
        outputList.innerText="clicked " + event.target.innerText
    }
})

delegationList.addEventListener("mouseover", (event)=>{
    if(event.target.tagName ==="LI"){
        event.target.style.backgroundColor="blue"
    }
})
delegationList.addEventListener("mouseout", (event)=>{
    if(event.target.tagName ==="LI"){
        event.target.style.backgroundColor=""
    }
})

delegationList.addEventListener("dblclick", (event)=>{
    if(event.target.tagName ==="LI"){
       event.target.remove();
    }
})

let newli=document.createElement("li")
newli.innerHTML="new delegation item 4"
delegationList.append(newli)
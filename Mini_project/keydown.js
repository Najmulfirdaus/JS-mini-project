// let h1=document.querySelector("h1");
// h1.addEventListener("keydown",function(evt){
//   console.dir(evt)
// })
let h1=document.querySelector("h1");
window.addEventListener("keydown",function(evt){
    console.dir(evt)
    // console.dir(evt.key);
    if(evt.key==" "){
    
    h1.textContent="SPACE";}
    else{
        h1.textContent=evt.key;
    }
  
})

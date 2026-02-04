/* input EVENT    */

let input=document.querySelector("input");
console.dir(input)

input.addEventListener("input",function(evt){
    // console.dir(evt.data)
   if(evt.data!==null){
   console.log(evt.data)
   }
})


/* change EVENT*/

let sel=document.querySelector("select");
sel.addEventListener("change",function(dets){
    console.dir(dets.target.value)
    h1.textContent=`${dets.target.value} is selected`;

h1.classList.add("color");
})
    
h1=document.querySelector("h1");

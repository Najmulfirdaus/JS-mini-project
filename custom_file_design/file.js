let fileinp=document.querySelector("#fileinp");
let btn=document.querySelector("#btn");

btn.addEventListener("click",function(e){
// console.dir(e)
    fileinp.click();
fileinp.addEventListener("change",function(dets){
   
    // console.log(dets.target.files[0].name);
    const files=dets.target.files[0];
    if(files){
        btn.textContent=files.name
    }
})

})


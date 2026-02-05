let form=document.querySelector("form");
let input=document.querySelectorAll("input");
let main=document.querySelector("#main");

form.addEventListener("submit",function(dets){
    dets.preventDefault();
    console.log(input[0].value,input[1].value,input[2].value);

    let card=document.createElement("div");
    card.classList.add("card");

    let profile=document.createElement("div");
    profile.classList.add("profile")

    let img=document.createElement("img");
    // img.classList.add("profile img")
    img.setAttribute("src",input[0].value)

    let  h3=document.createElement("h3");
    h3.textContent=input[1].value;
    let h5=document.createElement("h5");
    h5.textContent=input[2].value;
    let p=document.createElement("p");
    p.innerText=input[3].value;

    profile.appendChild(img);
    card.appendChild(profile);
    card.append(h3,h5,p);
    main.append(card);



    input.forEach(function(inpu){
        if(inpu.type!== "submit"){
            inpu.value= "";
        }
    })
})
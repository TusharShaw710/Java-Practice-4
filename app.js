let love=document.querySelector("i");
let card=document.querySelector("#card");

card.addEventListener("dblclick",()=>{
    
    love.style.transform="translate(-50%,-50%) scale(1) rotate(0deg)";
    love.style.opacity=1;
    
    setTimeout(()=>{
        
        love.style.transform="translate(-50%,-300%) scale(1) rotate(0deg)";
    },800);
    setTimeout(()=>{
        love.style.opacity=0;
    },1000);
    setTimeout(()=>{
        love.style.transform="translate(-50%,-50%) scale(0) rotate(-60deg)";
    },1200);
})
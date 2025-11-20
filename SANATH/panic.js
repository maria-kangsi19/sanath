let custom=document.querySelector("#custom");
let trigger=document.querySelector("#trigger");
let panic=document.querySelector("#panic");
trigger.addEventListener("click",()=>{
        alert("trigger alarm will be activated in 10 seconds.");
});
panic.addEventListener("click",()=>{
    alert("Panic mode will be activated in 10 seconds.");
});
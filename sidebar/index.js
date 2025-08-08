let btnClick = document.getElementsByClassName("sidebar-toggle")[0];
let pick = document.getElementsByClassName("sidebar")[0];
btnClick.addEventListener("click",function(){

    
    pick.classList.toggle("show-sidebar");
})

let closeBtn = document.getElementsByClassName("close-btn")[0];

closeBtn.addEventListener("click",function(){
    pick.classList.remove("show-sidebar");
})
let open_modal = document.getElementsByClassName("modal-btn")[0];
let sel = document.getElementsByClassName("modal-overlay")[0];
open_modal.addEventListener("click", function(){
    
    sel.classList.add("open-modal");
});

let clsBtn = document.getElementsByClassName("close-btn")[0];
clsBtn.addEventListener("click",function(){
    sel.classList.remove("open-modal");
});
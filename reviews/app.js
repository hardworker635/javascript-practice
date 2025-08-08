// when i want a group of data
class Person{
    constructor(name, job, img, text){
        this.name = name;
        this.job = job;
        this.img = img;
        this.text = text;

    }
}

const susan = new Person("susan smith","web developer","person-1_rfzshl.jpg","I'm baby meggings twee health goth +1. Bicycle rights tumeric chartreuse before they sold out chambray pop-up. SShaman humblebrag pickled coloring book salvia hoodie, cold-pressed four dollar toast everyday carry");
const anna = new Person("anna johnson","web designer","https://www.course-api.com/images/people/person-2.jpeg","Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal.");
const peter = new Person("peter jones","intern","https://www.course-api.com/images/people/person-4.jpeg","Sriracha literally flexitarian irony, vape marfa unicorn. Glossier tattooed 8-bit, fixie waistcoat offal activated charcoal slow-carb marfa hell of pabst raclette post-ironic jianbing swag.");
const bill = new Person("bill anderson","the boss","https://www.course-api.com/images/people/person-3.jpeg","Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic.");

const objs = [susan,anna,peter,bill];

let imgSel = document.getElementById("person-img");
let authorSel = document.getElementById("author");
let jobSelect = document.getElementById("job");
let infoSelect = document.getElementById("info");

window.addEventListener("load",function(){
    imgSel.setAttribute("src",susan.img);
    authorSel.innerText = susan.name;
    jobSelect.innerText = susan.job;
    infoSelect.innerText = susan.text;
})

let rightbtn = document.querySelector(".next-btn");

let num = 0;

rightbtn.addEventListener("click",function(){
    num = (num+ 1)%4; // division of two integers gives decimal value.
    imgSel.setAttribute("src",objs[num].img);
    authorSel.innerText = objs[num].name;
    jobSelect.innerText = objs[num].job;
    infoSelect.innerText = objs[num].text;

})

let leftBtn = document.querySelector(".prev-btn");

leftBtn.addEventListener("click",function(){
    num = (num - 1)%4;
    num = calc_num(num);
    imgSel.setAttribute("src",objs[num].img);
    authorSel.innerText = objs[num].name;
    jobSelect.innerText = objs[num].job;
    infoSelect.innerText = objs[num].text;
})

function calc_num(val){
    if(val < 0){
        val = 3;
    }
    return val;
}

let suprise = document.getElementsByClassName("random-btn")[0];

suprise.addEventListener("click", function(){
    let rand1 = Math.floor(Math.random() * 4);
    imgSel.setAttribute("src",objs[rand1].img);
    authorSel.innerText = objs[rand1].name;
    jobSelect.innerText = objs[rand1].job;
    infoSelect.innerText = objs[rand1].text;
})
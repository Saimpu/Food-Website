const visit=document.querySelector(".visit")
const shop=document.querySelector(".Shop")
const burger=document.querySelector(".burger")
const best=document.querySelector(".best")
const Delicious=document.querySelector(".Delicious")
const best1=document.querySelector("#best")
const Blogs=document.querySelector(".Blogs")
const footer=document.querySelector("footer")
const items=document.querySelector(".items")
const pages=document.querySelector(".pages")
const deals=document.querySelector(".deals")
const blogs=document.querySelector(".blogs")
const home=document.querySelector(".home")
const side=document.querySelector("#side")
const aside=document.querySelector("aside")
side.addEventListener("click",function(){
    aside.style.display="block"
})
side.addEventListener("dblclick",function(){
    aside.style.display="none"
})


shop.addEventListener("click",function(){
    visit.style.display="block"
    burger.style.display="none"
    best.style.display="none"
    Delicious.style.display="none"
    best1.style.display="none"
    Blogs.style.display="none"
    footer.style.display="none"
    visit.style.marginTop="100px"

})
items.addEventListener("click",function(){
    visit.style.display="none"
    burger.style.display="none"
    best.style.display="block"
    Delicious.style.display="none"
    best1.style.display="none"
    Blogs.style.display="none"
    footer.style.display="none"
    best.style.marginTop="100px"

})
pages.addEventListener("click",function(){
    visit.style.display="none"
    burger.style.display="none"
    best.style.display="none"
    Delicious.style.display="block"
    best1.style.display="none"
    Blogs.style.display="none"
    footer.style.display="none"
    Delicious.style.marginTop="100px"

})
home.addEventListener("click",function(){
    visit.style.display="block"
    burger.style.display="block"
    best.style.display="block"
    Delicious.style.display="block"
    best1.style.display="block"
    Blogs.style.display="block"
    
    

})
deals.addEventListener("click",function(){
    visit.style.display="none"
    burger.style.display="none"
    best.style.display="none"
    Delicious.style.display="none"
    best1.style.display="block"
    Blogs.style.display="none"
    footer.style.display="none"
    best1.style.marginTop="100px"

})
blogs.addEventListener("click",function(){
    visit.style.display="none"
    burger.style.display="none"
    best.style.display="none"
    Delicious.style.display="none"
    best1.style.display="none"
    Blogs.style.display="block"
    footer.style.display="none"
    Blogs.style.marginTop="100px"

})

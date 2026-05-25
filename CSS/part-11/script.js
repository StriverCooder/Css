
let navBar = document.querySelector('nav');

window.addEventListener('scroll',(e)=>{
    if(window.scrollY > 100){
        navBar.classList.add('stick');
    }else{
        navBar.classList.remove('stick');
    }
});






















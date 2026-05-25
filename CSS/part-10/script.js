
let nameInput = document.querySelector("#name");
let emailInput = document.querySelector("#email");
let nameVal = document.querySelector('.nameValue');
let emailVal = document.querySelector('.emailValue');


nameInput.addEventListener('input',(event)=>{
    nameVal.textContent = event.target.value;
});


emailInput.addEventListener('input',(event)=>{
    emailVal.textContent = event.target.value;
});

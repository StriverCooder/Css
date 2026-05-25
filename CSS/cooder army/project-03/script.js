
const div = document.querySelector('#time');

setInterval(()=>{
    let time = new Date().toLocaleTimeString();
    div.textContent = time;
},1000);




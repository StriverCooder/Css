
let inp = document.querySelector('#taskInp');
let addButton = document.querySelector('.addBtn');
let todoconatiner = document.querySelector('.todoContainer');

addButton.addEventListener('click',postData);

let api = 'https://69f5b782fb098eb7f0b57c31.mockapi.io/api/v1/todos';

async function fethData(){
    let response = (await fetch(api)); // Get data
    let data = await response.json();

    data.forEach(obj => {
       let div = document.createElement('div');
       div.className = 'todo';
       div.innerHTML = 
       `<p>${obj.text}</p>
            <div>
                <button class='deleteBtn'>Delete</button>
                <button>Edit</button>
            </div>`

        let deleteBtn = div.querySelector('.deleteBtn');
        deleteBtn.addEventListener('click',()=>{
            deleteData(obj.id);
        });
        
        todoconatiner.append(div);    
    });
}

fethData();

async function postData(){
    let value = inp.value;

    let objData = {
        text:value.trim()
    }

    let response = (await fetch(api , 
        {
            method:'POST',
            headers:{
                'Content-Type':'application/json',
            },
            body:JSON.stringify(objData)
        })); // post data

    // let data = await response.json();
    // console.log(response);

    if(response.status ===201){
        fethData();
    }
}

postData();


async function deleteData(id){
    let response = (await fetch(`${api}/${id}`,{
        method:'DELETE',
    })); // delete data

    if(response.status === 200){
        fethData();
    }
}

















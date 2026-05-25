
async function fethData(){
    let response = await fetch('https://jsonplaceholder.typicode.com/users');
    console.log(await response.json());
}

fethData();


async function fethData2(){
    let response = await fetch('https://newsapi.org/v2/everything?q=tesla&from=2026-04-02&sortBy=publishedAt&apiKey=bb6b608fa9c04b849b1eb63f6b90333a');
    console.log(await response.json());
}

fethData2();








































































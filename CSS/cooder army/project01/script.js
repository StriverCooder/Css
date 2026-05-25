const quotes = [
    "Stay hungry, stay foolish.",
    "The best way to get started is to quit talking and begin doing.",
    "Don’t let yesterday take up too much of today.",
    "It’s not whether you get knocked down, it’s whether you get up.",
    "If you are working on something exciting, it will keep you motivated.",
    "Success is not in what you have, but who you are.",
    "Dream big and dare to fail.",
    "Do something today that your future self will thank you for.",
    "Hard work beats talent when talent doesn’t work hard.",
    "Don’t watch the clock; do what it does. Keep going.",
    "Opportunities don't happen. You create them.",
    "Push yourself, because no one else is going to do it for you.",
    "Great things never come from comfort zones.",
    "Success doesn’t just find you. You have to go out and get it.",
    "The harder you work for something, the greater you’ll feel when you achieve it.",
    "Dream it. Wish it. Do it.",
    "Sometimes we’re tested not to show our weaknesses, but to discover our strengths.",
    "Don’t stop when you’re tired. Stop when you’re done.",
    "Wake up with determination. Go to bed with satisfaction.",
    "Little things make big days."
  ];

const btn = document.querySelector('button');
const heading = document.querySelector('h1');

btn,addEventListener('click',()=>{
    const idx = Math.floor(Math.random()*20);
    heading.innerText = quotes[idx];
    heading.style.backgroundColor="yellow";
    heading.style.color = "red";
});



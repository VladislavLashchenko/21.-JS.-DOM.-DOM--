
const section = document.createElement('section');
section.id = 'root';
section.textContent = 'Це є DOOM!';
section.style.color = 'darkgreen';
section.style.fontSize = '20px';
document.body.appendChild(section);

const existingElement = document.querySelector('div, section'); 
if (existingElement) {
  existingElement.style.backgroundColor = 'purple';
  existingElement.style.color = 'white';
}

const userName = prompt("Як тебе звати?");
if (userName) {
  const greeting = document.createElement('h1');
  greeting.textContent = `Вітаю, ${userName}`;
  document.body.appendChild(greeting);
}

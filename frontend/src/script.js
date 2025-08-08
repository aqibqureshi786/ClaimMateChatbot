// script.js

const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const chatBox = document.getElementById('chat-box');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const userMsg = input.value.trim();
  if (!userMsg) return;

  appendMessage(userMsg, 'user-message');
  input.value = '';
  
  // Send to backend
  const response = await fetch('http://localhost:8000/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: userMsg }),
  });

  const data = await response.json();
  appendMessage(data.response, 'bot-message');
});

function appendMessage(text, className) {
  const p = document.createElement('p');
  p.className = className;
  p.textContent = text;
  chatBox.appendChild(p);
  chatBox.scrollTop = chatBox.scrollHeight;
}

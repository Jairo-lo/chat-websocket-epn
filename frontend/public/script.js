let ws;
let username = '';
let connected = false;

const loginScreen = document.getElementById('loginScreen');
const chatScreen = document.getElementById('chatScreen');
const usernameInput = document.getElementById('usernameInput');
const loginBtn = document.getElementById('loginBtn');
const messagesDiv = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

// 🔗 Conectar al backend WebSocket
function connect() {
  const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
  ws = new WebSocket(`${protocol}//localhost:3000`);

  ws.onopen = () => {
    connected = true;
    console.log('Conectado al servidor WebSocket');
  };

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    addMessage(msg.username, msg.text, msg.timestamp);
  };

  ws.onclose = () => {
    connected = false;
    console.warn('Desconectado del servidor. Reintentando...');
    setTimeout(connect, 3000);
  };
}

// 🧠 Manejar login
loginBtn.addEventListener('click', () => {
  const name = usernameInput.value.trim();
  if (!name) {
    alert('Por favor ingresa tu nombre');
    return;
  }
  username = name;
  loginScreen.classList.add('d-none');
  chatScreen.classList.remove('d-none');
  connect();
});

// 💬 Enviar mensaje
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
  const text = messageInput.value.trim();
  if (!text || !connected) return;
  const message = { username, text };
  ws.send(JSON.stringify(message));
  addMessage(username, text, new Date().toLocaleTimeString(), true);
  messageInput.value = '';
}

// 📩 Mostrar mensaje
function addMessage(sender, text, time, isLocal = false) {
  const div = document.createElement('div');
  div.classList.add('message');
  div.classList.add(isLocal ? 'sent' : (sender === username ? 'sent' : 'received'));
  div.innerHTML = `<strong>${sender}</strong><br>${text}<br><small>${time}</small>`;
  messagesDiv.appendChild(div);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// 🌗 Modo claro/oscuro
themeToggle.addEventListener('click', () => {
  const dark = body.classList.toggle('dark-mode');
  body.classList.toggle('light-mode', !dark);
  themeToggle.innerHTML = dark
    ? '<i class="bi bi-sun"></i> Modo claro'
    : '<i class="bi bi-moon"></i> Modo oscuro';
});

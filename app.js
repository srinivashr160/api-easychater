const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');
const messageList = document.getElementById('messageList');

function appendMessage(role, text) {
  const messageEl = document.createElement('div');
  messageEl.className = `message ${role}`;

  const meta = document.createElement('span');
  meta.className = 'meta';
  meta.textContent = role === 'user' ? 'You' : 'EasyChater';

  const body = document.createElement('div');
  body.textContent = text;

  messageEl.appendChild(meta);
  messageEl.appendChild(body);
  messageList.appendChild(messageEl);
  messageList.scrollTop = messageList.scrollHeight;
}

function mockBotReply(userMessage) {
  return `Echo: ${userMessage}`;
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const message = messageInput.value.trim();
  if (!message) return;

  appendMessage('user', message);
  messageInput.value = '';
  messageInput.focus();

  setTimeout(() => {
    const reply = mockBotReply(message);
    appendMessage('bot', reply);
  }, 600);
});

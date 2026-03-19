const form = document.getElementById('loginForm');
const message = document.getElementById('message');

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  if (!email || !password) {
    showMessage('Email and password are required.', 'error');
    return;
  }

  if (!email.includes('@')) {
    showMessage('Email must contain @.', 'error');
    return;
  }

  if (password.length < 8) {
    showMessage('Password must be at least 8 characters long.', 'error');
    return;
  }

  try {
    const response = await fetch('/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    showMessage(data.message, response.ok ? 'success' : 'error');
  } catch (error) {
    showMessage('Server error. Please try again later.', 'error');
  }
});

function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

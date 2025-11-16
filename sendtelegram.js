window.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('regForm');
  const nameInput = document.getElementById('fullname');
  const phoneInput = document.getElementById('phone');
  const msgDiv = document.getElementById('msg');

  // Telegram bot token va chat ID ni shu yerga o‘zgartir
  const TELEGRAM_BOT_TOKEN = '8169364397:AAHqU7iWW9I1byi1nvrgFcn4eOxho01S17o';
  const TELEGRAM_CHAT_ID = '8246219270';

  function sendTelegramMessage(text) {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    
    return fetch(url, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: text,
        parse_mode: 'HTML'
      })
    }).then(res => res.json());
  }

  function validateName(name) {
    return name.trim().length >= 3;
  }

  function validatePhone(phone) {
    const phoneRegex = /^\+998\d{9}$/;
    return phoneRegex.test(phone.trim());
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msgDiv.textContent = '';
    msgDiv.className = 'msg';

    const nameVal = nameInput.value.trim();
    const phoneVal = phoneInput.value.trim();

    if (!validateName(nameVal)) {
      msgDiv.textContent = 'Please enter a valid name (at least 3 characters).';
      msgDiv.classList.add('error');
      return;
    }

    if (!validatePhone(phoneVal)) {
      msgDiv.textContent = 'Phone number must be in format +998XXXXXXXXX.';
      msgDiv.classList.add('error');
      return;
    }

    const message = `<b>New Registration</b>\nName: ${nameVal}\nPhone: ${phoneVal}`;

    try {
      const response = await sendTelegramMessage(message);
      if (response.ok) {
        msgDiv.textContent = 'Registration successful! We will contact you soon.';
        msgDiv.classList.add('success');
        form.reset();
      } else {
        msgDiv.textContent = 'Error sending message. Please try again later.';
        msgDiv.classList.add('error');
      }
    } catch (error) {
      msgDiv.textContent = 'Network error. Please try again later.';
      msgDiv.classList.add('error');
    }
  });
});



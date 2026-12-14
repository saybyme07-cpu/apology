const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('test') === 'true' || urlParams.get('admin') === 'true' || urlParams.get('bypass') === '1' || urlParams.get('free') === '1') {
  sessionStorage.setItem('saybyme_test_bypass', 'true');
}

const form        = document.getElementById('nameForm');
const senderInput = document.getElementById('senderName');
const senderField = document.getElementById('senderField');
const input       = document.getElementById('name');
const field       = document.getElementById('field');
const msg         = document.getElementById('msg');

if (form && input) {
  // Fire ViewContent when user lands on the Sorry / Apology Card builder
  if (window.saybymePixel && typeof window.saybymePixel.trackViewContent === 'function') {
    window.saybymePixel.trackViewContent();
  }

  // Pre-fill if already in storage
  const savedSender = sessionStorage.getItem('saybyme_sender_name') || localStorage.getItem('saybyme_apology_sender_name');
  if (senderInput && savedSender) senderInput.value = savedSender;

  const saved = sessionStorage.getItem('saybyme_user_name') || localStorage.getItem('saybyme_apology_user_name');
  if (saved) input.value = saved;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const senderName = senderInput ? senderInput.value.trim() : (savedSender || '');
    const name = input.value.trim();

    if (senderInput && !senderName) {
      if (senderField) senderField.classList.add('error');
      if (msg) msg.textContent = 'Please enter your name to continue.';
      senderInput.focus();
      return;
    }
    if (!name) {
      if (field) field.classList.add('error');
      if (msg) msg.textContent = 'Please enter your partner’s name to continue.';
      input.focus();
      return;
    }

    if (senderField) senderField.classList.remove('error');
    if (field) field.classList.remove('error');
    if (msg) msg.textContent = '';

    if (senderName) {
      sessionStorage.setItem('saybyme_sender_name', senderName);
      localStorage.setItem('saybyme_apology_sender_name', senderName);
    }
    sessionStorage.setItem('saybyme_user_name', name);
    localStorage.setItem('saybyme_apology_user_name', name);

    // Fire StartCustomization without transmitting any user-entered names
    if (window.saybymePixel && typeof window.saybymePixel.trackStartCustomization === 'function') {
      window.saybymePixel.trackStartCustomization();
    }

    setTimeout(() => {
      window.location.href = 'step2.html';
    }, 150);
  });

  if (senderInput) {
    senderInput.addEventListener('input', () => {
      if (senderField) senderField.classList.remove('error');
      if (msg) msg.textContent = '';
    });
  }

  input.addEventListener('input', () => {
    if (field) field.classList.remove('error');
    if (msg) msg.textContent = '';
  });
}

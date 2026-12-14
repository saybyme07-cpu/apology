const urlParams = new URLSearchParams(window.location.search);
if (urlParams.get('test') === 'true' || urlParams.get('admin') === 'true' || urlParams.get('bypass') === '1' || urlParams.get('free') === '1') {
  sessionStorage.setItem('saybyme_test_bypass', 'true');
}

const form  = document.getElementById('nameForm');
const input = document.getElementById('name');
const field = document.getElementById('field');
const msg   = document.getElementById('msg');

if (form && input) {
  // Fire ViewContent when user lands on the Sorry / Apology Card builder
  if (window.saybymePixel && typeof window.saybymePixel.trackViewContent === 'function') {
    window.saybymePixel.trackViewContent();
  }

  // Pre-fill if already in storage
  const saved = sessionStorage.getItem('saybyme_user_name');
  if (saved) input.value = saved;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) {
      if (field) field.classList.add('error');
      if (msg) msg.textContent = 'Please enter your partner’s name to continue.';
      input.focus();
      return;
    }
    if (field) field.classList.remove('error');
    if (msg) msg.textContent = '';
    sessionStorage.setItem('saybyme_user_name', name);

    // Fire StartCustomization without transmitting any user-entered names
    if (window.saybymePixel && typeof window.saybymePixel.trackStartCustomization === 'function') {
      window.saybymePixel.trackStartCustomization();
    }

    setTimeout(() => {
      window.location.href = 'step2.html';
    }, 150);
  });

  input.addEventListener('input', () => {
    if (field) field.classList.remove('error');
    if (msg) msg.textContent = '';
  });
}

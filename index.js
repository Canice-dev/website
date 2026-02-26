//Form Handler Script
const form = document.getElementById('contact-form');
const btn = document.getElementById('submit-btn');
const status = document.getElementById('status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  btn.disabled = true;
  btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      status.innerHTML = '<div class="alert alert-success">✅ Message sent successfully!</div>';
      form.reset();
    } else {
      status.innerHTML = '<div class="alert alert-danger">❌ Something went wrong. Please try again.</div>';
    }
  } catch {
    status.innerHTML = '<div class="alert alert-danger">❌ Something went wrong. Please try again.</div>';
  } finally {
    btn.disabled = false;
    btn.innerHTML = 'Send Message';
  }
});

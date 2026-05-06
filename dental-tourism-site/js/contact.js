
const form = document.getElementById('consultationForm');
const alertBox = document.getElementById('formAlert');
if (form && alertBox) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const required = form.querySelectorAll('[required]');
    let valid = true;
    required.forEach(field => {
      if (!field.value.trim()) {
        valid = false;
      }
    });
    const terms = document.getElementById('terms');
    if (terms && !terms.checked) valid = false;

    if (valid) {
      alertBox.className = 'alert alert-success mt-3';
      alertBox.textContent = 'Your consultation request has been sent successfully.';
      form.reset();
    } else {
      alertBox.className = 'alert alert-danger mt-3';
      alertBox.textContent = 'Please complete all required fields and accept the terms.';
    }
    alertBox.classList.remove('d-none');
  });
}

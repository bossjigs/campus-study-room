const form = document.querySelector('#room-form');
const feedback = document.querySelector('#feedback');
const customer = document.querySelector('#customer');
const groupSize = document.querySelector('#group-size');

customer.addEventListener('input', () => {
  customer.setCustomValidity('');
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const details = new FormData(form);
  const name = details.get('customer').trim();
  const count = Number(details.get('groupSize'));

  feedback.textContent = '';
  feedback.className = '';
  groupSize.removeAttribute('aria-invalid');

  if (name === '') {
    customer.setCustomValidity('Enter your name.');
    customer.reportValidity();
    return;
  }

  if (count > 6) {
    feedback.className = 'error';
    feedback.textContent = 'Enter a group size from 2 to 6 students, then submit again.';
    groupSize.setAttribute('aria-invalid', 'true');
    groupSize.focus();
    return;
  }

  const date = new Date(details.get('visitDate') + 'T12:00:00');
  const formattedDate = new Intl.DateTimeFormat('en-PH', { dateStyle: 'long' }).format(date);

  form.reset();
  feedback.className = 'success';
  feedback.textContent = `Study room request preview for ${name}. Preferred slot: ${formattedDate} at ${details.get('visitTime')} for ${count} students.`;
});

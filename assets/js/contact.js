document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (!form) return;
  const status = document.querySelector('#form-status');
  const draft = document.querySelector('#email-draft');
  const phoneGroup = document.querySelector('#phone-group');
  const phone = document.querySelector('#phone');
  const updateContactMethod = () => {
    const viaPhone = form.querySelector('[name="method"]:checked')?.value === 'Phone';
    phoneGroup.hidden = !viaPhone;
    phone.required = viaPhone;
    if (!viaPhone) { phone.value = ''; clearError(phone); }
  };
  const setStatus = (message, state) => {
    status.textContent = message;
    status.dataset.state = state;
  };
  const clearError = field => {
    field.removeAttribute('aria-invalid');
    const error = document.querySelector('#' + field.id + '-error');
    if (error) error.textContent = '';
  };
  const validate = field => {
    field.setCustomValidity('');
    const value = field.value.trim();
    if (field.required && !value) field.setCustomValidity('Please complete this field.');
    else if (field.type === 'tel' && field.required && !/^\+?[0-9 ()-]{7,20}$/.test(value)) field.setCustomValidity('Please enter a valid phone number.');
    else if (field.type === 'email' && field.validity.typeMismatch) field.setCustomValidity('Please enter a valid email address.');
    const error = document.querySelector('#' + field.id + '-error');
    if (!field.validity.valid) {
      field.setAttribute('aria-invalid','true');
      if (error) error.textContent = field.validationMessage;
      return false;
    }
    clearError(field);
    return true;
  };
  const fields = ['name','email','message','department','phone'].map(id => document.getElementById(id));
  for (const field of fields) {
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') === 'true') validate(field);
      draft.hidden = true;
      if (status.dataset.state === 'success') setStatus('', '');
    });
  }
  form.querySelectorAll('[name="method"]').forEach(radio=>radio.addEventListener('change', updateContactMethod));
  form.addEventListener('change', () => {
    draft.hidden = true;
    if (status.dataset.state === 'success') setStatus('', '');
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const results = fields.map(field => ({field, valid:validate(field)}));
    const first = results.find(item => !item.valid);
    if (first || !form.checkValidity()) {
      setStatus('Please review the highlighted fields and try again.', 'error');
      draft.hidden = true;
      first?.field.focus();
      return;
    }
    const data = new FormData(form);
    const interests = data.getAll('interests').join(', ') || 'None selected';
    const text = 'Name: '+data.get('name').trim()+'\nEmail: '+data.get('email').trim()+'\nDepartment/course: '+data.get('department')+'\nInterests: '+interests+'\nPreferred contact: '+data.get('method')+(phone.value ? '\nPhone: '+phone.value.trim() : '')+'\n\n'+data.get('message').trim();
    draft.href = 'mailto:'+portfolioConfig.email+'?subject='+encodeURIComponent('Portfolio inquiry from '+data.get('name').trim())+'&body='+encodeURIComponent(text);
    draft.hidden = false;
    setStatus('Your message is ready. Nothing has been sent; use “Open email draft” to send it through your own email application.', 'success');
  });
  form.addEventListener('reset', () => {
    // The native reset updates field values after this event.
    setTimeout(() => {
      fields.forEach(field => {field.setCustomValidity(''); clearError(field);});
      updateContactMethod(); draft.hidden = true; setStatus('', '');
    }, 0);
  });
  document.querySelector('#alert-button').addEventListener('click', () => {
    window.alert('Thanks for visiting Nazmul Islam’s portfolio! This is a frontend-only contact form.');
  });
  updateContactMethod();
});

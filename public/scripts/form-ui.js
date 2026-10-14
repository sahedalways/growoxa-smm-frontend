/* Shared form primitives for PulseGrow's static pages. */
function initPulseGrowFormUI() {
  const getErrorElement = (field) => {
    const id = field.dataset.errorId || `${field.id}-error`;
    return document.getElementById(id);
  };

  const getMessage = (field) => {
    const label = field.dataset.fieldLabel || 'This field';
    if (field.validity.valueMissing) {
      if (field.type === 'checkbox' && field.name === 'accepted_terms') {
        return 'Please accept the Terms of Service and Privacy Policy.';
      }
      return `${label} is required.`;
    }
    if (field.validity.typeMismatch && field.type === 'email') return 'Enter a valid email address.';
    if (field.validity.tooShort) {
      return field.name === 'message'
        ? 'Please enter at least 10 characters.'
        : `Use at least ${field.minLength} characters.`;
    }
    const matchingId = field.dataset.equals;
    if (matchingId) {
      const matchingField = document.getElementById(matchingId);
      if (field.value && matchingField && field.value !== matchingField.value) return 'Passwords do not match.';
    }
    if (!field.validity.valid) return field.validationMessage || `${label} needs attention.`;
    return '';
  };

  const setFieldError = (field, message) => {
    const error = getErrorElement(field);
    field.setAttribute('aria-invalid', String(Boolean(message)));
    field.classList.toggle('is-invalid', Boolean(message));
    if (!error) return;
    if (message && error.hidden) {
      error.textContent = message;
      error.hidden = false;
      error.classList.remove('is-visible');
      window.requestAnimationFrame(() => error.classList.add('is-visible'));
    } else {
      error.textContent = message;
      error.hidden = !message;
      error.classList.toggle('is-visible', Boolean(message));
    }
  };

  const updateField = (field) => {
    setFieldError(field, getMessage(field));
  };

  const getFields = (form) => [...form.querySelectorAll('[data-validate]')];

  const attach = (form) => {
    const fields = getFields(form);
    fields.forEach((field) => {
      field.setAttribute('aria-invalid', field.getAttribute('aria-invalid') || 'false');
      const error = getErrorElement(field);
      if (error) {
        error.setAttribute('role', 'status');
        error.setAttribute('aria-live', 'polite');
        error.setAttribute('aria-atomic', 'true');
      }
      field.addEventListener('blur', () => {
        field.dataset.touched = 'true';
        updateField(field);
      });
      field.addEventListener('input', () => {
        if (field.dataset.touched === 'true' || field.getAttribute('aria-invalid') === 'true') updateField(field);
        fields.filter((other) => other.dataset.equals === field.id).forEach((other) => {
          if (other.dataset.touched === 'true' || other.value) updateField(other);
        });
      });
      field.addEventListener('change', () => {
        if (field.dataset.touched === 'true' || field.getAttribute('aria-invalid') === 'true') updateField(field);
      });
    });
  };

  const validateForm = (form) => {
    let firstInvalid = null;
    getFields(form).forEach((field) => {
      field.dataset.touched = 'true';
      updateField(field);
      if (!field.validity.valid || getMessage(field)) firstInvalid ||= field;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return false;
    }
    return true;
  };

  const clearFormErrors = (form) => {
    getFields(form).forEach((field) => {
      delete field.dataset.touched;
      setFieldError(field, '');
    });
  };

  const setStatus = (element, message, tone = 'neutral') => {
    if (!element) return;
    element.dataset.tone = tone;
    element.textContent = message;
    element.hidden = !message;
    element.classList.remove('is-visible');
    if (message) window.requestAnimationFrame(() => element.classList.add('is-visible'));
  };

  const setBusy = (button, busy) => {
    if (!button) return;
    const label = button.querySelector('[data-submit-label]');
    const progress = button.querySelector('[data-submit-progress]');
    button.disabled = busy;
    button.setAttribute('aria-busy', String(busy));
    if (label) label.hidden = busy;
    if (progress) progress.hidden = !busy;
  };

  document.querySelectorAll('[data-password-toggle]').forEach((button) => {
    button.addEventListener('click', () => {
      const input = document.getElementById(button.getAttribute('aria-controls'));
      if (!input) return;
      const showing = input.type === 'password';
      input.type = showing ? 'text' : 'password';
      button.setAttribute('aria-pressed', String(showing));
      button.setAttribute('aria-label', showing ? 'Hide password' : 'Show password');
      button.querySelector('[data-password-show-icon]')?.toggleAttribute('hidden', showing);
      button.querySelector('[data-password-hide-icon]')?.toggleAttribute('hidden', !showing);
    });
  });

  window.PulseGrowFormUI = Object.freeze({ attach, validateForm, clearFormErrors, setFieldError, setStatus, setBusy });
}

/* Route-aware bootstrap: next/link reuses the document, so this script
   registers its initializer with the shared interaction runtime instead of
   running exactly once at evaluation time. A classic full document load still
   runs it directly. */
(function registerWithRuntime() {
  const source = document.currentScript ? document.currentScript.src : null;
  if (source && window.__siteRuntime) window.__siteRuntime.register(source, initPulseGrowFormUI);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPulseGrowFormUI, { once: true });
  else initPulseGrowFormUI();
}());

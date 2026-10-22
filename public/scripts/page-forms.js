/* Demo handlers are intentionally honest until Growoxa has a backend. */
function initGrowoxaPageForms() {
  const UI = window.GrowoxaFormUI;
  if (!UI) return;

  const wait = (milliseconds = 500) => new Promise((resolve) => window.setTimeout(resolve, milliseconds));

  /* The contact form posts to the panel, which files the message as a
     support ticket — so it lands in the admin queue like any other enquiry.
     The values are sent and not stored or logged here. */
  async function submitContactForm(formData) {
    const payload = {
      name: String(formData.get('name') || '').trim(),
      email: String(formData.get('email') || '').trim(),
      subject: String(formData.get('subject') || '').trim(),
      message: String(formData.get('message') || '').trim(),
      order_id: String(formData.get('order_id') || '').trim() || null,
    };

    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });

    const json = await res.json().catch(() => null);

    if (!res.ok) {
      const message = json?.message || 'Your message could not be sent.';
      const error = new Error(message);
      error.fields = json?.errors || null;
      throw error;
    }

    return { status: 'sent', data: json?.data };
  }

  async function loginUser(credentials) {
    // TODO: connect to the authentication service; send credentials only over HTTPS.
    // Tokens must be set by the backend in secure, httpOnly cookies.
    void credentials;
    await wait(550);
    return { status: 'demo' };
  }

  async function registerUser(registration) {
    // TODO: connect to the authentication service; do not persist passwords in the browser.
    void registration;
    await wait(550);
    return { status: 'demo' };
  }

  async function requestPasswordReset(email) {
    // TODO: connect to the password-reset endpoint. Never store or log the address.
    void email;
    await wait(450);
    return { status: 'demo' };
  }

  function initContactForm() {
    const form = document.querySelector('#contact-form');
    if (!form) return;
    UI.attach(form);

    const status = document.querySelector('#contact-status');
    const button = form.querySelector('[data-submit-button]');
    const message = document.querySelector('#contact-message');
    const counter = document.querySelector('#contact-message-count');
    const success = document.querySelector('#contact-success');
    const successTitle = document.querySelector('#contact-success-title');
    const successCopy = document.querySelector('#contact-success-copy');
    const failure = document.querySelector('#contact-failure');
    const honeypot = document.querySelector('#contact-company-site');

    const updateCounter = () => {
      if (counter && message) counter.textContent = `${message.value.length} / 1000`;
    };
    const revealSuccess = (isDemo) => {
      if (successTitle) {
        successTitle.textContent = isDemo ? 'Your message is ready.' : 'Thanks for reaching out.';
      }
      if (successCopy && isDemo) {
        // A real send keeps the copy the page was rendered with, which names
        // the address and the reply time the business configured.
        successCopy.textContent =
          'This demo did not send your message. For a real response, email our support team.';
      }
      form.hidden = true;
      if (success) {
        success.hidden = false;
        success.focus();
      }
    };
    message?.addEventListener('input', updateCounter);
    updateCounter();

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      UI.setStatus(status, '', 'neutral');
      if (!UI.validateForm(form)) return;

      // Quietly discard automated submissions that fill the visually hidden field.
      if (honeypot?.value.trim()) {
        form.reset();
        UI.clearFormErrors(form);
        updateCounter();
        revealSuccess(true);
        return;
      }

      UI.setBusy(button, true);
      UI.setStatus(status, 'Preparing your message…', 'pending');
      try {
        const result = await submitContactForm(new FormData(form));
        UI.setBusy(button, false);
        if (result.status === 'demo') {
          form.reset();
          UI.clearFormErrors(form);
          updateCounter();
          UI.setStatus(status, '', 'neutral');
          revealSuccess(true);
          return;
        }
        if (result.status === 'sent') {
          form.reset();
          UI.clearFormErrors(form);
          updateCounter();
          UI.setStatus(status, '', 'neutral');
          revealSuccess(false);
          return;
        }
        throw new Error('Unexpected contact form response');
      } catch {
        UI.setBusy(button, false);
        UI.setStatus(status, '', 'error');
        form.hidden = true;
        if (failure) {
          failure.hidden = false;
          failure.focus();
        }
      }
    });

    document.querySelectorAll('[data-contact-retry]').forEach((retry) => {
      retry.addEventListener('click', () => {
        if (success) success.hidden = true;
        if (failure) failure.hidden = true;
        form.hidden = false;
        UI.setStatus(status, '', 'neutral');
        form.querySelector('[data-validate]')?.focus();
      });
    });
  }

  function initLoginForm() {
    const form = document.querySelector('#login-form');
    if (!form) return;
    UI.attach(form);
    const button = form.querySelector('[data-submit-button]');
    const status = document.querySelector('#login-status');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      UI.setStatus(status, '', 'neutral');
      if (!UI.validateForm(form)) return;
      UI.setBusy(button, true);
      UI.setStatus(status, 'Preparing the demo…', 'pending');
      try {
        const result = await loginUser(new FormData(form));
        if (result.status === 'invalid') {
          UI.setStatus(status, 'Email or password is incorrect.', 'error');
        } else if (result.status === 'demo') {
          UI.setStatus(status, 'Demo only — no credentials were checked or saved.', 'neutral');
        } else if (result.status === 'authenticated') {
          window.location.assign(result.redirect || '/');
        }
      } catch {
        UI.setStatus(status, 'We couldn’t log you in just now. Please try again.', 'error');
      } finally {
        UI.setBusy(button, false);
      }
    });
  }

  function initRegisterForm() {
    const form = document.querySelector('#register-form');
    if (!form) return;
    UI.attach(form);
    const button = form.querySelector('[data-submit-button]');
    const status = document.querySelector('#register-status');
    const password = document.querySelector('#register-password');
    const strength = document.querySelector('#register-strength');
    const strengthText = document.querySelector('#register-strength-text');
    const confirm = document.querySelector('#register-confirm-password');

    const updateStrength = () => {
      if (!password || !strength || !strengthText) return;
      const value = password.value;
      const characterGroups = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((pattern) => pattern.test(value)).length;
      let score = 0;
      if (value.length >= 8) score = 1;
      if (value.length >= 12) score = 2;
      if (value.length >= 8 && characterGroups >= 2) score = 3;
      if (value.length >= 12 && characterGroups >= 3) score = 4;
      strength.dataset.strength = String(score);
      strength.setAttribute('aria-valuenow', String(score));
      const labels = ['not entered', 'weak', 'fair', 'good', 'strong'];
      const label = value.length > 0 && value.length < 8 ? 'too short' : labels[score];
      strengthText.textContent = `Password strength: ${label}`;
    };
    password?.addEventListener('input', updateStrength);
    updateStrength();

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      UI.setStatus(status, '', 'neutral');
      if (!UI.validateForm(form)) return;
      UI.setBusy(button, true);
      UI.setStatus(status, 'Preparing the demo…', 'pending');
      try {
        const result = await registerUser(new FormData(form));
        if (result.status === 'demo') {
          UI.setStatus(status, 'Demo only — no account was created and your details were not saved.', 'neutral');
        } else if (result.status === 'created') {
          window.location.assign(result.redirect || '/login/');
        } else if (result.status === 'email-in-use') {
          UI.setStatus(status, 'An account may already use that email. Try logging in or resetting your password.', 'error');
        }
      } catch {
        UI.setStatus(status, 'We could not create your account just now. Please try again.', 'error');
      } finally {
        UI.setBusy(button, false);
      }
    });

    confirm?.addEventListener('input', () => {
      if (confirm.dataset.touched === 'true' || confirm.value) {
        UI.setFieldError(confirm, confirm.value && confirm.value !== password?.value ? 'Passwords do not match.' : '');
      }
    });
  }

  function initResetForm() {
    const form = document.querySelector('#reset-form');
    if (!form) return;
    UI.attach(form);
    const button = form.querySelector('[data-submit-button]');
    const status = document.querySelector('#reset-status');

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      UI.setStatus(status, '', 'neutral');
      if (!UI.validateForm(form)) return;
      UI.setBusy(button, true);
      UI.setStatus(status, 'Preparing the demo…', 'pending');
      try {
        const result = await requestPasswordReset(new FormData(form).get('email'));
        UI.setBusy(button, false);
        if (result.status === 'demo') {
          UI.setStatus(status, 'Demo only — no reset email was sent. This response does not reveal whether an account exists.', 'neutral');
        } else if (result.status === 'requested') {
          UI.setStatus(status, 'If an account exists for that email, follow-up instructions will be provided.', 'success');
        }
      } catch {
        UI.setBusy(button, false);
        UI.setStatus(status, 'We could not process the request just now. Please try again.', 'error');
      }
    });
  }

  initContactForm();
  initLoginForm();
  initRegisterForm();
  initResetForm();
}

/* Route-aware bootstrap: next/link reuses the document, so this script
   registers its initializer with the shared interaction runtime instead of
   running exactly once at evaluation time. A classic full document load still
   runs it directly. */
(function registerWithRuntime() {
  const source = document.currentScript ? document.currentScript.src : null;
  if (source && window.__siteRuntime) window.__siteRuntime.register(source, initGrowoxaPageForms);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initGrowoxaPageForms, { once: true });
  else initGrowoxaPageForms();
}());

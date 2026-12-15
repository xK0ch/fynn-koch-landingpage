// Profile photo lightbox: click the avatar to view it enlarged.
const avatarButton = document.querySelector<HTMLButtonElement>('.avatar-button');
const lightbox = document.querySelector<HTMLDialogElement>('#lightbox');
const lightboxImage = document.querySelector<HTMLImageElement>('.lightbox-image');

if (avatarButton && lightbox && lightboxImage) {
  avatarButton.addEventListener('click', () => {
    lightboxImage.src ||= lightboxImage.dataset.src ?? '';
    lightbox.showModal();
  });
  lightbox.addEventListener('click', () => lightbox.close());
}

// Contact form: posts to the mail-service via the same-origin /api/contact path
// (nginx proxies only /api/contact to the mail-service container; see nginx.conf).
const contactForm = document.querySelector<HTMLFormElement>('#contact-form');
const contactStatus = document.querySelector<HTMLElement>('#contact-status');
const contactSubmit = document.querySelector<HTMLButtonElement>('.contact-submit');

if (contactForm && contactStatus && contactSubmit) {
  const statusText = contactForm.dataset;

  const setStatus = (message = '', variant: '' | 'is-success' | 'is-error' = '') => {
    contactStatus.className = variant ? `contact-status ${variant}` : 'contact-status';
    contactStatus.textContent = message;
  };

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const data = new FormData(contactForm);
    const payload = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      message: String(data.get('message') ?? '').trim(),
    };

    contactSubmit.disabled = true;
    setStatus(statusText.sending);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setStatus(statusText.sent, 'is-success');
        contactForm.reset();
      } else {
        setStatus(statusText.failed, 'is-error');
      }
    } catch {
      setStatus(statusText.unreachable, 'is-error');
    } finally {
      contactSubmit.disabled = false;
    }
  });
}

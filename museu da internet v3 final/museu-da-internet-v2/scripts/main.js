'use strict';

// Validação e retorno visual do formulário (camada front-end do projeto).
const contactForm = document.querySelector('#contact-form');

if (contactForm) {
  const formStatus = document.querySelector('#form-status');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      formStatus.textContent = 'Confira os campos destacados antes de continuar.';
      formStatus.classList.add('is-error');
      return;
    }

    const visitorName = contactForm.elements.nome.value.trim();
    formStatus.textContent = `Obrigado, ${visitorName}! Os dados foram validados com sucesso nesta demonstração front-end.`;
    formStatus.classList.remove('is-error');
    formStatus.classList.add('is-success');
    contactForm.reset();
  });
}

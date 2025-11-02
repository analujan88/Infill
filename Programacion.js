/* IIFE, crea una función que se ejecuta automáticamente y evita que las variables del script
se mezclen con otras partes del sitio (protege el "scope global").*/
(() => {

  // Espera a que el DOM esté totalmente cargado antes de ejecutar el código//
  document.addEventListener("DOMContentLoaded", () => {

    /*Botón para subir arriba*/
    const scrollButton = document.getElementById("arriba"); // Referencia al botón "↑ Subir"

    // Función que muestra u oculta el botón según la posición del scroll
    function toggleScrollButton() {
      // Si el usuario ha hecho scroll más de 300px, el botón se muestra
      // Si no, se oculta
      scrollButton.style.display = window.scrollY > 300 ? "block" : "none";
    }

    /* Maneja el evento de scroll de forma eficiente usando requestAnimationFrame
    (esto evita que el scroll dispare demasiados cálculos y se sienta lento)*/
    function scrollHandler() {
      requestAnimationFrame(toggleScrollButton);
    }

    // Escucha el evento scroll y llama a la función anterior
    window.addEventListener("scroll", scrollHandler);

    // Cuando el usuario hace clic en el botón, sube al inicio con un scroll suave
    scrollButton.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });


    /* Formulario presupuesto*/
    const budgetForm = document.getElementById('formulario-idea'); // Referencia al formulario
    const messageDisplay = document.getElementById('mensaje-envio'); // Mensaje de confirmación
    const ideaInput = document.getElementById('idea'); // Campo de texto
    const fileInput = document.getElementById('file-upload'); // Campo de archivo

    // Solo ejecuta si el formulario existe en la página
    if (budgetForm) {
      budgetForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Previene el envío tradicional del formulario

        // Verifica si hay texto o un archivo cargado
        const isTextFilled = ideaInput.value.trim() !== ''; 
        const hasFileUploaded = fileInput.files.length > 0; 

        // Si hay texto o archivo, muestra mensaje y resetea el formulario
        if (isTextFilled || hasFileUploaded) {
          messageDisplay.style.display = 'block';
          alert('Formulario enviado correctamente');
          budgetForm.reset();
        } else {
          // Si no hay nada → alerta al usuario
          alert('Por favor, escribe tu idea o sube un archivo antes de enviar, gracias.');
        }
      });
    }


    /* Formulario de contacto*/
    const contactForm = document.getElementById('contact-form'); // Referencia al form
    if (contactForm) {
      contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Evita el envío normal del form

        const errorMessages = []; // Array para acumular errores
        const nameValue = this.name.value.trim(); // Valor del campo nombre
        const emailValue = this.email.value.trim(); // Valor del email
        const messageValue = this.message.value.trim(); // Valor del mensaje
        const errorDiv = document.getElementById('error-messages'); // Div donde se muestran errores

        // Limpia los mensajes previos
        errorDiv.innerHTML = '';

        // Validaciones básicas
        if (nameValue === '') errorMessages.push('El nombre es obligatorio.');
        if (emailValue === '') {
          errorMessages.push('El email es obligatorio.');
        } else if (!validateEmail(emailValue)) {
          errorMessages.push('El email no es válido.');
        }
        if (messageValue === '') errorMessages.push('El mensaje es obligatorio.');

        // Si hay errores, los muestra
        if (errorMessages.length > 0) {
          errorDiv.innerHTML = errorMessages.join('<br>');
        } else {
          // Si todo está bien, limpia, muestra alerta y resetea el form
          errorDiv.innerHTML = '';
          alert('Formulario enviado correctamente');
          this.reset();
        }
      });
    }

    // Función que valida formato de correo electrónico
    function validateEmail(email) {
      const re = /\S+@\S+\.\S+/; // expresión regular simple para emails
      return re.test(email);
    }


    /* animación (para activar .visible cuando el elemento entra en pantalla)*/
    const elementsToObserve = document.querySelectorAll('.animar'); // Todos los elementos con clase .animar

    // Si hay elementos a observar, crea el observador
    if (elementsToObserve.length) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          // Si el elemento es visible en el viewport
          if (entry.isIntersecting) {
            entry.target.classList.add('visible'); 
            // La animación ocurre gracias al CSS (.animar.visible)
          }
        });
      }, { threshold: 0.1 }); // Se activa cuando el 10% del elemento es visible

      // Observa cada elemento
      elementsToObserve.forEach(el => observer.observe(el));
    }

  });
})();

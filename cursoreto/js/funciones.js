// Menú móvil con jQuery
$(document).ready(function() {
  const $menuToggle = $('.menu-toggle'); // Selecciona el botón de menú
  const $headerNav = $('.header-nav'); // Selecciona el contenedor de navegación del encabezado
  const $scrollToTop = $('#scroll-to-top'); // Selecciona el botón scroll to top

  // Toggle del menú
  $menuToggle.on('click', function(e) { // Agrega un evento de clic al botón de menú
    e.preventDefault();
    e.stopPropagation(); // Evita que el clic se propague
    $headerNav.toggleClass('active'); // Alterna la clase 'active' en el contenedor de navegación para mostrar u ocultar el menú
    $menuToggle.find('i').toggleClass('fa-bars fa-x'); // Alterna entre icono de hamburguesa y X
  });

  // Cerrar menú al hacer click en un enlace
  $headerNav.find('a').on('click', function(e) { // Selecciona todos los enlaces dentro del contenedor de navegación y agrega evento de clic
    e.stopPropagation(); // Evita que el clic se propague
    $headerNav.removeClass('active'); // Elimina la clase 'active' para cerrar el menú al hacer clic en un enlace
    $menuToggle.find('i').removeClass('fa-x').addClass('fa-bars'); // Vuelve a mostrar la hamburguesa
  });

  // Cerrar menú al hacer click fuera
  $(document).on('click', function(event) { // Agrega un evento de clic al documento para detectar clics fuera del menú
    const $target = $(event.target); // Obtiene el elemento clickeado
    
    // Verifica si el clic no ocurrió dentro del menú ni del botón de menú
    if (!$target.closest($headerNav).length && !$target.closest($menuToggle).length) {
      if ($headerNav.hasClass('active')) { // Verifica si el menú está abierto
        $headerNav.removeClass('active'); // Elimina la clase 'active' para cerrar el menú al hacer clic fuera
        $menuToggle.find('i').removeClass('fa-x').addClass('fa-bars'); // Vuelve a mostrar la hamburguesa
      }
    }
  });

  // Mostrar/Ocultar botón Scroll to Top
  $(window).on('scroll', function() {
    if ($(this).scrollTop() > 300) { // Si scrollea más de 300px
      $scrollToTop.addClass('show'); // Muestra el botón
    } else {
      $scrollToTop.removeClass('show'); // Oculta el botón
    }
  });

  // Scroll to Top al hacer clic
  $scrollToTop.on('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    $('html, body').animate({
      scrollTop: 0
    }, 500); // Anima el scroll en 500ms
  });

  // Modal formulario + envío al backend (PHP)
  const $modalForm = $('#modal-form');
  const $btnOpenForm = $('#btnOpenForm');
  const $btnCloseModal = $('#btnCloseModal');
  const $contactForm = $('#contactForm');
  const $formMessage = $('#formMessage');

  $btnOpenForm.on('click', function(e) {
    e.preventDefault();
    $modalForm.addClass('show');
    $formMessage.text('');
  });

  $btnCloseModal.on('click', function(e) {
    e.preventDefault();
    $modalForm.removeClass('show');
  });

  $modalForm.on('click', function(e) {
    if ($(e.target).is($modalForm)) {
      $modalForm.removeClass('show');
    }
  });

  $contactForm.on('submit', function(e) {
    e.preventDefault();

    const nombre = $('#nombre').val().trim();
    const email = $('#email').val().trim();
    const mensaje = $('#mensaje').val().trim();

    if (!nombre || !email || !mensaje) {
      $formMessage.text('Por favor completa todos los campos.');
      return;
    }

    $formMessage.text('Enviando...');

    $.ajax({
      url: '/.netlify/functions/contact',
      type: 'POST',
      dataType: 'json',
      data: {
        nombre: nombre,
        email: email,
        mensaje: mensaje
      },
      success: function(response) {
        if (response.success) {
          $formMessage.text('¡Gracias! Tu mensaje se guardó correctamente.');
          $contactForm[0].reset();
          setTimeout(function() {
            $modalForm.removeClass('show');
          }, 1500);
        } else {
          $formMessage.text('Error: ' + (response.message || 'No se pudo guardar.'));
        }
      },
      error: function() {
        $formMessage.text('Error de red, intenta de nuevo.');
      }
    });
  });
});

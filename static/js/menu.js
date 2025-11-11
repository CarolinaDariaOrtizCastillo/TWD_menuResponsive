// --- Mostrar / ocultar menú en móviles ---

// Obtiene el botón del menú (icono hamburguesa)
const menuToggle = document.getElementById("menu-toggle");
// Obtiene el contenedor del menú de navegación
const navMenu = document.getElementById("nav-menu");

// Cuando se hace clic en el botón del menú...
menuToggle.addEventListener("click", () => {
    // ...se alterna la clase "show" (muestra u oculta el menú)
    navMenu.classList.toggle("show");
});


// --- Cambiar color del navbar al hacer scroll ---

// Obtiene el elemento del encabezado (navbar)
const navbar = document.getElementById("navbar");

// Escucha el evento de desplazamiento (scroll) en la ventana
window.addEventListener("scroll", () => {
    // Si el usuario baja más de 50 píxeles...
    if (window.scrollY > 50) {
        // ...añade un poco de transparencia y desenfoque al fondo del navbar
        navbar.classList.add("bg-opacity-80", "backdrop-blur-md");
    } else {
        // Si vuelve al inicio, quita esos efectos
        navbar.classList.remove("bg-opacity-80", "backdrop-blur-md");
    }
});

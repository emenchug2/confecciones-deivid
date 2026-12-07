document.addEventListener("DOMContentLoaded", () => {
    // Cargar Header
    const headerContainer = document.getElementById("header-placeholder");
    if (headerContainer) {
        fetch("/static/components/header.html")
            .then(res => res.text())
            .then(html => {
                headerContainer.innerHTML = html;
                marcarPaginaActiva();
            })
            .catch(err => console.error("Error cargando header:", err));
    }

    // Cargar Footer
    const footerContainer = document.getElementById("footer-placeholder");
    if (footerContainer) {
        fetch("/static/components/footer.html")
            .then(res => res.text())
            .then(html => {
                footerContainer.innerHTML = html;
            })
            .catch(err => console.error("Error cargando footer:", err));
    }
});

// Detecta en qué página estás y le pone la clase 'barra_activa'
function marcarPaginaActiva() {
    const rutaActual = window.location.pathname;
    const enlaces = document.querySelectorAll(".menu_lista a");

    enlaces.forEach(enlace => {
        const rutaEnlace = enlace.getAttribute("data-ruta");

        if ((rutaActual === "/" || rutaActual.endsWith("index.html")) && rutaEnlace === "index.html") {
            enlace.parentElement.classList.add("barra_activa");
        } else if (rutaActual.endsWith(rutaEnlace)) {
            enlace.parentElement.classList.add("barra_activa");
        } else if (rutaActual.includes("/categorias/") && rutaEnlace === "productos.html") {
            enlace.parentElement.classList.add("barra_activa");
        }
    });
}
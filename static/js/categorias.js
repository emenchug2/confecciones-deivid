 document.addEventListener("DOMContentLoaded", () => {
            const params = new URLSearchParams(window.location.search);
            const tipoCategoria = params.get("tipo") || "grande";

            const nombresCategoria = {
                infantil: "Pantalones Infantil",
                juvenil: "Pantalones Juvenil",
                grande: "Pantalones Grande (Adulto)",
                short: "Shorts"
            };

            document.getElementById("titulo-categoria").innerText = nombresCategoria[tipoCategoria] || "Catálogo";

            const productosDeCategoria = CATALOGO_DEIVID.filter(p => p.categoria === tipoCategoria);
            let marcaSeleccionada = "Todas";
            let estiloSeleccionado = "Todos";

            const contMarcas = document.getElementById("contenedor-marcas");
            const contEstilos = document.getElementById("contenedor-estilos");
            const gridProductos = document.getElementById("grid-productos");

            function renderizarFiltros() {
                const marcas = ["Todas", ...new Set(productosDeCategoria.map(p => p.marca))];
                contMarcas.innerHTML = marcas.map(m => `
                    <button class="${m === marcaSeleccionada ? 'marca_activa' : ''}" onclick="cambiarMarca('${m.replace(/'/g, "\\'")}')">
                        ${m}
                    </button>
                `).join("");

                const filtradosPorMarca = marcaSeleccionada === "Todas"
                    ? productosDeCategoria
                    : productosDeCategoria.filter(p => p.marca === marcaSeleccionada);

                const estilos = ["Todos", ...new Set(filtradosPorMarca.map(p => p.estilo))];
                contEstilos.innerHTML = estilos.map(e => `
                    <button class="${e === estiloSeleccionado ? 'marca_activa' : ''}" onclick="cambiarEstilo('${e.replace(/'/g, "\\'")}')">
                        ${e}
                    </button>
                `).join("");
            }

            function renderizarProductos() {
                const filtrados = productosDeCategoria.filter(p => {
                    const cumpleMarca = marcaSeleccionada === "Todas" || p.marca === marcaSeleccionada;
                    const cumpleEstilo = estiloSeleccionado === "Todos" || p.estilo === estiloSeleccionado;
                    return cumpleMarca && cumpleEstilo;
                });

                gridProductos.innerHTML = filtrados.map(p => `
                    <a href="/detalle.html?id=${p.id}" class="enlace_tarjeta_producto">
                        <article class="tarjeta_producto">
                            <div class="imagen_producto">
                                <img src="${p.colores[0].frontal}" alt="${p.titulo}" loading="lazy">
                            </div>
                            <div class="informacion_producto">
                                <span class="marca_producto">${p.marca} • ${p.estilo}</span>
                                <h2>${p.titulo}</h2>
                                <p>Precio: <br><strong>Q${p.precioMayoreo}</strong></p>                                <span class="btn_ver_producto">
                                    Mas información...
                                </span>
                            </div>
                        </article>
                    </a>
                `).join("");
            }

            window.cambiarMarca = (marca) => {
                marcaSeleccionada = marca;
                estiloSeleccionado = "Todos";
                renderizarFiltros();
                renderizarProductos();
            };

            window.cambiarEstilo = (estilo) => {
                estiloSeleccionado = estilo;
                renderizarFiltros();
                renderizarProductos();
            };

            renderizarFiltros();
            renderizarProductos();
        });


        

const DetallePrecio = "Precio a partir de 50 piezas"
const CATALOGO_DEIVID = [
    // ==========================================
    // 1. CATEGORÍA: INFANTIL
    // ==========================================

    {
        id: "infantil-pepe-rasgado",
        categoria: "infantil",
        categoriaNombre: "Infantil",
        marca: "Pepe",
        estilo: "Rasgado",
        titulo: "Pantalón Pepe Rasgado",
        precioMayoreo: "40.00",
        detalleMayoreo: DetallePrecio,
        tallas: ["17-20", 
            // "23-24", "25-26"
        ],
        especificaciones: [
            "Mezclilla Denim 100% Algodón resistente.",
            "Acabado rasgado moderno con refuerzo interno.",
            "Costuras dobles y remaches antioxidantes."
        ],
        colores: [
            { nombre: "Gris", hex: "#50535B", frontal: "/static/img/Pantalones_Infantil/gris.webp", trasera: "/static/img/Pantalones_Infantil/gris_t.webp" },
            { nombre: "Negro", hex: "#0a0a0a", frontal: "/static/img/Pantalones_Infantil/negro.webp", trasera: "/static/img/Pantalones_Infantil/negro_t.webp" },
            { nombre: "Stone", hex: "#1C3D61", frontal: "/static/img/Pantalones_Infantil/stone.webp", trasera: "/static/img/Pantalones_Infantil/stone_t.webp" },

        ]
    },

    // {
    //     id: "infantil-pepe-nevado",
    //     categoria: "infantil",
    //     categoriaNombre: "Infantil",
    //     marca: "Pepe",
    //     estilo: "Nevado",
    //     titulo: "Pantalón Pepe Nevado",
    //     precioMayoreo: "40.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["17-20", 
    //         // "23-24", "25-26"
    //     ],        especificaciones: [
    //         "Lavado nevado artesanal de alta durabilidad.",
    //         "Tela suave y cómoda para niños.",
    //         "Cierre metálico reforzado."
    //     ],
    //     colores: [
    //         { nombre: "Azul Nevado", hex: "#a3b7cc", frontal: "/static/img/", trasera: "/static/img/" },
    //         { nombre: "Gris Nevado", hex: "#64748b", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },

    // ==========================================
    // 2. CATEGORÍA: JUVENIL
    // ==========================================

    // ==========================================
    // Marca: PEPE
    // ==========================================

    {
        id: "juvenil-pepe-rasgado",
        categoria: "juvenil",
        categoriaNombre: "Juvenil",
        marca: "Pepe",
        estilo: "Rasgado",
        titulo: "Pantalón Pepe Rasgado Juvenil",
        precioMayoreo: "50.00",
        detalleMayoreo: DetallePrecio,
        tallas: ["26", "27", "28", "29"],
        especificaciones: [
            "Diseño juvenil con rasgados frontales de tendencia.",
            "Mezclilla resistente al lavado frecuente.",
            "Costuras reforzadas en bolsillos y tiro."
        ],
        colores: [
            { nombre: "Stone", hex: "#1C3D61", frontal: "/static/img/Pantalones_juvenil/stone.webp", trasera: "/static/img/Pantalones_juvenil/stone_t.webp" }
        ]
    },
    {
        id: "juvenil-pepe-liso",
        categoria: "juvenil",
        categoriaNombre: "Juvenil",
        marca: "Pepe",
        estilo: "Liso",
        titulo: "Pantalón Pepe Liso Juvenil",
        precioMayoreo: "50.00",
        detalleMayoreo: DetallePrecio,
        tallas: ["20", "22", "24", "26"], //PENDIENTE DE VERIFICAR
        especificaciones: [
            "Acabado liso clásico sin desgastes.",
            "Ideal para uso diario, casual o uniforme.",
            "Lona de calidad."
        ],
        colores: [
            // { nombre: "Stone", hex: "#1C3D61", frontal: "/static/img/Pantalones_juvenil/stone.webp", trasera: "/static/img/Pantalones_juvenil/stone_t.webp" },
            { nombre: "Negro", hex: "#000000", frontal: "/static/img/Pantalones_juvenil/negro.webp", trasera: "/static/img/Pantalones_juvenil/negro_t.webp" }
        ]
    },

    // {
    //     id: "juvenil-pepe-nevado",
    //     categoria: "juvenil",
    //     categoriaNombre: "Juvenil",
    //     marca: "Pepe",
    //     estilo: "Nevado",
    //     titulo: "Pantalón Pepe Nevado Juvenil",
    //     precioMayoreo: "66.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["26", "27", "28", "29"],
    //     especificaciones: [
    //         "Lavado tipo nevado con contraste moderno.",
    //         "Corte cómodo adaptado a talla juvenil.",
    //         "Remaches metálicos antioxidantes."
    //     ],
    //     colores: [
    //         { nombre: "Azul Nevado", hex: "#a3b7cc", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },


    // ==========================================
    // Marca: American Eagle
    // ==========================================

    // {
    //     id: "juvenil-ae-recto",
    //     categoria: "juvenil",
    //     categoriaNombre: "Juvenil",
    //     marca: "American Eagle",
    //     estilo: "Normal / Corte Recto",
    //     titulo: "Pantalón American Eagle Corte Recto Juvenil",
    //     precioMayoreo: "70.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["26", "27", "28", "29"],
    //     especificaciones: [
    //         "Corte recto normal de caída tradicional.",
    //         "Bolsillos traseros con acabado clásico.",
    //         "Tela denim pre-lavada que no encoge."
    //     ],
    //     colores: [
    //         { nombre: "Azul Medio", hex: "#4a77a8", frontal: "/static/img/", trasera: "/static/img/" },
    //         { nombre: "Azul Oscuro", hex: "#1C3D61", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },

    // ==========================================
    // 3. CATEGORÍA: GRANDE (ADULTO)
    // ==========================================

    // ==========================================
    // Marca: PEPE
    // ==========================================

    // {
    //     id: "grande-pepe-pachuco",
    //     categoria: "grande",
    //     categoriaNombre: "Grande (Adulto)",
    //     marca: "Pepe",
    //     estilo: "Pachuco",
    //     titulo: "Pantalón Pepe Pachuco Grande",
    //     precioMayoreo: "80.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["26", "28","30", "32", "34", "36", "38"],
    //     especificaciones: [
    //         "Corte Pachuco amplio y cómodo en pierna y tiro.",
    //         "Lona gruesa de máxima resistencia.",
    //         "Pretina reforzada con pasadores dobles."
    //     ],
    //     colores: [
    //         { nombre: "Azul Oscuro", hex: "#1C3D61", frontal: "/static/img/", trasera: "/static/img/" },
    //         { nombre: "Negro", hex: "#0a0a0a", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },

    
    // {
    //     id: "grande-pepe-rasgado",
    //     categoria: "grande",
    //     categoriaNombre: "Grande (Adulto)",
    //     marca: "Pepe",
    //     estilo: "Rasgado",
    //     titulo: "Pantalón Pepe Rasgado Grande",
    //     precioMayoreo: "78.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["30", "32", "34", "36"],
    //     especificaciones: [
    //         "Acabado rasgado sutil con costuras de seguridad.",
    //         "Mezclilla de alta durabilidad.",
    //         "Cierre y botón metálico de uso rudo."
    //     ],
    //     colores: [
    //         { nombre: "Azul Celeste", hex: "#7ca2cb", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },
    // {
    //     id: "grande-pepe-liso",
    //     categoria: "grande",
    //     categoriaNombre: "Grande (Adulto)",
    //     marca: "Pepe",
    //     estilo: "Liso",
    //     titulo: "Pantalón Pepe Liso Grande",
    //     precioMayoreo: "75.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["30", "32", "34", "36", "38"],
    //     especificaciones: [
    //         "Estilo liso limpio, el más vendido para trabajo y vestir.",
    //         "Lona resistente 100% algodón.",
    //         "Costura doble en entrepierna."
    //     ],
    //     colores: [
    //         { nombre: "Azul Índigo", hex: "#1C3D61", frontal: "/static/img/", trasera: "/static/img/" },
    //         { nombre: "Negro", hex: "#0a0a0a", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },
    // {
    //     id: "grande-pepe-roto",
    //     categoria: "grande",
    //     categoriaNombre: "Grande (Adulto)",
    //     marca: "Pepe",
    //     estilo: "Roto",
    //     titulo: "Pantalón Pepe Roto Grande",
    //     precioMayoreo: "80.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["30", "32", "34", "36"],
    //     especificaciones: [
    //         "Diseño urbano con aberturas estilo roto.",
    //         "Mezclilla firme que mantiene la forma del corte.",
    //         "Acabados de calidad de exportación."
    //     ],
    //     colores: [
    //         { nombre: "Azul Medio", hex: "#4a77a8", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },

    // ==========================================
    // Marca: American Eagle
    // ==========================================

    {
        id: "grande-ae-recto",
        categoria: "grande",
        categoriaNombre: "Grande (Adulto)",
        marca: "American Eagle",
        estilo: "Recto",
        titulo: "Pantalón American Eagle Recto",
        precioMayoreo: "65.00",
        detalleMayoreo: DetallePrecio,
        tallas: ["26", "28","30", "32", "34", "36", "38"],
        especificaciones: [
            "Corte Pachuco amplio con detalles estilo American Eagle.",
            "Mezclilla de calidad.",
            "Bolsillos amplios y reforzados."
        ],
        colores: [
            { nombre: "Negro", hex: "#000000", frontal: "/static/img/Pantalones_adulto/negro.webp", trasera: "/static/img/Pantalones_adulto/negro_t.webp" },
            { nombre: "Gris", hex: "#50535B", frontal: "/static/img/Pantalones_adulto/gris.webp", trasera: "/static/img/Pantalones_adulto/gris_t.webp" }
        ]
    },

    
    // {
    //     id: "grande-ae-pachuco",
    //     categoria: "grande",
    //     categoriaNombre: "Grande (Adulto)",
    //     marca: "American Eagle",
    //     estilo: "Pachuco",
    //     titulo: "Pantalón American Eagle Pachuco",
    //     precioMayoreo: "85.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["30", "32", "34", "36", "38"],
    //     especificaciones: [
    //         "Corte Pachuco tradicional de pierna ancha.",
    //         "Disponible en etiquetado American Eagle ",
    //         "Lona de alta resistencia para mayoristas."
    //     ],
    //     colores: [
    //         { nombre: "Azul Clásico", hex: "#2a5280", frontal: "/static/img/", trasera: "/static/img/" },
    //         { nombre: "Negro", hex: "#0a0a0a", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },
    
    
    // ==========================================
    // Marca: levis
    // ==========================================


    // {
    //     id: "grande-levis-pachuco",
    //     categoria: "grande",
    //     categoriaNombre: "Grande (Adulto)",
    //     marca: "Levi's",
    //     estilo: "Pachuco",
    //     titulo: "Pantalón Levis Pachuco",
    //     precioMayoreo: "85.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["30", "32", "34", "36", "38"],
    //     especificaciones: [
    //         "Corte Pachuco tradicional.",
    //         "Disponible en etiquetado Levi's.",
    //         "Lona de alta resistencia para mayoristas."
    //     ],
    //     colores: [
    //         { nombre: "Azul Clásico", hex: "#2a5280", frontal: "/static/img/", trasera: "/static/img/" },
    //         { nombre: "Negro", hex: "#0a0a0a", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },

    //   {
    //     id: "grande-levis-recto",
    //     categoria: "grande",
    //     categoriaNombre: "Grande (Adulto)",
    //     marca: "Levi's",
    //     estilo: "Recto",
    //     titulo: "Pantalón Levis Recto",
    //     precioMayoreo: "85.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["30", "32", "34", "36", "38"],
    //     especificaciones: [
    //         "Corte Pachuco tradicional.",
    //         "Disponible en etiquetado Levi's.",
    //         "Lona de alta resistencia para mayoristas."
    //     ],
    //     colores: [
    //         { nombre: "Azul Clásico", hex: "#2a5280", frontal: "/static/img/", trasera: "/static/img/" },
    //         { nombre: "Negro", hex: "#0a0a0a", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },

    // // ==========================================
    // // Marca: NIQUEL
    // // ==========================================


    // {
    //     id: "grande-niquel-recto",
    //     categoria: "grande",
    //     categoriaNombre: "Grande (Adulto)",
    //     marca: "Niquel",
    //     estilo: "Recto",
    //     titulo: "Pantalón Niquel Corte Recto",
    //     precioMayoreo: "82.00",
    //     detalleMayoreo: DetallePrecio,
    //     tallas: ["30", "32", "34", "36", "38"],
    //     especificaciones: [
    //         "Corte recto clásico atemporal.",
    //         "Disponible en etiquetado niquel",
    //         "Remaches metálicos antioxidantes."
    //     ],
    //     colores: [
    //         { nombre: "Azul Clásico", hex: "#2a5280", frontal: "/static/img/", trasera: "/static/img/" }
    //     ]
    // },

    {
        id: "grande-niquel-pachuco",
        categoria: "grande",
        categoriaNombre: "Grande (Adulto)",
        marca: "Niquel",
        estilo: "Pachuco",
        titulo: "Pantalón Niquel Pachuco",
        precioMayoreo: "62.00",
        detalleMayoreo: DetallePrecio,
        tallas: ["26", "28","30", "32", "34", "36", "38"],
        especificaciones: [
            "Corte clásico pachuco.",
            "Disponible en etiquetado niquel",
            "Remaches metálicos antioxidantes."
        ],
        colores: [
            { nombre: "Celeste", hex: "#4a77a8", frontal: "/static/img/Pantalones_adulto/celeste.webp", trasera: "/static/img/Pantalones_adulto/celeste_t.webp" },
            { nombre: "Stone", hex: "#1C3D61", frontal: "/static/img/Pantalones_adulto/azul.webp", trasera: "/static/img/Pantalones_adulto/azul_t.webp" }

        ]
    },

    // ==========================================
    // 4. CATEGORÍA: SHORT
    // ==========================================
    {
        id: "short-pepe-clasico",
        categoria: "short",
        categoriaNombre: "Short",
        marca: "Pepe",
        estilo: "Clásico",
        titulo: "Short Pepe Mezclilla",
        precioMayoreo: "55.00",
        detalleMayoreo: DetallePrecio,
        tallas: ["28", "30", "32", "34", "36", "38"],
        especificaciones: [
            "Largo arriba de la rodilla con ruedo reforzado.",
            "Mezclilla fresca y resistente.",
            "Bolsillos delanteros y traseros profundos."
        ],
        colores: [
            { nombre: "Celeste", hex: "#7ca2cb", frontal: "/static/img/Shorts/celeste.webp", trasera:"/static/img/Shorts/celeste_t.webp" },
            { nombre: "Stone", hex: "#1C3D61", frontal: "/static/img/Shorts/stone.webp", trasera: "/static/img/Shorts/stone_t.webp" },
            { nombre: "Negro", hex: "#000000", frontal: "/static/img/Shorts/negro.webp", trasera:"/static/img/Shorts/negro_t.webp" }
        ]

    }
];  
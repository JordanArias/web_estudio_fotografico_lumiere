# LUMIÈRE ATELIER FOTOGRÁFICO — Landing Page

Landing Page One-Page profesional, elegante y 100% responsive (Mobile First) para el estudio **Lumière Atelier Fotográfico**, desarrollada siguiendo fielmente el diseño de referencia de Stitch AI y las especificaciones técnicas del proyecto.

## 1. Estructura del Proyecto

```text
web_estudio_fotografico/
│
├── stitch_web_estudio_fotogr_fico_profesional/
│   ├── code.html            # Diseño de referencia original (Stitch AI)
│   └── screen.png           # Captura visual de referencia
│
├── img/                     # Fotografías locales utilizadas en la landing
│   ├── foto_portada.jpg
│   ├── foto_1.jpg ... foto_12.jpg
│
├── css/
│   ├── style.css            # Variables, reset, componentes y estilos base Mobile First
│   ├── responsive.css       # Media queries progresivas (480px, 768px, 1024px, 1440px)
│   └── animations.css       # Animaciones suaves y soporte prefers-reduced-motion
│
├── js/
│   └── main.js              # Lógica e interacciones en JavaScript Vanilla (ES6+)
│
├── index.html               # Página principal semántica (One Page)
├── documento_tecnico.txt    # Especificación técnica del proyecto
└── README.md                # Documentación del proyecto
```

## 2. Tecnologías Utilizadas

- **HTML5 Semántico**: estructura accesible (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, modales con `role="dialog"`).
- **CSS3 Nativo (Mobile First)**: Variables CSS (`:root`), CSS Grid, Flexbox, tipografía fluida con `clamp()` y nomenclatura BEM.
- **JavaScript Vanilla (ES6+)**: menú móvil hamburguesa, navegación activa en scroll, modal de reserva con preselección de paquetes, lightbox de portafolio y validación de formularios.
- **Google Fonts**: *Cormorant Garamond* (títulos editoriales) y *Montserrat* (cuerpo e interfaz).
- **Font Awesome 6.5.1**: iconografía vectorial.

## 3. Integración con Backend (Pendiente / Preparado)

Los formularios (`#booking-form` y `#newsletter-form`) cuentan con validación completa en cliente en `js/main.js`. Para conectarlos a un servidor o servicio externo (ej. Endpoint REST, Formspree, EmailJS o CRM):
1. En `initBookingModal()` (`js/main.js`), reemplazar la simulación posterior a la validación por una petición `fetch('/api/reservas', { method: 'POST', body: new FormData(form) })`.
2. En `initNewsletterForm()` (`js/main.js`), enviar el campo `email` mediante `fetch('/api/newsletter', { method: 'POST', ... })`.

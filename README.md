# RefArt

RefArt es una página web sencilla de imágenes de referencia para artistas.
Sirve para practicar dibujo y consultar referencias de personas, animales,
objetos, paisajes y ciudades.

## Archivos principales

```text
index.html
formulario.html
js/
└── formulario.js
tablas/
└── tabla.html
galeria/
└── galeria.html
css/
└── estilos.css
assets/
└── images/
docs/
├── revision-accesibilidad.md
└── informe-errores-corregidos.md
img/
├── poses.webp
├── animales-poses.png
├── persona.jpg
├── animal.png
├── llaves.jpg
├── paisaje.jpg
└── city.avif
```

- `index.html` contiene todo el contenido de la página.
- `formulario.html` contiene el formulario de la práctica 4.1.
- `js/formulario.js` valida los campos en el navegador y muestra mensajes.
- `tablas/tabla.html` contiene la tabla semántica de la práctica 3.1.
- `galeria/galeria.html` contiene la galería responsive y sus metadatos de la
  práctica 3.2.
- `catalogo.html` contiene una tabla accesible con la relación de referencias.
- `detalle.html` contiene la ficha detallada de una referencia.
- `css/estilos.css` contiene el diseño visual.
- `docs/` contiene la revisión de accesibilidad y el informe de correcciones.
- `assets/images/` contiene las versiones responsive de las imágenes.
- `img/` contiene las imágenes utilizadas.

## Estructura de la página

La página está organizada de arriba abajo de esta forma:

1. Franja superior con el nombre `RefArt`.
2. Menú de navegación común a todas las páginas.
3. Introducción de la biblioteca.
4. Sección `Poses`.
5. Sección `Referencias y anatomía`.
6. Sección `Paisajes`.
7. Sección `Formas de mejorar`.
8. Sección `Práctica del día`.
9. Información del autor.
10. Pie de página.

No hay espacio reservado para GIF. La cabecera contiene solamente el menú de
navegación.

## Menú de navegación

El menú aprobado se mantiene en `index.html`, `catalogo.html` y `detalle.html`:

```text
Inicio | Poses | Anatomía | Paisajes | Quién soy | Mejorar | Reto diario
```

En las páginas secundarias, los enlaces apuntan a las secciones equivalentes
de `index.html`.

El menú utiliza enlaces internos. Por ejemplo:

```html
<a href="#poses">Poses</a>
```

Este enlace busca el elemento que tiene `id="poses"` y desplaza la página hasta
esa sección. Por eso el menú permite saltar rápidamente entre las partes de la
web sin abrir páginas nuevas.

## Imágenes utilizadas

Las imágenes se colocan dentro de cuadrados enlazables:

```html
<a class="image-square" href="catalogo.html">
  <img src="img/poses.webp"
       alt="Personas en diferentes poses para estudiar movimiento">
</a>
```

- `src` indica la ubicación del archivo.
- `alt` describe la imagen y mejora la accesibilidad.
- `href` indica la página real que se abre al seleccionar la referencia.

Las imágenes actuales están organizadas así:

| Sección | Apartado | Archivo |
|---|---|---|
| Poses | Personas | `img/poses.webp` |
| Poses | Animales | `img/animales-poses.png` |
| Referencias y anatomía | Personas | `img/persona.jpg` |
| Referencias y anatomía | Animales | `img/animal.png` |
| Referencias y anatomía | Formas y objetos | `img/llaves.jpg` |
| Paisajes | Naturaleza | `img/paisaje.jpg` |
| Paisajes | Ciudades y espacios | `img/city.avif` |

La imagen de animales en poses utiliza las reglas generales de las imágenes,
por lo que ocupa todo el cuadrado con `width: 100%`, `height: 100%` y
`object-fit: cover`.

## Diseño CSS

`estilos.css` controla la apariencia de la página:

- Define una paleta de azules mediante variables CSS.
- Crea la franja independiente de `RefArt`.
- Diseña la cabecera azul oscura.
- Distribuye el menú en columnas.
- Crea cuadrados para las imágenes.
- Añade bordes, sombras y degradados.
- Organiza las referencias en dos o tres columnas.
- Adapta el diseño a tabletas y teléfonos mediante `@media`.

HTML define qué contenido existe y CSS define cómo se muestra.

## Secciones especiales

### Formas de mejorar

Contiene tres consejos breves:

- Dibujar primero las formas grandes.
- Observar la referencia antes de empezar.
- Practicar un poco cada día.

### Práctica del día

Muestra un ejercicio y sus datos:

- Tiempo.
- Objetivo.
- Material.

Para cambiar el ejercicio, se editan los textos dentro de la sección
`id="practica"` del archivo `index.html`.

## Cómo añadir una imagen

1. Guarda la imagen dentro de `img/`.
2. Busca el cuadrado correspondiente en `index.html`.
3. Cambia la ruta de `src`.
4. Escribe un `alt` que describa la imagen.

Ejemplo:

```html
<a class="image-square" href="catalogo.html">
  <img src="img/manos.jpg"
       alt="Estudio de una mano abierta">
</a>
```

Se deben utilizar rutas relativas como `img/manos.jpg`, no rutas personales de
Windows como `C:\Users\Nombre\Desktop\manos.jpg`.

## Cómo activar los enlaces

Las tarjetas principales apuntan al catálogo o a la ficha detallada, mientras
que el menú apunta a las secciones correspondientes de `index.html`.

## Actividades C1-C7 implementadas

- **C1:** `catalogo.html` incluye una tabla accesible de referencias.
- **C2:** `detalle.html` incluye una ficha detallada de animales en poses.
- **C3:** las tres páginas tienen `title`, `description`, `viewport`, `lang` y
  metadatos Open Graph.
- **C4:** `detalle.html` incluye una figura multimedia con imagen y
  `figcaption`.
- **C5:** `docs/revision-accesibilidad.md` recoge la revisión realizada.
- **C6:** `docs/informe-errores-corregidos.md` explica los problemas corregidos.
- **C7:** las tres páginas comparten el menú aprobado y accesible.

## Prácticas 3.1 y 3.2

- **3.1:** abre `tablas/tabla.html`. Incluye `caption`, `thead`, `tbody`,
  `tfoot`, `th scope="col"` y `th scope="row"`.
- **3.2:** abre `galeria/galeria.html`. Incluye tres imágenes con `picture`,
  versiones de 480w, 768w y 1920w, textos `alt`, metadatos Open Graph y
  JSON-LD.
- Las decisiones técnicas están en `docs/tabla_decisiones.md` y
  `docs/galeria_decisiones.md`.
- Los casos de prueba están en `docs/casos-prueba-3-1-3-2.md`.
- La reflexión está en `docs/reflexion-3-1-3-2.md`.
- Los guiones para grabar los vídeos están en `docs/guion-video-3-1.md` y
  `docs/guion-video-3-2.md`.

## Práctica 4.1

Abre `formulario.html` para ver el formulario de participación. Incluye
nombre, email, teléfono español, fecha de nacimiento, contraseña, tema,
mensaje y aceptación del aviso legal. Los requisitos utilizan validación HTML5
(`required`, `type`, `pattern`, `minlength`, `maxlength` y `max`) y
`js/formulario.js` añade mensajes claros y validación cliente.

La tabla de requisitos está en `docs/formulario_decisiones.md`, los casos de
prueba están en `docs/casos_de_prueba_4-1.md` y el guion del vídeo está en
`docs/guion-video-4-1.md`. La página no envía ni guarda datos en un servidor. El formulario utiliza
`method="get"` para evitar el error `405` de GitHub Pages, pero sus campos no
tienen atributo `name`, por lo que la información personal no se añade a la
URL. JavaScript cancela el envío y muestra una confirmación de demostración.
Un sitio real necesitaría un servicio backend o un proveedor de formularios y
debería volver a validar los datos en el servidor.

Por ejemplo, una tarjeta de animales puede enlazar a la ficha detallada:

```html
<a class="resource-link" href="detalle.html">
  Imágenes de referencia de animales →
</a>
```

## Cómo abrir el proyecto

Abre el archivo `index.html` con un navegador web. No hace falta instalar
ningún programa adicional para ver esta versión.

## Comprobaciones antes de entregar

1. Abrir `index.html`.
2. Comprobar que todas las imágenes aparecen.
3. Probar los enlaces del menú.
4. Revisar los textos alternativos `alt`.
5. Probar la página en ordenador y móvil.
6. Guardar capturas en `evidencias/`.
7. Comprimir la carpeta completa en formato `.zip`.

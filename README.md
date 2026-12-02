# Ingeniería Económica — Aula virtual

Sitio web estático preparado para publicarse gratuitamente con **GitHub Pages**.

## Contenido
- `index.html`: estructura y secciones de la página.
- `css/styles.css`: diseño académico adaptable a celular y computadora.
- `js/content.js`: contenido organizado por semanas; aquí puedes ampliar temas.
- `js/app.js`: navegación y calculadoras.
- `pdfs/`: los siete PDF semanales (semanas 1 a 7) y el formulario de fórmulas.

## Ver la página en tu computadora
1. Descomprime el ZIP.
2. Abre la carpeta `ingenieria-economica`.
3. Haz doble clic en `index.html` para abrirla en el navegador.

No necesita instalación ni servidor para las funciones incluidas.

## Publicarla en GitHub Pages
1. Inicia sesión en GitHub y crea un repositorio nuevo, por ejemplo `ingenieria-economica`.
2. Sube todos los archivos y carpetas de este proyecto al nivel principal del repositorio. Es importante que `index.html` quede en la raíz.
3. En el repositorio, entra en **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Elige la rama `main` y la carpeta `/ (root)`, y guarda.
6. Espera la publicación. GitHub mostrará la dirección pública del sitio en esa misma sección.

## Cómo ampliar la página otro día
- **Agregar una semana:** edita `js/content.js`, duplica un objeto `weekN`, cambia su clave, título, subtítulo y HTML. Luego añade una tarjeta en `index.html` con `data-open="weekN"`.
- **Agregar un PDF:** copia el archivo dentro de `pdfs/` y añade un enlace a ese archivo en la sección `#recursos`.
- **Cambiar colores o estilos:** edita las variables al inicio de `css/styles.css`.
- **Agregar una calculadora:** crea los campos en `index.html` y su operación en `js/app.js`.

## Notas
- Los textos de las semanas 1 a 5 se han organizado a partir de los PDF entregados. Cuando el material no desarrolla una fórmula o un procedimiento en detalle, el sitio no lo presenta como contenido original del documento.
- La página es pública al publicarse en GitHub Pages: cualquier persona que tenga la dirección podrá verla.
- Las calculadoras son recursos de práctica y requieren que tasa y periodos estén en la misma unidad.
- El sitio usa Google Fonts como mejora visual; si no hay conexión, se mostrará una fuente alternativa.


## Equipo creador
**Grupo 1:**
- BARAHONA MONTERO STALYN RODOLFO
- CHALEN PARRAGA JONATHAN DAVID
- FAJARDO MORAN CRISTHIAN JOEL
- GALLARDO SUAREZ TANIA PAOLA
- GONZALEZ PARRALES LUCCIOLA ANGELA

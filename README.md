# Navidad.exe — 1.º SMR

Felicitación navideña interactiva de Rodrigo Arroyo Garres, 1.º SMR, EFA Oretana. Proyecto de Aplicaciones Web.

## Archivos
- `index.html`: estructura y contenido HTML.
- `css/estilos.css`: diseño adaptable, responsive y animaciones CSS.
- `img/`: seis imágenes navideñas originales generadas por IA con estilo fotográfico.
- `js/navidad.js`: árbol y nieve en Canvas, regalos interactivos, minijuego, felicitación personalizada y cuenta atrás.

El proyecto no necesita paquetes, bibliotecas externas, cuentas, bases de datos ni conexión a Internet para funcionar localmente. El progreso de regalos y la preferencia de nieve se guardan en el navegador cuando está permitido. La felicitación no transmite datos a ningún servidor.

## Abrir en localhost (Apache o XAMPP en Windows)
1. Descomprime `Navidad_SMR.zip`.
2. Copia la carpeta `navidad-smr` completa en la carpeta de documentos de tu servidor (por ejemplo, `C:\Apache24\htdocs\navidad-smr` o `C:\xampp\htdocs\navidad-smr`). Conserva las subcarpetas `css`, `js` e `img`.
3. Inicia Apache. Abre `http://localhost/navidad-smr/` en el navegador (si Apache usa otro puerto, añade ese puerto a localhost).
4. Comprueba el árbol, abre todos los regalos y prueba el reto y la felicitación. Haz las capturas que necesites entregar.

Alternativa si tienes Python instalado: abre CMD en la carpeta `navidad-smr`, ejecuta `python -m http.server 8000` y visita `http://localhost:8000/`. Pulsa Ctrl+C en la terminal para detener el servidor.

## Publicar en GitHub Pages
1. Inicia sesión en https://github.com/ y crea un repositorio público con el nombre `navidad-smr`.
2. Pulsa **Add file > Upload files**. Sube el contenido de la carpeta `navidad-smr` (index.html, carpetas css, js e img, y README.md), no el ZIP. Comprueba que index.html esté en la raíz y que las carpetas se mantengan.
3. Confirma los archivos con **Commit changes**.
4. Ve a **Settings > Pages**. En **Build and deployment**, elige **Deploy from a branch**, selecciona `main` y `/(root)`, y pulsa **Save**.
5. Espera a que se publique la página. GitHub mostrará la URL real, normalmente `https://TU-USUARIO.github.io/navidad-smr/`. Abrir esa dirección permite comprobar la web pública.
6. Entrega al profesor los archivos del proyecto y la URL real de GitHub Pages. No entregues la URL de ejemplo con TU-USUARIO.

Si subes los archivos desde el ordenador, puedes arrastrar directamente todos los archivos y carpetas a la zona de carga de GitHub.

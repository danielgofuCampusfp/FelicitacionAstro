# Felicitación navideña

Página de felicitación navideña realizada con **Astro** y **React** para 2.º de DAW. Presenta un diseño invernal con cabecera, mensaje de despedida del trimestre y un árbol decorado que permite encender y apagar sus luces.

La página incluye una sección principal en la que se puede pulsar cada una de las diez bolas del árbol de forma individual. También hay botones para encenderlas o apagarlas todas a la vez. Cuando las diez luces están encendidas, aparece un mensaje festivo y se activan los efectos visuales completos del árbol.

## Componentes

- `index.astro`: pagina principal que integra el layout y los componentes de la felicitación.
- `BaseLayout.astro`: estructura HTML compartida, metadatos, fuentes y hoja de estilos global.
- `Cabecera.astro`: muestra el título principal y los copos decorativos.
- `Felicitacion.astro`: contiene el mensaje navideño dirigido a la clase.
- `ArbolLuces.jsx`: componente React que controla el estado de las diez luces y sus efectos.
- `PiePagina.astro`: muestra el curso y el periodo académico.

Los estilos propios de cada componente Astro están definidos dentro de sus archivos. Los estilos generales y los estilos del árbol React se encuentran en `public/styles/global.css` y el diseño se adapta a dispositivos móviles.

## Ejecución

Se necesita tener instalado **Node.js 22 o superior**.

Desde la raíz del proyecto, ejecuta:

```bash
npm install
npm run dev
```

Astro iniciará el servidor de desarrollo. Abre `http://localhost:4321` en el navegador para ver la felicitación.

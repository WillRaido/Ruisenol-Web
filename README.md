# Ruiseñol

Web de español para rusohablantes, importada del código fuente de
`Ruisenol_GitHub_Pages.zip` en diciembre de 2026.

Sitio: https://ruiseñol.com

## Desarrollo

Requiere Node.js 22.13 o posterior.

```bash
npm ci
npm run dev
```

```bash
npm run build
npm run preview
```

Vite genera la web estática en `dist/`. El proyecto utiliza React,
TypeScript, Tailwind CSS y Lucide. Los idiomas disponibles son español
y ruso, con selector y preferencia guardada en el navegador.

## Estructura

- `main.tsx`: entrada de React.
- `src/ruisenol.tsx`: página, navegación y formularios.
- `src/brand-data.ts`: cursos, galería y contacto.
- `src/learning.tsx` y `src/learning-data.ts`: materiales y tarifas.
- `src/globals.css` y `src/learning.css`: estilos.
- `public/media/`: fotografías.
- `public/materiales/`: muestras y PDF descargables.

El formulario prepara un mensaje para copiarlo o abrirlo en el correo;
no envía correos automáticamente ni almacena datos en un servidor.

## GitHub Pages y dominio

Cada push a `Master` ejecuta
[el workflow de publicación](.github/workflows/deploy-pages.yml):
instala las dependencias con `npm ci`, compila y publica **solo `dist/`**.
También se puede iniciar manualmente desde GitHub Actions.

En **Settings → Pages**, la fuente debe seguir siendo **GitHub Actions**,
el dominio personalizado `xn--ruiseol-8za.com` (`ruiseñol.com`) y HTTPS
debe permanecer activado. Se conservan [CNAME](CNAME) y
[public/CNAME](public/CNAME); Vite copia este último a `dist/CNAME`.
La configuración del dominio en GitHub Pages se conserva por separado.

No es necesario cambiar los DNS existentes en Hostinger:

| Tipo | Nombre | Valor |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | willraido.github.io |

El ZIP original y la carpeta local `Media/` no se publican ni se versionan.
La versión anterior sigue disponible en el historial de Git.

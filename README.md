# Ruiseñol — sitio web

Landing page de **Ruiseñol**, escuela de español para hablantes de ruso, fundada
por Miguel. Construido con **React + Vite + TailwindCSS 4**, con detección
automática de idioma (ruso / español / inglés) e i18n vía `react-i18next`.

🔗 Sitio en producción: https://ruiseñol.com

## Stack

- [Vite](https://vite.dev/) + [React 19](https://react.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/) (vía `@tailwindcss/vite`)
- [react-i18next](https://react.i18next.com/) + detección de idioma del navegador
- Despliegue automático a **GitHub Pages** con GitHub Actions

## Desarrollo local

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Build de producción

```bash
npm run build   # genera la carpeta dist/
npm run preview # sirve el build localmente para probarlo
```

## Estructura

```
src/
  components/   # Header, Hero, Courses, Team, Testimonials, Contact, Footer, Logo
  i18n/
    locales/    # ru.json, es.json, en.json
    index.js    # configuración de i18next + detección de idioma
  App.jsx
  main.jsx
public/
  favicon.svg
  CNAME         # dominio personalizado para GitHub Pages
```

## Idiomas

El idioma se detecta automáticamente según el navegador del visitante
(ruso por defecto si no se detecta otro soportado). El usuario puede
cambiarlo manualmente con el selector RU / ES / EN en el header; la
preferencia se guarda en `localStorage`.

Para editar textos, modifica los archivos en `src/i18n/locales/*.json`
(no hace falta tocar los componentes).

## Despliegue (GitHub Pages + dominio personalizado)

El despliegue es automático: cada `push` a la rama `Master` dispara el
workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml),
que compila el proyecto y publica `dist/` en GitHub Pages.

### Configuración inicial en GitHub (una sola vez)

1. En el repo: **Settings → Pages → Build and deployment → Source** →
   selecciona **"GitHub Actions"**.
2. En **Settings → Pages → Custom domain**, escribe `ruiseñol.com`
   (GitHub lo mostrará/guardará en su forma punycode `xn--ruiseol-8za.com`,
   es lo mismo dominio, solo la forma ASCII que usa DNS).
3. Marca **"Enforce HTTPS"** una vez el certificado esté listo (puede
   tardar unos minutos/horas tras configurar el DNS).

El archivo [`public/CNAME`](public/CNAME) ya contiene el dominio, así que
GitHub Pages lo recordará automáticamente incluso si se borra la
configuración manual.

### Configuración DNS en Hostinger

En el panel de DNS de Hostinger para `ruiseñol.com`, agrega estos registros
(usa la zona DNS del dominio, sección "Registros DNS" / "DNS Zone Editor"):

**Para el dominio raíz (`ruiseñol.com`) — 4 registros A:**

| Tipo | Nombre | Valor              |
| ---- | ------ | ------------------ |
| A    | @      | 185.199.108.153     |
| A    | @      | 185.199.109.153     |
| A    | @      | 185.199.110.153     |
| A    | @      | 185.199.111.153     |

**Para el subdominio `www` (opcional, recomendado):**

| Tipo  | Nombre | Valor                        |
| ----- | ------ | ---------------------------- |
| CNAME | www    | `willraido.github.io`        |

> Reemplaza `willraido` por tu usuario de GitHub si es distinto.

Elimina cualquier registro A o CNAME previo que apunte a la página de
"aparcamiento" (parking) de Hostinger para el dominio raíz y `www`.

La propagación DNS puede tardar de unos minutos hasta 24-48 horas.
Puedes verificar el estado en **Settings → Pages** del repo: GitHub
mostrará un check verde cuando el DNS y el certificado HTTPS estén listos.

## Próximos pasos (roadmap)

Este landing es la base para escalar Ruiseñol hacia:

- 📚 Plataforma de cursos con contenido y seguimiento de progreso
- 🤖 Chatbot con IA para práctica conversacional
- 🎥 Biblioteca de materiales (audios, videos, ejercicios)
- 👩‍🏫 Perfiles de nuevos profesores a medida que se unan al equipo

La estructura en componentes + i18n ya está pensada para crecer sin
reescribir el sitio desde cero.

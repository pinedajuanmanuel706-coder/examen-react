# Urban React

Proyecto demo: tienda estilo urbano construida con React + Vite y Tailwind (estructura de ejercicio).

## Descripción
Interfaz estática con navegación (react-router-dom) y un formulario de contacto controlado que guarda envíos en `localStorage` (modo demo). Diseñado para cumplir requisitos de la práctica: componenteado, rutas, y captura de formulario.

## Estructura importante
- public/index.html
- src/main.jsx
- src/App.jsx
- src/components/
  - Header.jsx
  - Home.jsx
  - Products.jsx
  - Contact.jsx
  - Footer.jsx
- src/styles/global.css

## Requisitos
- Node.js (18+ recomendado)
- npm

## Instalación y ejecución (local)
1. Desde la carpeta del proyecto:
   ```powershell
   npm install
   npm run dev
   ```
2. Abrir: http://localhost:5173 (o la URL que muestre Vite)

## Notas técnicas
- Enrutamiento: usa `react-router-dom` (v6).
- Componentes: componentes en `src/components`, nombres en PascalCase.
- Formulario: `src/components/Contact.jsx` es controlado y guarda los envíos en `localStorage` y los muestra por consola.
- Estilos: `src/styles/global.css` (+ Tailwind CDN en `index.html`).

## Control de versiones (sugerencia de commits)
Haz al menos 5 commits que reflejen tu proceso. Mensajes recomendados:
- `tarea: esqueleto del proyecto (Vite) y archivos base`
- `feat(ui): añadir componentes Header, Home, Products y Footer`
- `style: añadir estilos globales y Tailwind`
- `feat(router): añadir react-router-dom y rutas`
- `feat(contact): implementar formulario de contacto controlado + localStorage`

## Subir a GitHub (resumen)
1. Inicializar repo y crear .gitignore
   ```powershell
   git init
   git add .
   git commit -m "tarea: esqueleto del proyecto (Vite) y archivos base"
   ```
2. Añadir remoto y subir (HTTPS o gh cli)
   - Con GitHub CLI:
     ```powershell
     gh auth login
     gh repo create tu-usuario/urban_react --public --source=. --remote=origin --push
     ```
   - Manual (HTTPS):
     ```powershell
     git remote add origin https://github.com/USER/REPO.git
     git branch -M main
     git push -u origin main
     ```
3. Si obtienes el error "non-fast-forward", sincroniza primero:
   ```powershell
   git fetch origin
   git pull --rebase origin main
   # resolver conflictos si los hay
   git push origin main
   ```

## Licencia
MIT

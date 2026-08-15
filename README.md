# Portafolio Marc Polan

Aplicación de portafolio reorganizada como proyecto React con Vite.

## Comandos

```bash
npm install
npm run dev
npm run build
npm start
```

## Estructura

- `src/components/`: componentes de interfaz y secciones reutilizables.
- `src/data/portfolio.js`: contenido del perfil, trayectoria, proyectos y stack.
- `src/hooks/`: lógica aislada, incluida la escena Three.js.
- `src/services/github.js`: cliente de la API de repositorios.
- `src/styles/`: estilos globales y tokens visuales.
- `server/`: API Express que consulta GitHub y transforma la respuesta a JSON para el frontend.
- `legacy/index.html`: versión HTML original conservada como referencia.

## API GitHub

`GET /api/github/projects` obtiene los repositorios públicos no-fork de `polanmarc` y devuelve:

```json
{ "status": 200, "count": 1, "data": [{ "id": "1", "title": "mi proyecto", "category": "web", "description": "…", "tech": ["JavaScript"], "stars": 0, "repoUrl": "https://github.com/...", "updatedAt": "15/8/2026" }] }
```

Puedes definir `GITHUB_TOKEN` en `.env` (a partir de `.env.example`) para aumentar el límite de GitHub; no se expone al navegador.

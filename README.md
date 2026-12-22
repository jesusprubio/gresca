# GRESCA · Fiebre de Cristales

Brawler de arena 3v3 para navegador (móvil, tablet, PC y Mac). Todo está en `index.html`; la única dependencia es Three.js por CDN.

## Jugar en local

Abre `index.html` en el navegador.

## Controles

| | PC / Mac | Móvil / tablet |
|---|---|---|
| Moverse | WASD o flechas | Joystick izquierdo |
| Atacar | Clic (mantén para apuntar) | Toca a la derecha (arrastra para apuntar) |
| Súper | Clic derecho, Ctrl+clic o Espacio | Botón de súper (arrastra para apuntar) |
| Pausa / silencio | Esc / M | Botones de arriba |

## Despliegues (GitHub Pages)

| Evento | Destino |
|---|---|
| Pull request | `/pr/<número>/`, con enlace en un comentario; se borra al cerrarlo |
| Tag | `/v/<tag>/` |
| Release | `/` (las prereleases, solo en `/v/<tag>/`) |

El workflow publica en la rama `gh-pages`. En *Settings → Pages* el origen debe ser esa rama, carpeta `/ (root)`.

## Pruebas

```bash
npm install && npx playwright install chromium && npm test
```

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

En móvil y tablet, *Pausa → Personalizar mandos* (o *Mandos* al elegir brawler) permite mover y cambiar de tamaño cada mando, ajustar la opacidad, elegir joysticks fijos o flotantes y activar el modo zurdo. Se guarda un diseño para vertical y otro para horizontal.

## Despliegues (GitHub Pages)

| Evento | Destino |
|---|---|
| Push a `main` | `/` |
| Tag o release | `/<tag>/`, p. ej. `/v1.1.0/` |
| Pull request | `/v<versión>-pr.<número>/`, con la versión de `package.json`; se borra al cerrarlo |

El enlace para probar cada versión aparece en la descripción del PR o de la release (si el tag no tiene release, se crea). La versión también se ve en la pantalla de título.

El workflow publica en la rama `gh-pages`. En *Settings → Pages* el origen debe ser esa rama, carpeta `/ (root)`.

## Pruebas

```bash
npm install && npx playwright install chromium && npm test
```

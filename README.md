# Pagina de aniversario para Vercel

Proyecto web estatico con:

- Pantalla inicial que pide la fecha `2025-03-09`.
- Si la fecha es correcta, abre la pagina de aniversario.
- Si la fecha es incorrecta, muestra animacion y mensaje.
- Seccion de videos (`assets/videos/`).
- Seccion de fotos con transiciones y lightbox (`assets/photos/`).

## Personalizar contenido

1. Copia tus videos a `assets/videos/` con estos nombres:
- `video1.mp4`
- `video2.mp4`
- `video3.mp4`

2. Copia tus fotos a `assets/photos/` con estos nombres:
- `foto1.jpg`
- `foto2.jpg`
- `foto3.jpg`
- `foto4.jpg`
- `foto5.jpg`
- `foto6.jpg`
- `foto7.jpg`
- `foto8.jpg`

3. Si quieres cambiar textos, abre `script.js`, `index.html` y `styles.css`.

## Probar localmente

Puedes usar cualquier servidor estatico. Por ejemplo, con VS Code Live Server o Python:

```bash
python -m http.server 8080
```

Luego abre `http://localhost:8080`.

## Desplegar en Vercel

1. Sube esta carpeta a GitHub.
2. En Vercel, selecciona **Add New Project**.
3. Importa el repositorio.
4. Vercel detecta automaticamente que es sitio estatico.
5. Deploy.

No necesitas configuracion extra.

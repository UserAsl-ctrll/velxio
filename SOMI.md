# Velxio para SOMI

Fork de [Velxio](https://github.com/davidmonterocrespo24/velxio) (AGPLv3) que usa SOMI para Arduino.
La rama `main` sigue al original; los cambios propios viven en la rama `somi`.

## Cómo está montado

- **Interfaz**: publicada en Cloudflare como archivos estáticos en https://velxio.omkdevelopers.workers.dev.
- **Compilador**: el backend de Velxio (FastAPI + arduino-cli + núcleo AVR) corre en Docker en tu PC,
  en `http://localhost:8001`. Solo compila desde el navegador de ese mismo PC (Chrome, Edge o Firefox).
  La primera vez Chrome pide permiso para conectarse a dispositivos de la red local: acéptalo.

## Arrancar el compilador (en tu PC)

```bash
git clone https://github.com/UserAsl-ctrll/velxio && cd velxio && git checkout somi
docker compose -f docker-compose.somi.yml up -d --build   # la 1.ª vez tarda unos minutos
```

Para pararlo: `docker compose -f docker-compose.somi.yml down`.

## Publicar la interfaz

```bash
cd frontend && npm install --legacy-peer-deps
VITE_API_BASE=http://localhost:8001/api npm run build:docker
npx cf deploy dist      # con CLOUDFLARE_API_TOKEN de la cuenta omkdevelopers
```

## Traer novedades del original

```bash
git fetch upstream && git checkout somi && git rebase upstream/main
```

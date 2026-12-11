// Despliegue de este fork en Cloudflare (solo archivos estáticos): npx cf deploy dist
// La compilación de Arduino vive en otro servicio; su URL se fija con VITE_API_BASE al compilar.
export default {
  worker: {
    name: "velxio",
    compatibilityDate: "2026-12-01",
    assets: { notFoundHandling: "single-page-application" },
  },
};

# VectorAlpha

Aplicación web responsiva para consultar una acción, revisar gráfico de precios, métricas clave, análisis fundamental, noticias recientes y guardar empresas en un portafolio local.

## Correr localmente

```bash
npm start
```

Luego abre:

```text
http://localhost:3000
```

## Despliegue en Railway

Railway puede detectar este proyecto como Node.js y ejecutar:

```bash
npm start
```

El servidor usa `process.env.PORT`, así que queda listo para el puerto dinámico de Railway.

## Archivos principales

- `index.html`: estructura de la app.
- `styles.css`: diseño visual y responsive.
- `app.js`: datos mock, búsqueda, gráfico, noticias y portafolio.
- `server.js`: servidor estático sin dependencias externas.

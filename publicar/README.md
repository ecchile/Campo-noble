# Monitor de stock Campo Noble

Prototipo web del **Laboratorio 1 · IA para la gestión, MBA UTalca**.

**Ver el panel:** https://ecchile.github.io/STOCK-/

Muestra el stock de las organizaciones Punto de venta (TPV), Las Rastras (TLR) y Mall (TML), separado por subinventario y por tipo: **cárnico** (kg) y **unitario** (und). Stock al 12-12-2026 08:07.

> **Versión pública:** no incluye costos, valores internos ni márgenes. Las cantidades (kg, unidades, lotes y vencimientos) corresponden al informe real.

## Fuentes de datos
| Fuente | Tipo | Uso |
|---|---|---|
| Informe de stock por lote (ERP) | Interna, Excel | Stock, lotes y vencimientos por organización y subinventario |
| tiendacamponoble.cl | Web pública, **scraping** | Precio de venta por kilo de las cajas de cerdo |
| [mindicador.cl](https://mindicador.cl) | **API pública** | Dólar observado, UF y serie del dólar de los últimos 30 registros |

## Funciones
- Filtros por organización, subinventario, tipo, categoría y vencimiento, más búsqueda por producto o código.
- Gráficos interactivos (Plotly): stock por organización y subinventario, por categoría, por organización y por vencimiento. Al tocar una barra se filtra el panel.
- Gráfico del dólar de los últimos 30 registros y valor de referencia en US$ y UF.
- **Simulador:** cuánto se recupera liquidando los cárnicos que vencen en 30 días o menos, según el descuento y el porcentaje vendido.

## Scraping (`scraping/`)
- `scraper_tienda.js`: script ejecutado en la consola del navegador. Lee las 5 páginas del catálogo con una pausa de 1,5 s entre páginas, respetando `robots.txt`.
- `precios_tienda.csv` / `.json`: 19 cajas de cerdo con peso, precio, precio por kilo y los códigos de inventario equivalentes.
- Validación: se contrastaron 3 productos con su página original y coinciden.

## Límites
- Es una foto del inventario, sin histórico.
- Los precios de tienda son de venta online (caja de 5 kg, con IVA). En el simulador, los productos sin caja equivalente usan el precio promedio de su categoría.
- La API no tiene garantía de servicio; si falla, el panel sigue funcionando sin los valores en dólares.

## Tecnología
Un único `index.html` con HTML, CSS y JavaScript, más Plotly.js 2.35.2. No usa servidor ni claves. Publicado con GitHub Pages.

// Scraper de la tienda online Campo Noble (tiendacamponoble.cl) — Laboratorio 1, MBA UTalca
// Procedimiento usado (12-12-2026):
// 1. Abrir https://tiendacamponoble.cl/collections/all en el navegador y elegir comuna (Región Metropolitana / Santiago).
// 2. Abrir la consola del navegador (F12 > Console), pegar este script y presionar Enter.
// 3. El script lee las 5 páginas del catálogo (una cada 1,5 s), extrae nombre, precio, enlace y disponibilidad,
//    y descarga precios_tienda_raw.json.
// robots.txt de la tienda: "User-agent: * Allow: /" (las páginas públicas de productos y colecciones se pueden leer).
(async () => {
  const out = [], sleep = ms => new Promise(r => setTimeout(r, ms));
  for (let p = 1; p <= 5; p++) {
    const doc = new DOMParser().parseFromString(await (await fetch('/collections/all?page=' + p)).text(), 'text/html');
    const seen = new Set();
    doc.querySelectorAll('main li').forEach(li => {
      const a = li.querySelector('a[href*="/products/"]'); if (!a) return;
      const url = a.getAttribute('href').split('?')[0]; if (seen.has(url)) return; seen.add(url);
      const nombre = (li.querySelector('img')?.getAttribute('alt') || a.textContent).trim();
      const tx = li.textContent.replace(/\s+/g, ' ').trim();
      const pr = tx.match(/(Desde )?\$\s?([\d.]+)/);
      out.push({ pagina: p, nombre, url: 'https://tiendacamponoble.cl' + url,
        precio_clp: pr ? parseInt(pr[2].replace(/\./g, '')) : null, desde: !!(pr && pr[1]), agotado: /agotado/i.test(tx) });
    });
    await sleep(1500);
  }
  console.log(out.length + ' productos extraídos', out);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 1)], { type: 'application/json' }));
  a.download = 'precios_tienda_raw.json'; a.click();
})();

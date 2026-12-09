/* StarPack — tienda web (Perú). GENERADO por gen/gen.py desde gen/productos.json; no editar a mano.
   Precios por caja en soles (PEN), sin IGV.
   Fuente: lista de precios vigente de StarStok, almacén Perú (09/12/2026). No editar precios aquí sin actualizar StarStok. */
var IMG = 'https://xshisnycaobbcfaokeqe.supabase.co/storage/v1/object/public/catalog/';
var IGV = 0.18, MEDIA_CAJA_RECARGO = 0.05, TARJETA_RECARGO = 0.05;
var PRODUCTOS = [
 {
  "sku": "D1-Blanco-14×20+4-4600",
  "nombre": "Doypack de color sin ventana — Blanco 14×20+4 cm",
  "img": IMG+"22/e52ef74b-ad63-4812-b44a-974dc196c1b4.jpg",
  "desc": "Bolsa doypack de color sin ventana, con cierre zip y base para que se mantenga de pie.",
  "medida": "14 × 20 cm + 4 cm de fuelle de fondo",
  "material": "Laminado MOPP + VMPET (capa metalizada) + CPP",
  "color": "Blanco",
  "caja": 4600,
  "precio": 870
 },
 {
  "sku": "D1-Morado-16×24+4-3600",
  "nombre": "Doypack de color sin ventana — Morado 16×24+4 cm",
  "img": IMG+"22/c/8b379165-429d-4e4d-9646-53f06a834fb8.jpg",
  "desc": "Bolsa doypack de color sin ventana, con cierre zip y base para que se mantenga de pie.",
  "medida": "16 × 24 cm + 4 cm de fuelle de fondo",
  "material": "Laminado MOPP + VMPET (capa metalizada) + CPP",
  "color": "Morado",
  "caja": 3600,
  "precio": 920
 },
 {
  "sku": "D1-Negro-16×24+4-3600",
  "nombre": "Doypack de color sin ventana — Negro 16×24+4 cm",
  "img": IMG+"imp20261130/D1/g02.jpg",
  "desc": "Bolsa doypack de color sin ventana, con cierre zip y base para que se mantenga de pie.",
  "medida": "16 × 24 cm + 4 cm de fuelle de fondo",
  "material": "Laminado MOPP + VMPET (capa metalizada) + CPP",
  "color": "Negro",
  "caja": 3600,
  "precio": 920
 },
 {
  "sku": "D2-Blanco-14×20+4-4600",
  "nombre": "Doypack de color con ventana — Blanco 14×20+4 cm",
  "img": IMG+"21/f08a5abb-64f9-4f10-8e71-3066fc1880bf.jpg",
  "desc": "Bolsa doypack de color con ventana transparente para mostrar el producto, cierre zip y base para que se mantenga de pie.",
  "medida": "14 × 20 cm + 4 cm de fuelle de fondo",
  "material": "Laminado MOPP + VMPET (capa metalizada) + CPP, con ventana transparente",
  "color": "Blanco",
  "caja": 4600,
  "precio": 870
 },
 {
  "sku": "D2-Negro-14×20+4-4600",
  "nombre": "Doypack de color con ventana — Negro 14×20+4 cm",
  "img": IMG+"imp20261130/D2/g01.jpg",
  "desc": "Bolsa doypack de color con ventana transparente para mostrar el producto, cierre zip y base para que se mantenga de pie.",
  "medida": "14 × 20 cm + 4 cm de fuelle de fondo",
  "material": "Laminado MOPP + VMPET (capa metalizada) + CPP, con ventana transparente",
  "color": "Negro",
  "caja": 4600,
  "precio": 870
 },
 {
  "sku": "D3-Transparente-16×24+4-5000",
  "nombre": "Doypack transparente — 16×24+4 cm",
  "img": IMG+"25/b926ad59-1748-49ee-9163-de85c7a23f64.jpg",
  "desc": "Bolsa doypack totalmente transparente con cierre zip y base para que se mantenga de pie. Deja ver todo el producto.",
  "medida": "16 × 24 cm + 4 cm de fuelle de fondo",
  "material": "Laminado transparente PET + CPP",
  "color": "Transparente",
  "caja": 5000,
  "precio": 990
 },
 {
  "sku": "E1-Blanco-15×22+4-8000",
  "nombre": "Bolsa courier — Blanca 15×22+4 cm",
  "img": IMG+"11/d09cac62-f37f-4dda-b201-3667fd82f78b.jpg",
  "desc": "Bolsa courier con cinta adhesiva de cierre, para envíos de tiendas online.",
  "medida": "15 × 22 cm + 4 cm",
  "material": "Polietileno (PE)",
  "color": "Blanco",
  "caja": 8000,
  "precio": 640
 },
 {
  "sku": "X1-Rojo-7×16+1-14000",
  "nombre": "Bolsa para chocolate de sellado trasero — Rojo 7×16+1 cm",
  "img": "/assets/img/bolsa-chocolate.jpg",
  "desc": "Bolsa de sellado trasero para chocolates y barras, roja con diseño dorado de cacao.",
  "medida": "7 × 16 cm + 1 cm",
  "material": "Laminado PET + VMPET (capa metalizada) + CPP",
  "color": "Rojo con diseño dorado",
  "caja": 14000,
  "precio": 1500
 }
];
function soles(n){return 'S/ '+n.toLocaleString('es-PE',{minimumFractionDigits:2,maximumFractionDigits:2})}
function r2(n){return Math.round(n*100)/100}
function unitario(p){return r2(p.precio/p.caja)}
function conIgv(n){return r2(n*(1+IGV))}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
/* carrito: se guarda en el navegador; si no hay almacenamiento, queda en memoria */
var _mem = {};
function leerCarrito(){try{return JSON.parse(localStorage.getItem('sp_carrito')||'{}')}catch(e){return _mem}}
function guardarCarrito(c){_mem=c;try{localStorage.setItem('sp_carrito',JSON.stringify(c))}catch(e){}pintarContador()}
function agregar(sku,cajas){var c=leerCarrito();c[sku]=r2((c[sku]||0)+cajas);guardarCarrito(c)}
function cantidadTotal(c){var t=0;for(var k in c)t+=c[k];return t}
function pintarContador(){var el=document.getElementById('cnt');if(el){var n=cantidadTotal(leerCarrito());el.textContent=n?('('+n+')'):''}}
function buscar(sku){for(var i=0;i<PRODUCTOS.length;i++)if(PRODUCTOS[i].sku===sku)return PRODUCTOS[i];return null}
/* Resumen del pedido: precio estándar por caja; si el pedido completo es solo media caja, precio = caja/2 × 1.05 */
function resumen(c,metodo){
  var lineas=[],sub=0,total=cantidadTotal(c),soloMedia=(total===0.5);
  for(var k in c){var p=buscar(k);if(!p||c[k]<=0)continue;
    var imp=soloMedia?r2(p.precio/2*(1+MEDIA_CAJA_RECARGO)):r2(p.precio*c[k]);
    lineas.push({p:p,cajas:c[k],importe:imp});sub+=imp}
  sub=r2(sub);var rec=metodo==='tarjeta'?r2(sub*TARJETA_RECARGO):0;var base=r2(sub+rec);var igv=r2(base*IGV);
  return {lineas:lineas,soloMedia:soloMedia,subtotal:sub,recargo:rec,base:base,igv:igv,total:r2(base+igv)}
}
document.addEventListener('DOMContentLoaded',pintarContador);

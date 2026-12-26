/* ======== DATOS DEL NEGOCIO ========
   Llena lo que tengas entre comillas. Lo que dejes vacío se sigue viendo como [MARCADOR]. */
/* true = tienda ficticia: no se publica dirección ni horario para Google. Con un negocio real, cámbialo a false */
const MUESTRA = true;
const NEGOCIO = "Hilo Norte";
const DATOS = {
  "WHATSAPP": "",          // 52 + 10 dígitos, sin espacios. Vacío: WhatsApp deja elegir el contacto
  "CALLE Y NÚMERO": "Calle 60 #000",
  "COLONIA": "Centro",
  "CIUDAD": "Mérida",
  "ESTADO": "Yucatán",
  "CP": "",
  "AÑO": "2019",               // año en que abrió la tienda
  "@USUARIO": "",          // usuario de Instagram, con @
  "ZONA DE ENTREGA": "Mérida, dentro del Periférico",
  "COSTO": "$50",             // costo de envío
  "VIGENCIA": "Solo este mes",          // vigencia de la promoción
  "FACEBOOK": "",          // enlace completo (https://…)
  "INSTAGRAM": "",         // enlace completo
  "RESEÑAS": "",           // enlace a tus reseñas de Google
  "MAPA": "Centro, Mérida, Yucatán"               // dirección completa o coordenadas, tal como las buscas en Google Maps
};
/* Horario por día: 0 = domingo … 6 = sábado. Ejemplo: {1:["10:00","20:00"], 0:null}  (null = cerrado) */
const HORARIO = {1:["10:00","20:00"],2:["10:00","20:00"],3:["10:00","20:00"],4:["10:00","20:00"],5:["10:00","20:00"],6:["10:00","20:00"],0:["11:00","16:00"]};
/* Promoción: la segunda pieza de esta prenda a mitad de precio. Vacío = sin promoción */
const PROMO = "playera-basica-cuello-redondo";

/* ======== Categorías ======== */
const CATS = [
  {n:"Playeras",ic:"playera",f:"playeras"},
  {n:"Blusas",ic:"blusa",f:"blusas"},
  {n:"Vestidos",ic:"vestido",f:"vestidos"},
  {n:"Mezclilla",ic:"pantalon",f:"mezclilla"},
  {n:"Sudaderas",ic:"sudadera",f:"sudaderas"},
  {n:"Chamarras",ic:"chamarra",f:"chamarras"},
  {n:"Faldas y shorts",ic:"falda",f:"faldas-y-shorts"},
  {n:"Niños",ic:"ninos",f:"ninos"},
  {n:"Accesorios",ic:"bolsa",f:"accesorios"},
  {n:"Calzado",ic:"tenis",f:"calzado"}
];


/* ======== Catálogo (ficticio) ======== 
   n=nombre, c=categoría, g=para quién, f=foto (img/productos/f.webp o .jpg),
   v=[talla, precio], a=precio anterior, t=1 más pedido, nu=1 nuevo */
const T = (p,ts="CH,M,G,XG",extra={}) => ts.split(",").map(t=>[t,p+(extra[t]||0)]);
const P = [
 {n:"Playera básica cuello redondo",c:"Playeras",g:"Unisex",v:T(149,"CH,M,G,XG",{XG:20}),t:1},
 {n:"Playera oversize lisa",c:"Playeras",g:"Unisex",v:T(229),t:1},
 {n:"Playera estampada retro",c:"Playeras",g:"Caballero",v:T(259),nu:1},
 {n:"Playera tipo polo piqué",c:"Playeras",g:"Caballero",v:T(329)},
 {n:"Playera manga larga rib",c:"Playeras",g:"Dama",v:T(199,"CH,M,G")},
 {n:"Blusa de lino con botones",c:"Blusas",g:"Dama",v:T(389,"CH,M,G"),t:1},
 {n:"Blusa off shoulder",c:"Blusas",g:"Dama",v:T(279,"CH,M,G"),nu:1},
 {n:"Top de tirantes acanalado",c:"Blusas",g:"Dama",v:T(169,"CH,M,G")},
 {n:"Camisa de mezclilla",c:"Blusas",g:"Dama",v:T(449,"CH,M,G,XG")},
 {n:"Vestido midi floral",c:"Vestidos",g:"Dama",v:T(549,"CH,M,G"),t:1,a:649},
 {n:"Vestido camisero de lino",c:"Vestidos",g:"Dama",v:T(599,"CH,M,G")},
 {n:"Vestido corto de punto",c:"Vestidos",g:"Dama",v:T(429,"CH,M,G"),nu:1},
 {n:"Vestido largo de tirantes",c:"Vestidos",g:"Dama",v:T(619,"CH,M,G,XG")},
 {n:"Jeans mom fit",c:"Mezclilla",g:"Dama",v:T(499,"26,28,30,32,34"),t:1},
 {n:"Jeans wide leg",c:"Mezclilla",g:"Dama",v:T(549,"26,28,30,32,34"),nu:1},
 {n:"Jeans slim caballero",c:"Mezclilla",g:"Caballero",v:T(529,"28,30,32,34,36,38"),t:1},
 {n:"Jeans recto clásico",c:"Mezclilla",g:"Caballero",v:T(499,"30,32,34,36,38,40",{"38":30,"40":30})},
 {n:"Sudadera con capucha básica",c:"Sudaderas",g:"Unisex",v:T(449,"CH,M,G,XG",{XG:30}),t:1},
 {n:"Sudadera cuello redondo",c:"Sudaderas",g:"Unisex",v:T(399)},
 {n:"Sudadera crop",c:"Sudaderas",g:"Dama",v:T(379,"CH,M,G"),nu:1},
 {n:"Pants jogger de felpa",c:"Sudaderas",g:"Unisex",v:T(359)},
 {n:"Chamarra de mezclilla",c:"Chamarras",g:"Unisex",v:T(749),t:1},
 {n:"Chamarra rompevientos",c:"Chamarras",g:"Caballero",v:T(649)},
 {n:"Chaleco acolchado",c:"Chamarras",g:"Unisex",v:T(599),a:699},
 {n:"Saco de punto largo",c:"Chamarras",g:"Dama",v:T(529,"CH,M,G")},
 {n:"Falda midi plisada",c:"Faldas y shorts",g:"Dama",v:T(399,"CH,M,G")},
 {n:"Falda midi degradada",c:"Faldas y shorts",g:"Dama",v:T(419,"CH,M,G"),nu:1},
 {n:"Short de mezclilla",c:"Faldas y shorts",g:"Dama",v:T(329,"26,28,30,32")},
 {n:"Conjunto playera y short niño",c:"Niños",g:"Niños",v:T(299,"4,6,8,10,12"),t:1},
 {n:"Vestido de algodón niña",c:"Niños",g:"Niños",v:T(279,"4,6,8,10,12")},
 {n:"Sudadera infantil con capucha",c:"Niños",g:"Niños",v:T(329,"4,6,8,10,12")},
 {n:"Vestido a cuadros niña",c:"Niños",g:"Niños",v:T(289,"4,6,8,10,12")},
 {n:"Gorra de gabardina",c:"Accesorios",g:"Unisex",v:[["Única",189]]},
 {n:"Bolsa tote de lona",c:"Accesorios",g:"Dama",v:[["Única",229]],t:1},
 {n:"Cinturón de piel",c:"Accesorios",g:"Unisex",v:T(279,"85,90,95,100")},
 {n:"Calcetines pack 3 pares",c:"Accesorios",g:"Unisex",v:[["Chico",129],["Mediano",129],["Grande",139]]},
 {n:"Tenis blancos clásicos",c:"Calzado",g:"Unisex",v:T(699,"23,24,25,26,27,28")},
 {n:"Flats de punta",c:"Calzado",g:"Dama",v:T(449,"22,23,24,25,26")},
 {n:"Sandalias de piso",c:"Calzado",g:"Dama",v:T(349,"22,23,24,25,26"),nu:1},
 {n:"Botines de piel sintética",c:"Calzado",g:"Dama",v:T(799,"22,23,24,25,26")}
];

/* Código de la tienda. Los datos del negocio y el catálogo están en js/datos.js */

/* ======== Íconos de ropa (se muestran cuando falta la foto) ======== */
const IC = {
  playera:'<path d="M22 14l14-8c2 6 6 9 12 9s10-3 12-9l14 8 14 18-14 8-6-6v52H34V34l-6 6-14-8z"/>',
  blusa:'<path d="M30 10l10-4c2 7 4 10 8 10s6-3 8-10l10 4 10 26-10 4v50H30V40l-10-4z"/><path d="M48 16v20"/>',
  vestido:'<path d="M38 6h20l-2 16 8 10-6 4 16 54H22l16-54-6-4 8-10z"/>',
  pantalon:'<path d="M28 8h40l6 82H56l-8-56-8 56H22z"/><path d="M28 18h40"/>',
  sudadera:'<path d="M34 12c4-6 24-6 28 0l20 14 6 40-12 2-4-28v50H32V40l-4 28-12-2 6-40z"/><path d="M40 12c2 10 14 10 16 0M38 70h20"/>',
  chamarra:'<path d="M34 8l14 6 14-6 22 16 4 46-12 2-4-30v48H32V42l-4 30-12-2 4-46z"/><path d="M48 14v76"/>',
  falda:'<path d="M32 14h32l18 70H14z"/><path d="M32 24h32"/>',
  short:'<path d="M24 20h48l6 48H54l-6-24-6 24H18z"/><path d="M24 30h48"/>',
  ninos:'<path d="M30 22l10-6c2 4 5 6 8 6s6-2 8-6l10 6 10 14-10 6-4-4v38H34V38l-4 4-10-6z"/><circle cx="48" cy="56" r="6"/>',
  gorra:'<path d="M18 60c0-20 12-34 30-34s30 14 30 34z"/><path d="M48 60h40c0 6-6 8-16 8H48"/><path d="M48 26v-4"/>',
  bolsa:'<path d="M20 34h56l-6 54H26z"/><path d="M34 34v-6a14 14 0 0 1 28 0v6"/>',
  tenis:'<path d="M10 70l4-28c8 0 14 4 20 4l8-10 12 12c8 4 22 6 30 10 4 2 4 12 0 12z"/><path d="M10 78h68"/>',
  gancho:'<path d="M48 22a8 8 0 1 1 8 8c-3 0-8 2-8 6v4L12 62c-3 2-2 6 2 6h68c4 0 5-4 2-6L48 40"/>',
  tienda:'<path d="M14 40l6-24h56l6 24"/><path d="M14 40c0 6 6 8 11 8s11-2 11-8c0 6 6 8 12 8s12-2 12-8c0 6 6 8 11 8s11-2 11-8"/><path d="M20 48v38h56V48M40 86V64h16v22"/>'
};
const svgIc = k => `<svg viewBox="0 0 96 96" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${IC[k]||IC.gancho}</svg>`;

const icDe = c => (CATS.find(x=>x.n===c)||{}).ic;

const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
P.forEach((p,i)=>{p.id=i;p.f=p.f||slug(p.n);p.min=Math.min(...p.v.map(x=>x[1]));});

/* ======== Utilidades ======== */
const $ = (s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const dinero = n => "$" + n.toLocaleString("es-MX");
const esc = s => String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const wa = txt => `https://wa.me/${DATOS.WHATSAPP}?text=${encodeURIComponent(txt)}`;
$$(".js-wa").forEach(a=>a.href=wa(`Hola ${NEGOCIO}, quiero información.`));

/* ======== Cambia los [MARCADORES] por los datos que ya estén llenos ======== */
const llenar = t => t.replace(/\[([^\]]+)\]/g,(m,k)=>DATOS[k]||m);
(function(){
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:n=>/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)?2:1});
  while(w.nextNode()){const n=w.currentNode; if(n.data.includes("[")) n.data=llenar(n.data);}
  $$(".mk").forEach(m=>{if(!/\[/.test(m.textContent)) m.className="";});
  $$('meta[content*="["]').forEach(m=>m.content=llenar(m.content));
  $$("[data-red]").forEach(a=>{const u=DATOS[a.dataset.red]; if(u) a.href=u; else if(!a.classList.contains("btn")) a.textContent+=` [${a.dataset.red}]`; else a.textContent="[ENLACE A RESEÑAS DE GOOGLE]";});
  if(DATOS.MAPA) $(".js-llegar").hidden=false, $(".js-llegar").href="https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(DATOS.MAPA);

  /* Datos para Google: solo se publica lo que es real */
  const s=$("#ld-negocio"), ld=JSON.parse(s.textContent), dir={streetAddress:"CALLE Y NÚMERO",addressLocality:"CIUDAD",addressRegion:"ESTADO",postalCode:"CP"};
  for(const k in dir) if(DATOS[dir[k]]) ld.address[k]=DATOS[dir[k]];
  if(DATOS.WHATSAPP) ld.telephone="+"+DATOS.WHATSAPP;
  const redes=[DATOS.FACEBOOK,DATOS.INSTAGRAM].filter(Boolean); if(redes.length) ld.sameAs=redes;
  const D=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  if(HORARIO) ld.openingHoursSpecification=D.map((d,i)=>HORARIO[i]&&{"@type":"OpeningHoursSpecification",dayOfWeek:d,opens:HORARIO[i][0],closes:HORARIO[i][1]}).filter(Boolean);
  if(MUESTRA) s.remove(); else s.textContent=JSON.stringify(ld);

  /* Horario: tabla, día de hoy y si está abierto */
  const hoy=new Date(), dia=hoy.getDay();
  $(`.js-horario tr[data-d="${dia}"]`).classList.add("hoy");
  if(!HORARIO) return;
  const tx=h=>h?`${h[0]} a ${h[1]}`:"Cerrado", min=t=>{const[a,b]=t.split(":");return a*60+ +b;};
  $$(".js-horario tr").forEach(r=>r.lastElementChild.textContent=tx(HORARIO[r.dataset.d]));
  const h=HORARIO[dia], m=hoy.getHours()*60+hoy.getMinutes();
  $(".js-abierto").textContent=!h?"Hoy cerrado":m>=min(h[0])&&m<min(h[1])?`Abierto hoy hasta las ${h[1]}`:`Hoy de ${tx(h)}`;
  $(".js-horario-pie").textContent="Hoy: "+tx(h);
})();

/* Foto: prueba .webp, luego .jpg, y si no hay, muestra ícono */
const hueco = (ic,txt) => `<div class="falta">${svgIc(ic)}<span>${esc(txt)}</span></div>`;
function foto(el, ruta, alt, ic){
  if($("img",el)) return;
  const img = new Image();
  img.alt = alt; img.loading="lazy"; img.decoding="async";
  let paso = 0;
  img.onerror = () => {
    if(paso++===0){ img.src = `img/${ruta}.jpg`; return; }
    img.remove();
    el.insertAdjacentHTML("beforeend",hueco(ic,alt));
  };
  img.src = `img/${ruta}.webp`;
  el.appendChild(img);
}
$$("[data-foto]").forEach(el=>foto(el, el.dataset.foto, el.dataset.alt, el.dataset.ic));
$$("[data-falta]").forEach(el=>el.insertAdjacentHTML("beforeend",hueco(el.dataset.ic,el.dataset.falta)));

/* ======== Tallas ======== */
const tipoTalla = p => p.c==="Calzado"?"Calzado":p.c==="Niños"?"Niños":p.c==="Accesorios"?"":/^\d/.test(p.v[0][0])?"Pantalón y short":"Ropa";
const varia = p => new Set(p.v.map(x=>x[1])).size>1;
const nomTalla = t => t==="Única"?"Talla única":t;
const precioDe = p => (varia(p)?"Desde ":"")+dinero(p.min);

/* ======== Tarjeta de producto ======== */
const vistos = new Set();
function tarjeta(p){
  const d = document.createElement("article"), id=`t${p.id}-${tarjeta.k++}`, sola=p.v.length===1;
  d.className = "prod rv";
  const pre = st.talla&&st.talla.split("|")[0]===tipoTalla(p) ? p.v.findIndex(x=>x[0]===st.talla.split("|")[1]) : sola?0:-1;
  d.innerHTML = `
    <a class="ph js-ver" data-f="${p.f}" href="#tienda?p=${p.f}" tabindex="-1" aria-hidden="true">${p.t?'<span class="etq">Más pedido</span>':p.nu?'<span class="etq nuevo">Nuevo</span>':""}</a>
    <div class="cuerpo">
      <span class="cat-n">${esc(p.c)}${p.g===p.c?"":" · "+esc(p.g)}</span>
      <h3><a class="js-ver" data-f="${p.f}" href="#tienda?p=${p.f}">${esc(p.n)}</a></h3>
      <div class="precio"><span class="js-pr">${precioDe(p)}</span>${p.a?` <s><span class="sr">Antes </span>${dinero(p.a)}</s>`:""}</div>
      <div class="ctrl">
        <label class="sr" for="${id}">Talla de ${esc(p.n)}</label>
        <select id="${id}">${sola?"":'<option value="">Elige tu talla</option>'}${p.v.map(([t,pr],i)=>`<option value="${i}"${i===pre?" selected":""}>${esc(nomTalla(t))}${varia(p)?" · "+dinero(pr):""}</option>`).join("")}</select>
        <button class="agregar" type="button" aria-label="Agregar ${esc(p.n)}">Agregar</button>
      </div>
    </div>`;
  foto($(".ph",d), "productos/"+p.f, p.n, icDe(p.c));
  const sel=$("select",d), btn=$(".agregar",d);
  const precio=()=>{$(".js-pr",d).textContent=sel.value===""?precioDe(p):dinero(p.v[sel.value][1]);};
  sel.onchange=()=>{precio();sel.classList.remove("mal");sel.removeAttribute("aria-invalid");};
  precio();
  btn.onclick=()=>{
    if(sel.value===""){sel.classList.add("mal");sel.setAttribute("aria-invalid","true");sel.focus();aviso("Elige tu talla para agregarla");return;}
    agregar(p,p.v[sel.value][0],1);
    aviso(`${p.n} (${nomTalla(p.v[sel.value][0])}) en tu carrito`,true);
    btn.textContent="Agregado"; btn.classList.add("ok");
    setTimeout(()=>{btn.textContent="Agregar";btn.classList.remove("ok")},1400);
  };
  return d;
}
tarjeta.k=0;

/* ======== Tienda: estado ======== */
const st = {cat:"",pub:"",talla:"",q:"",orden:"",ver:12};

/* ======== Inicio: categorías y más pedidos ======== */
const cuenta = c => P.filter(p=>p.c===c).length;
$(".js-cats").innerHTML = CATS.map(c=>`<a class="cat rv" href="#tienda?cat=${encodeURIComponent(c.n)}"><div class="ph"></div><b>${c.n}</b><small>${cuenta(c.n)} modelos</small></a>`).join("");
$$(".js-cats .cat").forEach((a,i)=>foto($(".ph",a),"categorias/"+CATS[i].f,"",CATS[i].ic));
P.filter(p=>p.t).slice(0,8).forEach(p=>$(".js-top").appendChild(tarjeta(p)));

/* ======== Tienda ======== */
const filtros = $(".js-filtros");
filtros.innerHTML = ['Todo',...CATS.map(c=>c.n)].map(c=>`<button type="button" data-c="${c==='Todo'?'':esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("");
const hashTienda=()=>history.replaceState(null,"",st.cat?`#tienda?cat=${encodeURIComponent(st.cat)}`:"#tienda");
filtros.onclick = e=>{const b=e.target.closest("button"); if(!b)return; st.cat=b.dataset.c; st.ver=12; pintar(); hashTienda();};
$(".js-talla").insertAdjacentHTML("beforeend",["Ropa","Pantalón y short","Calzado","Niños"].map(g=>{
  const t=[...new Set(P.filter(p=>tipoTalla(p)===g).flatMap(p=>p.v.map(x=>x[0])))]; if(g!=="Ropa") t.sort((a,b)=>a-b);
  return `<optgroup label="${g}">${t.map(x=>`<option value="${g}|${esc(x)}">${g==="Ropa"?"":g.split(" ")[0]+" "}${esc(x)}</option>`).join("")}</optgroup>`;}).join(""));
$(".js-buscar").oninput = e=>{st.q=e.target.value; st.ver=12; pintar();};
$(".js-pub").onchange = e=>{st.pub=e.target.value; st.ver=12; pintar();};
$(".js-talla").onchange = e=>{st.talla=e.target.value; st.ver=12; pintar();};
$(".js-orden").onchange = e=>{st.orden=e.target.value; pintar();};
$(".js-mas").onclick = ()=>{const n=$(".js-grid").children.length; st.ver+=12; pintar(true); $$(".js-grid h3 a")[n]?.focus({preventScroll:true});};
function limpiar(){
  Object.assign(st,{cat:"",pub:"",talla:"",q:"",ver:12});
  $(".js-buscar").value=$(".js-pub").value=$(".js-talla").value="";
  pintar(); hashTienda();
}
$(".js-limpiar").onclick=()=>{limpiar();$(".js-buscar").focus({preventScroll:true});};
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function lista(){
  const q = norm(st.q).split(/\s+/).filter(Boolean).map(x=>x.length>3?x.replace(/s$/,""):x), [tt,tv]=st.talla.split("|");
  let r = P.filter(p=>(!st.cat||p.c===st.cat)
    &&(!st.pub||p.g===st.pub||(p.g==="Unisex"&&/Dama|Caballero/.test(st.pub)))
    &&(!st.talla||(tipoTalla(p)===tt&&p.v.some(x=>x[0]===tv)))
    &&q.every(x=>norm(p.n+" "+p.c+" "+p.g).includes(x)));
  if(st.orden==="asc") r.sort((a,b)=>a.min-b.min);
  else if(st.orden==="desc") r.sort((a,b)=>b.min-a.min);
  else if(st.orden==="az") r.sort((a,b)=>a.n.localeCompare(b.n,"es"));
  else r.sort((a,b)=>(b.t||0)-(a.t||0)||a.id-b.id);
  return r;
}
function pintar(soloMas){
  $$("button",filtros).forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===st.cat));
  const r = lista(), g=$(".js-grid");
  const desde = soloMas ? g.children.length : 0;
  if(!soloMas) g.innerHTML="";
  if(!r.length){
    g.innerHTML=`<div class="vacio" style="grid-column:1/-1"><h2 class="h3">No encontramos esa prenda</h2><p>Prueba con otra palabra o quita los filtros. También te ayudamos a buscarla.</p><p style="margin-top:18px;display:flex;flex-wrap:wrap;gap:12px;justify-content:center"><button class="btn btn-pri" type="button">Ver todo</button><a class="btn" target="_blank" rel="noopener">Preguntar por WhatsApp</a></p></div>`;
    $("button",g).onclick=limpiar; $("a",g).href=wa(`Hola ${NEGOCIO}, busco: ${st.q.trim()||"una prenda que no vi en la página"}`);
  }
  const nuevos=[];
  r.slice(desde,st.ver).forEach(p=>{const t=tarjeta(p); if(vistos.has(p.id)) t.classList.add("in","fin"); vistos.add(p.id); g.appendChild(t); nuevos.push(t);});
  $(".js-res").textContent = r.length ? `${Math.min(st.ver,r.length)} de ${r.length} ${r.length===1?"prenda":"prendas"}` : "Sin resultados";
  $(".js-limpiar").hidden = !(st.cat||st.pub||st.talla||st.q);
  $(".js-mas").hidden = st.ver>=r.length;
  revelar(nuevos);
}

/* ======== Carrito ======== */
const CLAVE="hilonorte-carrito";
const prenda = f => P.find(p=>p.f===f), precioTalla = it => prenda(it.f).v.find(x=>x[0]===it.t)[1];
let carro = [];
try{carro = JSON.parse(localStorage.getItem(CLAVE))||[]}catch(e){carro=[]}
if(!Array.isArray(carro)) carro=[];
/* los carritos guardados con la versión anterior usaban números */
carro = carro.map(it=>it&&it.f===undefined&&P[it.id]&&P[it.id].v[it.t]?{f:P[it.id].f,t:P[it.id].v[it.t][0],q:it.q}:it)
  .filter(it=>it&&prenda(it.f)&&prenda(it.f).v.some(x=>x[0]===it.t)&&it.q>0);
const guardar=()=>{try{localStorage.setItem(CLAVE,JSON.stringify(carro))}catch(e){}};
function aviso(t,ver){const a=$(".js-aviso");$("span",a).textContent=t;$("button",a).hidden=!ver;a.classList.add("on");clearTimeout(aviso.t);aviso.t=setTimeout(()=>a.classList.remove("on"),ver?4000:2400);}
$(".js-aviso button").onclick=()=>{$(".js-aviso").classList.remove("on");abrir();};
function agregar(p,t,q){
  const it=carro.find(x=>x.f===p.f&&x.t===t);
  if(it) it.q=Math.min(99,it.q+q); else carro.push({f:p.f,t,q});
  guardar(); pintarCarro();
}
function sumas(){
  const sub=carro.reduce((s,x)=>s+x.q*precioTalla(x),0);
  const pz=carro.filter(x=>x.f===PROMO).flatMap(x=>Array(x.q).fill(precioTalla(x))).sort((a,b)=>b-a);
  const desc=Math.ceil(pz.reduce((s,x,i)=>i%2?s+x/2:s,0));
  return {n:carro.reduce((s,x)=>s+x.q,0),desc,tot:sub-desc};
}
function pintarCarro(){
  const {n,desc,tot}=sumas(), c=$(".js-cuenta");
  if(+c.textContent!==n&&n){c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');} c.textContent=n; c.hidden=!n;
  $(".js-abrir").setAttribute("aria-label",n?`Abrir carrito, ${n} ${n===1?"prenda":"prendas"}`:"Abrir carrito");
  $(".js-total").textContent=dinero(tot);
  $(".js-desc").hidden=!desc; $(".js-desc b").textContent="−"+dinero(desc);
  $(".js-pie").hidden=!carro.length;
  const box=$(".js-items");
  if(!carro.length){box.innerHTML=`<div class="vacio"><h3>Tu carrito está vacío</h3><p>Agrega prendas desde la tienda.</p><p style="margin-top:14px"><a class="btn btn-pri js-ir" href="#tienda">Ir a la tienda</a></p></div>`;return;}
  box.innerHTML="";
  carro.forEach((it,i)=>{
    const p=prenda(it.f), pr=precioTalla(it);
    const d=document.createElement("div"); d.className="item";
    d.innerHTML=`<div class="ph"></div><div><b>${esc(p.n)}</b><small>${it.t==="Única"?"Talla única":"Talla "+esc(it.t)} · ${dinero(pr)}</small><br><button class="quitar" type="button" aria-label="Quitar ${esc(p.n)}">Quitar</button></div>
      <div class="cant"><button type="button" aria-label="Quitar uno">−</button><input type="number" min="1" max="99" value="${it.q}" inputmode="numeric" aria-label="Cantidad de ${esc(p.n)}"><button type="button" aria-label="Agregar uno">+</button></div>`;
    foto($(".ph",d),"productos/"+p.f,"",icDe(p.c));
    const inp=$("input",d),[m,M]=$$(".cant button",d);
    /* al repintar, el foco se queda en el mismo control */
    const set=(v,k)=>{it.q=Math.max(1,Math.min(99,Math.floor(v)||1));guardar();pintarCarro();$$(".item",box)[i]?.querySelectorAll(".cant>*")[k]?.focus();};
    m.onclick=()=>it.q>1?set(it.q-1,0):quitar(i); M.onclick=()=>set(it.q+1,2); inp.onchange=()=>set(+inp.value,1);
    $(".quitar",d).onclick=()=>quitar(i);
    box.appendChild(d);
  });
}
function quitar(i){carro.splice(i,1);guardar();pintarCarro();$(".js-cerrar").focus();}
$(".js-vaciar").onclick=()=>{const antes=carro;carro=[];guardar();pintarCarro();$(".js-cerrar").focus();
  const a=$(".js-aviso"),b=$("button",a);aviso("Carrito vacío",true);b.textContent="Deshacer";const ver=b.onclick;
  const fin=()=>{b.textContent="Ver carrito";b.onclick=ver;};
  b.onclick=()=>{carro=antes;guardar();pintarCarro();a.classList.remove("on");clearTimeout(t);fin();};
  const t=setTimeout(fin,4200);};
let ultimoFoco=null;
const FONDO=()=>$$("body>header,body>main,body>footer,body>nav,body>.aviso-top");
function abrir(){$('.js-aviso').classList.remove('on');ultimoFoco=document.activeElement;const c=$(".js-cajon");c.inert=false;c.classList.add("on");$(".js-velo").classList.add("on");FONDO().forEach(x=>x.inert=true);document.body.style.overflow="hidden";setTimeout(()=>$(".js-cerrar").focus(),50);}
function cerrar(){const c=$(".js-cajon");c.classList.remove("on");c.inert=true;$(".js-velo").classList.remove("on");FONDO().forEach(x=>x.inert=false);document.body.style.overflow="";ultimoFoco&&ultimoFoco.focus&&ultimoFoco.focus({preventScroll:true});}
$(".js-abrir").onclick=abrir; $(".js-cerrar").onclick=cerrar; $(".js-velo").onclick=cerrar;
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$(".js-cajon").classList.contains("on"))cerrar();});
$(".js-items").addEventListener("click",e=>{if(e.target.closest(".js-ir"))cerrar();});
$$('input[name="entrega"]').forEach(x=>x.onchange=()=>{$(".js-dir").hidden=!/domicilio/.test($('input[name="entrega"]:checked').value);$(".js-cerr").textContent="";});
$(".js-pie").addEventListener("input",()=>{$(".js-cerr").textContent="";});
$(".js-enviar").onclick=()=>{
  const err=$(".js-cerr"), nom=$(".js-cnom").value.trim(), dir=$(".js-cdir").value.trim();
  const ent=$('input[name="entrega"]:checked').value, envio=/domicilio/.test(ent);
  if(!carro.length) return;
  if(nom.length<2){err.textContent="Escribe tu nombre para apartar el pedido.";$(".js-cnom").focus();return;}
  if(envio&&dir.length<5){err.textContent="Escribe a dónde te lo llevamos.";$(".js-cdir").focus();return;}
  err.textContent="";
  const {desc,tot}=sumas();
  const lineas=carro.map(it=>`• ${it.q} x ${prenda(it.f).n} (${it.t==="Única"?"talla única":"talla "+it.t}): ${dinero(precioTalla(it)*it.q)}`);
  const msg=`Hola ${NEGOCIO}, quiero hacer este pedido:\n\n${lineas.join("\n")}\n${desc?`\nPromoción 2.ª playera básica: −${dinero(desc)}`:""}\nTotal: ${dinero(tot)}${envio?" + envío por confirmar":""}\nEntrega: ${ent}${envio?`\nDirección: ${dir}`:""}\nNombre: ${nom}`;
  window.open(wa(msg),"_blank","noopener");
};

/* ======== Ficha de la prenda (se abre con #…?p=prenda, así se puede compartir) ======== */
const ficha=$(".js-ficha"); let empujada=false, trasCerrar=null;
const conP=f=>{const [h,qs]=(location.hash.slice(1)||"inicio").split("?"),q=new URLSearchParams(qs||"");f?q.set("p",f):q.delete("p");const t=q.toString();return "#"+h+(t?"?"+t:"");};
document.addEventListener("click",e=>{
  const a=e.target.closest(".js-ver"); if(!a||e.ctrlKey||e.metaKey||e.shiftKey) return;
  e.preventDefault();
  if(ficha.open) history.replaceState(null,"",conP(a.dataset.f)); else {history.pushState(null,"",conP(a.dataset.f));empujada=true;}
  ruta();
});
function cerrarFicha(){ if(empujada){empujada=false;history.back();} else {history.replaceState(null,"",conP(""));ruta();} }
ficha.addEventListener("cancel",e=>{e.preventDefault();cerrarFicha();});
ficha.addEventListener("click",e=>{if(e.target===ficha)cerrarFicha();});
function ocultarFicha(){ if(!ficha.open) return; empujada=false; ficha.close(); document.body.style.overflow=""; if(trasCerrar){const f=trasCerrar;trasCerrar=null;f();} }
function mostrarFicha(p){
  const caja=$(".js-ficha-in"), sola=p.v.length===1, pre=st.talla&&st.talla.split("|")[0]===tipoTalla(p)?st.talla.split("|")[1]:"";
  const par=P.filter(x=>x.c===p.c&&x!==p).slice(0,3);
  caja.innerHTML=`<button class="cerrar" type="button" aria-label="Cerrar">×</button><div class="ph"></div>
    <div class="ficha-txt">
      <span class="cat-n">${esc(p.c)}${p.g===p.c?"":" · "+esc(p.g)}</span>
      <h2 id="t-ficha">${esc(p.n)}</h2>
      <div class="precio"><span class="js-pr" aria-live="polite">${precioDe(p)}</span>${p.a?` <s><span class="sr">Antes </span>${dinero(p.a)}</s>`:""}</div>
      ${p.f===PROMO?'<p class="promo-nota">Lleva dos y la segunda te sale a mitad de precio.</p>':""}
      <fieldset class="tallas"><legend>${sola?"Talla":"Elige tu talla"}</legend>${p.v.map(([t],i)=>`<label><input type="radio" name="talla" value="${i}"${sola||t===pre?" checked":""}><span>${esc(t)}</span></label>`).join("")}</fieldset>
      <div class="err" role="alert"></div>
      <div class="compra"><div class="cant"><button type="button" aria-label="Quitar uno">−</button><input type="number" min="1" max="20" value="1" inputmode="numeric" aria-label="Cantidad"><button type="button" aria-label="Agregar uno">+</button></div><button class="btn btn-pri js-add" type="button">Agregar al carrito</button></div>
      <div class="ayudas"><a target="_blank" rel="noopener">¿Dudas con tu talla? Pregúntanos</a><button type="button" class="js-comp">Compartir</button></div>
      ${par.length?`<div class="parec"><h3>También en ${esc(p.c.toLowerCase())}</h3><div class="tres">${par.map(x=>`<a class="js-ver" data-f="${x.f}" href="#tienda?p=${x.f}"><div class="ph"></div>${esc(x.n)}<br>${precioDe(x)}</a>`).join("")}</div></div>`:""}
    </div>`;
  foto($(".ph",caja),"productos/"+p.f,p.n,icDe(p.c));
  $$(".tres .ph",caja).forEach((el,i)=>foto(el,"productos/"+par[i].f,"",icDe(par[i].c)));
  const inp=$(".cant input",caja),[m,M]=$$(".cant button",caja),err=$(".err",caja),sel=()=>$("input[name=talla]:checked",caja);
  const precio=()=>{err.textContent="";const s=sel();if(s)$(".js-pr",caja).textContent=dinero(p.v[s.value][1]);}; precio();
  $(".tallas",caja).onchange=precio;
  const cant=()=>Math.max(1,Math.min(20,Math.floor(+inp.value)||1));
  m.onclick=()=>inp.value=Math.max(1,cant()-1); M.onclick=()=>inp.value=Math.min(20,cant()+1);
  $(".cerrar",caja).onclick=cerrarFicha;
  $(".js-add",caja).onclick=()=>{const s=sel(); if(!s){err.textContent="Elige tu talla para agregarla.";$("input[name=talla]",caja).focus();return;}
    agregar(p,p.v[s.value][0],cant()); trasCerrar=abrir; cerrarFicha();};
  $(".ayudas a",caja).href=wa(`Hola ${NEGOCIO}, tengo una duda sobre la talla de: ${p.n}.`);
  $(".js-comp",caja).onclick=async e=>{const b=e.currentTarget,url=location.href.split("#")[0]+"#tienda?p="+p.f;
    try{ if(navigator.share) await navigator.share({title:`${p.n} · ${NEGOCIO}`,url}); else {await navigator.clipboard.writeText(url);b.textContent="Enlace copiado";} }catch(x){ if(x.name!=="AbortError") b.textContent="No se pudo compartir"; }};
  if(!ficha.open){ficha.showModal();document.body.style.overflow="hidden";}
  ficha.scrollTop=0; document.title=`${p.n} · ${NEGOCIO}`;
}

/* ======== Formulario de contacto ======== */
$(".js-form").addEventListener("submit",e=>{
  e.preventDefault();
  const n=$("#f-nom"),m=$("#f-msg");let ok=true;
  $("#e-nom").textContent=n.value.trim().length<2?(ok=false,"Escribe tu nombre."):"";
  $("#e-msg").textContent=m.value.trim().length<5?(ok=false,"Cuéntanos en qué te ayudamos."):"";
  n.setAttribute("aria-invalid",!!$("#e-nom").textContent); m.setAttribute("aria-invalid",!!$("#e-msg").textContent);
  if(!ok){(n.value.trim().length<2?n:m).focus();return;}
  window.open(wa(`Hola ${NEGOCIO}, soy ${n.value.trim()}.\n${m.value.trim()}`),"_blank","noopener");
});

/* ======== Animaciones de entrada (una sola vez) ======== */
const entra=(el,d)=>{el.style.setProperty("--d",d+"ms");el.classList.add("in");setTimeout(()=>el.classList.add("fin"),d+1600);};
const io = "IntersectionObserver" in window ? new IntersectionObserver(ents=>{
  let k=0;
  ents.forEach(en=>{ if(en.isIntersecting){ entra(en.target,(k++)*110); io.unobserve(en.target);} });
},{rootMargin:"0px 0px -8% 0px",threshold:.08}) : null;
function revelar(els){ els.forEach(el=>{ if(el.classList.contains("in"))return; io?io.observe(el):entra(el,0); }); }
setTimeout(()=>document.documentElement.classList.add("visto"),2800);

/* ======== Pestañas por hash ======== */
const TABS = $$("[data-tab]").map(s=>s.id);
const TITULOS={inicio:llenar("Hilo Norte · Tienda de ropa en [CIUDAD] | Dama, caballero y niños"),tienda:"Tienda: playeras, vestidos, mezclilla y más · Hilo Norte",nosotros:"Nosotros · Hilo Norte","como-pedir":"Cómo pedir por WhatsApp · Hilo Norte",contacto:llenar("Contacto, horario y ubicación en [CIUDAD] · Hilo Norte")};
let tabActual="";
function ruta(){
  const [h,qs] = (location.hash.slice(1)||"inicio").split("?"), q=new URLSearchParams(qs||"");
  const id = TABS.includes(h)?h:"inicio"; let arriba=id!==tabActual;
  if(arriba){
    tabActual=id;
    $$("[data-tab]").forEach(s=>s.classList.toggle("on",s.id===id));
    $$(".nav a, .tabbar a").forEach(a=>a.getAttribute("href")==="#"+id?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
  }
  if(id==="tienda"){
    const c=q.get("cat")||"", cat=CATS.some(x=>x.n===c)?c:"";
    if(cat!==st.cat||!$(".js-grid").children.length){ st.cat=cat; st.ver=12; pintar(); arriba=true; }
    const b=$('button[aria-pressed="true"]',filtros); if(arriba&&b) filtros.scrollLeft=b.offsetLeft-filtros.offsetLeft-20;
  }
  if(id==="contacto"&&DATOS.MAPA&&!$(".js-mapa iframe")) $(".js-mapa").innerHTML=`<iframe title="Mapa de ubicación de ${NEGOCIO}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${encodeURIComponent(DATOS.MAPA)}&z=16&output=embed"></iframe>`;
  if(arriba) window.scrollTo({top:0,behavior:"instant"});
  revelar($$(".rv",$("#"+id)));
  document.title = TITULOS[id];
  const p=prenda(q.get("p")); p?mostrarFicha(p):ocultarFicha();
}
$(".js-saltar").onclick=e=>{e.preventDefault();$("#contenido").focus();};
if('scrollRestoration' in history) history.scrollRestoration='manual';
addEventListener("hashchange",ruta);
pintarCarro();
ruta();
addEventListener("load",()=>setTimeout(()=>window.scrollTo({top:0,behavior:"instant"}),0));

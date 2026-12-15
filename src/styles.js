/**
 * Estilos de Identidad B (contrato presentacion-campus@1).
 * Todo color, tipografía, radio y espacio sale de los tokens --ucjc-* del shell, con su valor de reserva;
 * los tonos intermedios se mezclan desde esos tokens con color-mix(). Sin declaraciones forzadas ni fuente propia.
 */
export const T = {
  ink: 'var(--ucjc-ink, #1a242c)', muted: 'var(--ucjc-muted, #5a6a76)', fog: 'var(--ucjc-fog, #f3f6f4)',
  mist: 'var(--ucjc-mist, #e6ece8)', panel: 'var(--ucjc-panel, #fbfcfb)', brand: 'var(--ucjc-brand, #0b3d4a)',
  bright: 'var(--ucjc-brand-bright, #146b7a)', leaf: 'var(--ucjc-leaf, #2f6f4e)', warn: 'var(--ucjc-warn, #8a3a3a)',
  sans: 'var(--ucjc-font-sans, "Segoe UI", sans-serif)', display: 'var(--ucjc-font-display, Georgia, serif)',
  radius: 'var(--ucjc-radius, 6px)', space: 'var(--ucjc-space, 0.75rem)', spaceLg: 'var(--ucjc-space-lg, 1.25rem)',
  ease: 'var(--ucjc-ease, cubic-bezier(.2, .8, .2, 1))',
};
T.edge = `var(--ucjc-edge, color-mix(in srgb, ${T.brand} 14%, transparent))`;
const a = (t, p) => `color-mix(in srgb, ${t} ${p}%, transparent)`;
const m = (t1, p, t2) => `color-mix(in srgb, ${t1} ${p}%, ${t2})`;
const s = (k) => `calc(${T.space} * ${k})`;
const r = (k) => `calc(${T.radius} * ${k})`;

export const CSS = `
:host {
  display:block; width:100%; min-width:0; contain:inline-size;
  color:${T.ink}; font-family:${T.sans}; font-size:15px; line-height:1.5;
  --bg:${T.fog}; --card:${T.panel}; --texto:${T.ink}; --suave:${T.muted}; --linea:${T.edge};
  --primario:${T.brand}; --primario-2:${T.bright}; --primario-txt:${T.panel};
}
* { box-sizing:border-box; }
[hidden] { display:none; }
button { font:inherit; }
code { font-size:.85em; background:${a(T.brand, 8)}; padding:1px 5px; border-radius:${T.radius}; }

/* ------------------------------------------------------------------ marco a dos columnas */
.marco { container-type:inline-size; container-name:ident; position:relative; overflow:hidden; border-radius:${r(2)};
  background:linear-gradient(150deg, ${T.brand}, ${m(T.brand, 70, T.bright)} 55%, ${m(T.bright, 80, T.leaf)}); padding:${s(2.5)}; }
.marco::before, .marco::after { content:""; position:absolute; border-radius:50%; pointer-events:none; }
.marco::before { width:520px; height:520px; right:-160px; top:-220px; border:1px solid ${a(T.panel, 14)}; box-shadow:0 0 0 60px ${a(T.panel, 4)}, 0 0 0 140px ${a(T.panel, 3)}; }
.marco::after { width:280px; height:280px; left:-90px; bottom:-120px; background:radial-gradient(closest-side, ${a(T.bright, 55)}, transparent); }
.rejilla { position:relative; z-index:1; display:grid; grid-template-columns:minmax(0, 1fr) minmax(300px, 440px); gap:${s(3)}; align-items:center; max-width:1040px; margin:0 auto; }
.lado { color:${T.panel}; padding:${s(1)} 0; min-width:0; }
.lado .sello { display:inline-flex; align-items:center; gap:${s(.6)}; font-size:.72rem; font-weight:700; letter-spacing:.16em; text-transform:uppercase; color:${a(T.panel, 80)}; }
.lado .sello i { display:grid; place-items:center; width:30px; height:30px; border-radius:${T.radius}; background:${a(T.panel, 14)}; border:1px solid ${a(T.panel, 25)}; font-style:normal; }
.lado h1 { margin:${s(1.2)} 0 ${s(.8)}; font-family:${T.display}; font-weight:800; font-size:clamp(2rem, 4vw, 3rem); line-height:1.02; letter-spacing:-.02em; }
.lado h1 em { overflow-wrap:anywhere; font-style:italic; font-weight:500; color:${m(T.bright, 35, T.panel)}; }
.lado h1.largo { font-size:clamp(1.4rem, 2.6vw, 2rem); }
.lado p { margin:0 0 ${s(1.6)}; color:${a(T.panel, 78)}; max-width:38ch; }
.ventajas { list-style:none; margin:0; padding:0; display:grid; gap:${s(.7)}; }
.ventajas li { display:flex; gap:${s(.7)}; align-items:flex-start; font-size:.9rem; color:${a(T.panel, 88)}; }
.ventajas li i { flex:none; width:22px; height:22px; border-radius:50%; display:grid; place-items:center; background:${a(T.panel, 14)}; border:1px solid ${a(T.panel, 28)}; font-style:normal; font-size:.72rem; }

/* ------------------------------------------------------------------ tarjeta */
.tarjeta { background:${T.panel}; border:1px solid ${a(T.panel, 60)}; border-radius:${r(2)}; box-shadow:0 30px 80px -30px ${a(T.ink, 55)}; overflow:hidden; animation:entra .6s ${T.ease} both; }
@keyframes entra { from { opacity:0; transform:translateY(14px) scale(.985); } }
.cabecera { padding:${s(2)} ${s(2.2)} ${s(.6)}; }
.cabecera h2 { margin:0 0 2px; font-family:${T.display}; font-weight:800; font-size:1.7rem; letter-spacing:-.02em; color:${T.brand}; }
.cabecera p { margin:0; color:${T.muted}; font-size:.9rem; }
.marca { display:none; }
.cuerpo { padding:${s(1.2)} ${s(2.2)} ${s(2.2)}; }

/* ------------------------------------------------------------------ inicio rápido */
.rapido { position:relative; display:grid; grid-template-columns:auto 1fr; gap:${s(.4)} ${s(.9)}; align-items:center; padding:${s(1.1)}; margin-bottom:${s(1.4)};
  border:1px solid ${a(T.leaf, 35)}; border-radius:${r(1.5)}; background:${m(T.leaf, 8, T.panel)}; }
.rapido .icono { grid-row:span 2; width:40px; height:40px; border-radius:${T.radius}; display:grid; place-items:center; background:${T.leaf}; color:${T.panel}; font-size:1.1rem; }
.rapido b { font-size:.92rem; color:${m(T.leaf, 80, T.ink)}; }
.rapido small { color:${T.muted}; font-size:.78rem; line-height:1.35; word-break:break-word; }
.rapido .boton { grid-column:1 / -1; margin-top:${s(.6)}; background:${T.leaf}; border-color:${T.leaf}; color:${T.panel}; }
.rapido .boton:hover:not([disabled]) { background:${m(T.leaf, 85, T.ink)}; }
.rapido .cuenta { grid-column:1 / -1; font-size:.72rem; color:${T.muted}; text-align:center; letter-spacing:.02em; }
.rapido .cuenta strong { color:${T.ink}; letter-spacing:.04em; }

/* ------------------------------------------------------------------ pestañas y formularios */
.pestanas { position:relative; display:grid; grid-template-columns:1fr 1fr; gap:2px; padding:3px; background:${T.mist}; border-radius:${r(1.5)}; margin-bottom:${s(1.4)}; }
.pestanas.tres { grid-template-columns:repeat(3, 1fr); }
.pestana { font-weight:600; font-size:.88rem; padding:${s(.65)} ${s(.6)}; border:0; background:transparent; color:${T.muted}; border-radius:${T.radius}; cursor:pointer; transition:background .25s ${T.ease}, color .25s, box-shadow .25s; }
.pestana[aria-selected="true"] { background:${T.panel}; color:${T.brand}; box-shadow:0 1px 4px ${a(T.ink, 14)}; }
.pestana:hover { color:${T.brand}; }
label { display:block; font-weight:600; font-size:.84rem; margin:${s(1.1)} 0 ${s(.45)}; color:${T.ink}; }
.fila-etiqueta { display:flex; align-items:center; justify-content:space-between; gap:${s(.6)}; }
input[type=text], input[type=email], input[type=password] {
  width:100%; font:inherit; color:${T.ink}; background:${T.fog}; border:1px solid ${T.edge}; border-radius:${T.radius};
  padding:${s(.95)} ${s(1.05)}; outline:none; transition:border-color .2s, box-shadow .2s, background .2s;
}
input::placeholder { color:${a(T.muted, 70)}; }
input:focus-visible { background:${T.panel}; border-color:${T.bright}; box-shadow:0 0 0 4px ${a(T.bright, 16)}; }
input[aria-invalid="true"] { border-color:${T.warn}; box-shadow:0 0 0 4px ${a(T.warn, 12)}; }
.campo-clave { position:relative; }
.campo-clave input { padding-right:84px; }
.ojo { position:absolute; right:6px; top:50%; transform:translateY(-50%); font-size:.78rem; font-weight:700; color:${T.bright}; background:transparent; border:0; padding:${s(.45)} ${s(.65)}; border-radius:${T.radius}; cursor:pointer; }
.ojo:hover { background:${T.mist}; }
.boton { width:100%; display:inline-flex; align-items:center; justify-content:center; gap:${s(.7)}; font-weight:600; font-size:.95rem; padding:${s(.95)} ${s(1.3)}; border-radius:${T.radius}; border:1px solid transparent; cursor:pointer; transition:transform .1s, background .2s ${T.ease}, border-color .2s, box-shadow .2s; }
.boton:active { transform:translateY(1px); }
.boton:focus-visible, .pestana:focus-visible, .ojo:focus-visible, .enlace:focus-visible, .camara:focus-visible { outline:2px solid ${T.bright}; outline-offset:2px; }
.boton[disabled] { opacity:.6; cursor:progress; }
.primario { background:${T.brand}; color:${T.panel}; border-color:${T.brand}; margin-top:${s(1.4)}; box-shadow:0 10px 24px -14px ${a(T.brand, 80)}; }
.primario:hover:not([disabled]) { background:${T.bright}; border-color:${T.bright}; }
.secundario { background:${T.panel}; color:${T.ink}; border-color:${T.edge}; }
.secundario:hover:not([disabled]) { border-color:${T.bright}; background:${T.fog}; }
.peligro { background:${m(T.warn, 10, T.panel)}; color:${T.warn}; border-color:${a(T.warn, 30)}; }
.peligro:hover:not([disabled]) { background:${T.warn}; color:${T.panel}; }
.google { position:relative; }
.google svg { color:${T.ink}; }
.chip { display:inline-block; font-size:.68rem; font-weight:700; letter-spacing:.02em; padding:2px ${s(.55)}; border-radius:${T.radius}; background:${m(T.leaf, 12, T.panel)}; color:${T.leaf}; border:1px solid ${a(T.leaf, 30)}; white-space:nowrap; }
.google .chip { position:absolute; right:10px; top:50%; transform:translateY(-50%); }
.separador { display:flex; align-items:center; gap:${T.space}; color:${T.muted}; font-size:.78rem; margin:${s(1.4)} 0 ${s(.2)}; }
.separador::before, .separador::after { content:""; flex:1; height:1px; background:${T.edge}; }
.bienvenida { display:flex; align-items:center; gap:${T.space}; padding:${s(.8)} ${s(1)}; border:1px solid ${T.edge}; border-radius:${r(1.5)}; background:${T.fog}; margin-bottom:${s(1.2)}; }
.bienvenida img { width:44px; height:44px; border-radius:50%; object-fit:cover; }
.bienvenida .txt { flex:1; min-width:0; }
.bienvenida b, .bienvenida small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.bienvenida small { color:${T.muted}; }
.enlace { font-size:.84rem; color:${T.bright}; background:none; border:0; padding:2px 0; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
.mensaje { margin-top:${s(1)}; padding:${s(.75)} ${s(1)}; border-radius:${T.radius}; font-size:.86rem; }
.mensaje.error { background:${m(T.warn, 10, T.panel)}; color:${T.warn}; border:1px solid ${a(T.warn, 25)}; }
.mensaje.ok { background:${m(T.leaf, 10, T.panel)}; color:${T.leaf}; border:1px solid ${a(T.leaf, 25)}; }
.mensaje.aviso { background:${m(T.bright, 8, T.panel)}; color:${T.brand}; border:1px solid ${a(T.bright, 25)}; }
.mensaje:empty { display:none; }
.ayuda { color:${T.muted}; font-size:.78rem; margin:${s(.45)} 0 0; }
.nota { margin:${s(.5)} 0 0; font-size:.74rem; color:${T.muted}; text-align:center; }
.medidor { display:grid; grid-template-columns:repeat(4, 1fr); gap:5px; margin-top:${s(.6)}; }
.medidor i { height:5px; border-radius:${T.radius}; background:${T.mist}; transition:background .25s; }
.medidor[data-p="1"] i:nth-child(-n+1) { background:${T.warn}; }
.medidor[data-p="2"] i:nth-child(-n+2) { background:${m(T.warn, 55, T.leaf)}; }
.medidor[data-p="3"] i:nth-child(-n+3) { background:${m(T.leaf, 70, T.bright)}; }
.medidor[data-p="4"] i:nth-child(-n+4) { background:${T.leaf}; }
.etiqueta-fuerza { display:flex; justify-content:space-between; font-size:.76rem; color:${T.muted}; margin-top:${s(.35)}; }
.recordar { display:flex; align-items:center; gap:${s(.6)}; margin-top:${s(1.1)}; font-size:.86rem; font-weight:500; }
.recordar input { width:17px; height:17px; accent-color:${T.brand}; margin:0; }

/* ------------------------------------------------------------------ perfil */
.perfil-cab { display:flex; align-items:center; gap:${s(1.3)}; margin-bottom:${s(1.3)}; }
.avatar-grande { position:relative; width:84px; height:84px; flex:none; }
.avatar-grande img { width:84px; height:84px; border-radius:50%; object-fit:cover; border:3px solid ${T.panel}; box-shadow:0 0 0 2px ${T.bright}; }
.camara { position:absolute; right:-4px; bottom:-4px; width:32px; height:32px; border-radius:50%; border:2px solid ${T.panel}; background:${T.brand}; color:${T.panel}; cursor:pointer; display:grid; place-items:center; padding:0; transition:background .2s; }
.camara:hover { background:${T.bright}; }
.perfil-cab h3 { margin:0; font-family:${T.display}; font-weight:700; font-size:1.3rem; color:${T.brand}; word-break:break-word; }
.perfil-cab p { margin:2px 0 6px; color:${T.muted}; font-size:.86rem; word-break:break-all; }
.metodos { display:flex; gap:6px; flex-wrap:wrap; }
.metodos .chip { background:${T.fog}; color:${T.muted}; border-color:${T.edge}; }
.lista { list-style:none; margin:0; padding:0; }
.lista li { display:flex; gap:${T.space}; padding:${s(.75)} 0; border-bottom:1px solid ${T.mist}; }
.lista li:last-child { border-bottom:0; }
.punto { width:10px; height:10px; border-radius:50%; background:${T.bright}; margin-top:6px; flex:none; box-shadow:0 0 0 3px ${a(T.bright, 15)}; }
.punto.salida { background:${T.muted}; box-shadow:0 0 0 3px ${a(T.muted, 15)}; }
.punto.cambio { background:${T.leaf}; box-shadow:0 0 0 3px ${a(T.leaf, 15)}; }
.lista b { display:block; font-size:.88rem; }
.lista small { color:${T.muted}; }
.dos { display:grid; gap:${s(.7)}; grid-template-columns:1fr 1fr; margin-top:${s(1.1)}; }
.dos .boton { margin:0; }
.zona { margin-top:${s(1.6)}; padding-top:${s(1.2)}; border-top:1px dashed ${T.edge}; }
.zona h4 { margin:0 0 ${s(.6)}; font-size:.78rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:${T.muted}; }
.demo { background:${m(T.bright, 7, T.panel)}; color:${T.ink}; border:1px solid ${a(T.bright, 22)}; border-radius:${T.radius}; padding:${s(.8)} ${s(1)}; font-size:.82rem; margin-top:${T.space}; }
.cargando { display:inline-block; width:16px; height:16px; border:2.5px solid currentColor; border-right-color:transparent; border-radius:50%; animation:gira .7s linear infinite; }
@keyframes gira { to { transform:rotate(360deg); } }
.solo-lectores { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }

/* ------------------------------------------------------------------ contratos del 09/12 */
.cab-fila { display:flex; justify-content:space-between; align-items:flex-start; gap:${s(.8)}; flex-wrap:wrap; }
.ajustes { display:flex; gap:${s(.4)}; flex-wrap:wrap; }
.seg { display:inline-flex; padding:2px; gap:2px; background:${T.mist}; border-radius:${T.radius}; }
.seg button { display:grid; place-items:center; min-width:34px; min-height:30px; padding:0 ${s(.5)}; border:0; border-radius:calc(${T.radius} - 1px); background:transparent; color:${T.muted}; font-size:.72rem; font-weight:700; letter-spacing:.06em; cursor:pointer; transition:background .2s, color .2s; }
.seg button:hover { color:${T.brand}; }
.seg button[aria-pressed="true"] { background:${T.panel}; color:${T.brand}; box-shadow:0 1px 3px ${a(T.ink, 14)}; }
.seg button:focus-visible { outline:2px solid ${T.bright}; outline-offset:1px; }
.aviso-ucjc { display:flex; align-items:center; gap:${s(.7)}; padding:${s(.75)} ${s(1)}; margin-bottom:${s(1.2)}; border-radius:${T.radius}; font-size:.86rem; line-height:1.35;
  background:${m(T.bright, 8, T.panel)}; color:${T.brand}; border:1px solid ${a(T.bright, 28)}; animation:entra .4s ${T.ease} both; }
.aviso-ucjc svg { flex:none; }
.aviso-ucjc.fuerte { background:${m(T.warn, 9, T.panel)}; color:${m(T.warn, 85, T.ink)}; border-color:${a(T.warn, 30)}; font-weight:600; }
.aviso-ucjc.ok { background:${m(T.leaf, 10, T.panel)}; color:${m(T.leaf, 80, T.ink)}; border-color:${a(T.leaf, 32)}; font-weight:600; }
.aviso-ucjc.pago .pulso { flex:none; width:10px; height:10px; border-radius:50%; background:currentColor; animation:pulso 1.4s infinite; }
@keyframes pulso { 0% { box-shadow:0 0 0 0 ${a(T.warn, 45)}; } 70% { box-shadow:0 0 0 9px ${a(T.warn, 0)}; } 100% { box-shadow:0 0 0 0 ${a(T.warn, 0)}; } }
.visto { display:grid; grid-template-columns:auto 1fr; gap:0 ${s(.6)}; align-items:baseline; margin-top:${s(1)}; padding:${s(.7)} ${s(.9)}; border-radius:${T.radius}; border:1px dashed ${T.edge}; background:${T.fog}; font-size:.84rem; }
.visto .visto-eti { grid-row:span 2; font-size:.64rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:${T.muted}; }
.visto b { color:${T.brand}; overflow-wrap:anywhere; } .visto span:not(.visto-eti) { color:${T.muted}; font-variant-numeric:tabular-nums; }
.visto.en-lado { margin-top:${s(1.6)}; max-width:38ch; background:${a(T.panel, 10)}; border:1px solid ${a(T.panel, 25)}; color:${T.panel}; }
.visto.en-lado .visto-eti { color:${a(T.panel, 70)}; } .visto.en-lado b { color:${T.panel}; } .visto.en-lado span:not(.visto-eti) { color:${a(T.panel, 80)}; }
.chip.pedidos { vertical-align:middle; margin-left:${s(.3)}; background:${m(T.bright, 12, T.panel)}; color:${T.brand}; border-color:${a(T.bright, 30)}; font-family:${T.sans}; }
.pestanas.cuatro { grid-template-columns:repeat(4, 1fr); }
.prefs fieldset { border:0; padding:0; margin:0 0 ${s(1.1)}; }
.prefs legend { font-size:.78rem; font-weight:700; color:${T.ink}; margin-bottom:${s(.45)}; padding:0; }
.opciones { display:grid; grid-template-columns:1fr 1fr; gap:${s(.5)}; }
.opcion { display:flex; align-items:center; gap:${s(.5)}; padding:${s(.7)} ${s(.8)}; border:1px solid ${T.edge}; border-radius:${T.radius}; cursor:pointer; font-size:.88rem; transition:border-color .2s, background .2s; margin:0; }
.opcion:hover { border-color:${T.bright}; }
.opcion:has(input:checked) { border-color:${T.brand}; background:${m(T.bright, 7, T.panel)}; color:${T.brand}; font-weight:600; }
.opcion input { accent-color:${T.brand}; margin:0; }
/* Densidad compacta (preferencias-cambiadas@1) */
:host([data-compacta]) .marco { padding:${s(1.2)}; }
:host([data-compacta]) .rejilla { gap:${s(1.4)}; }
:host([data-compacta]) .cabecera { padding:${s(1.2)} ${s(1.4)} ${s(.4)}; }
:host([data-compacta]) .cuerpo { padding:${s(.8)} ${s(1.4)} ${s(1.4)}; }
:host([data-compacta]) .lado h1 { font-size:clamp(1.6rem, 3vw, 2.2rem); margin:${s(.8)} 0 ${s(.5)}; }
:host([data-compacta]) .ventajas { gap:${s(.35)}; }
:host([data-compacta]) .rapido { padding:${s(.7)}; margin-bottom:${s(.9)}; }
:host([data-compacta]) .pestanas { margin-bottom:${s(.9)}; }

/* ------------------------------------------------------------------ adaptable al hueco */
@container ident (max-width:780px) {
  .rejilla { grid-template-columns:1fr; gap:${s(1.6)}; }
  .lado { text-align:center; } .lado p { margin-left:auto; margin-right:auto; } .ventajas { display:none; }
  .tarjeta { max-width:460px; width:100%; margin:0 auto; }
}
@container ident (max-width:440px) {
  .marco { padding:${s(1)}; } .cuerpo { padding:${s(1)} ${s(1.2)} ${s(1.5)}; } .cabecera { padding:${s(1.4)} ${s(1.2)} ${s(.4)}; }
  .dos { grid-template-columns:1fr; } .pestanas.cuatro { grid-template-columns:repeat(2, 1fr); } .opciones { grid-template-columns:1fr; } .lado h1 { font-size:1.8rem; }
}
/* Movimiento reducido sin forzar: selector más específico, al final. */
.marco.reducido *, .marco.reducido *::before, .marco.reducido *::after { animation:none; transition:none; }
`;

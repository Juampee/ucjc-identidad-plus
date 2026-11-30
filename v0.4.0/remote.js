const t = {
  ink: "var(--ucjc-ink, #1a242c)",
  muted: "var(--ucjc-muted, #5a6a76)",
  fog: "var(--ucjc-fog, #f3f6f4)",
  mist: "var(--ucjc-mist, #e6ece8)",
  panel: "var(--ucjc-panel, #fbfcfb)",
  brand: "var(--ucjc-brand, #0b3d4a)",
  bright: "var(--ucjc-brand-bright, #146b7a)",
  leaf: "var(--ucjc-leaf, #2f6f4e)",
  warn: "var(--ucjc-warn, #8a3a3a)",
  sans: 'var(--ucjc-font-sans, "Segoe UI", sans-serif)',
  display: "var(--ucjc-font-display, Georgia, serif)",
  radius: "var(--ucjc-radius, 6px)",
  space: "var(--ucjc-space, 0.75rem)",
  ease: "var(--ucjc-ease, cubic-bezier(.2, .8, .2, 1))"
};
t.edge = `var(--ucjc-edge, color-mix(in srgb, ${t.brand} 14%, transparent))`;
const d = (a, e) => `color-mix(in srgb, ${a} ${e}%, transparent)`, g = (a, e, i) => `color-mix(in srgb, ${a} ${e}%, ${i})`, n = (a) => `calc(${t.space} * ${a})`, _ = (a) => `calc(${t.radius} * ${a})`, Y = `
:host {
  display:block; width:100%; min-width:0; contain:inline-size;
  color:${t.ink}; font-family:${t.sans}; font-size:15px; line-height:1.5;
  --bg:${t.fog}; --card:${t.panel}; --texto:${t.ink}; --suave:${t.muted}; --linea:${t.edge};
  --primario:${t.brand}; --primario-2:${t.bright}; --primario-txt:${t.panel};
}
* { box-sizing:border-box; }
[hidden] { display:none; }
button { font:inherit; }
code { font-size:.85em; background:${d(t.brand, 8)}; padding:1px 5px; border-radius:${t.radius}; }

/* ------------------------------------------------------------------ marco a dos columnas */
.marco { container-type:inline-size; container-name:ident; position:relative; overflow:hidden; border-radius:${_(2)};
  background:linear-gradient(150deg, ${t.brand}, ${g(t.brand, 70, t.bright)} 55%, ${g(t.bright, 80, t.leaf)}); padding:${n(2.5)}; }
.marco::before, .marco::after { content:""; position:absolute; border-radius:50%; pointer-events:none; }
.marco::before { width:520px; height:520px; right:-160px; top:-220px; border:1px solid ${d(t.panel, 14)}; box-shadow:0 0 0 60px ${d(t.panel, 4)}, 0 0 0 140px ${d(t.panel, 3)}; }
.marco::after { width:280px; height:280px; left:-90px; bottom:-120px; background:radial-gradient(closest-side, ${d(t.bright, 55)}, transparent); }
.rejilla { position:relative; z-index:1; display:grid; grid-template-columns:minmax(0, 1fr) minmax(300px, 440px); gap:${n(3)}; align-items:center; max-width:1040px; margin:0 auto; }
.lado { color:${t.panel}; padding:${n(1)} 0; min-width:0; }
.lado .sello { display:inline-flex; align-items:center; gap:${n(0.6)}; font-size:.72rem; font-weight:700; letter-spacing:.16em; text-transform:uppercase; color:${d(t.panel, 80)}; }
.lado .sello i { display:grid; place-items:center; width:30px; height:30px; border-radius:${t.radius}; background:${d(t.panel, 14)}; border:1px solid ${d(t.panel, 25)}; font-style:normal; }
.lado h1 { margin:${n(1.2)} 0 ${n(0.8)}; font-family:${t.display}; font-weight:800; font-size:clamp(2rem, 4vw, 3rem); line-height:1.02; letter-spacing:-.02em; }
.lado h1 em { overflow-wrap:anywhere; font-style:italic; font-weight:500; color:${g(t.bright, 35, t.panel)}; }
.lado h1.largo { font-size:clamp(1.4rem, 2.6vw, 2rem); }
.lado p { margin:0 0 ${n(1.6)}; color:${d(t.panel, 78)}; max-width:38ch; }
.ventajas { list-style:none; margin:0; padding:0; display:grid; gap:${n(0.7)}; }
.ventajas li { display:flex; gap:${n(0.7)}; align-items:flex-start; font-size:.9rem; color:${d(t.panel, 88)}; }
.ventajas li i { flex:none; width:22px; height:22px; border-radius:50%; display:grid; place-items:center; background:${d(t.panel, 14)}; border:1px solid ${d(t.panel, 28)}; font-style:normal; font-size:.72rem; }

/* ------------------------------------------------------------------ tarjeta */
.tarjeta { background:${t.panel}; border:1px solid ${d(t.panel, 60)}; border-radius:${_(2)}; box-shadow:0 30px 80px -30px ${d(t.ink, 55)}; overflow:hidden; animation:entra .6s ${t.ease} both; }
@keyframes entra { from { opacity:0; transform:translateY(14px) scale(.985); } }
.cabecera { padding:${n(2)} ${n(2.2)} ${n(0.6)}; }
.cabecera h2 { margin:0 0 2px; font-family:${t.display}; font-weight:800; font-size:1.7rem; letter-spacing:-.02em; color:${t.brand}; }
.cabecera p { margin:0; color:${t.muted}; font-size:.9rem; }
.marca { display:none; }
.cuerpo { padding:${n(1.2)} ${n(2.2)} ${n(2.2)}; }

/* ------------------------------------------------------------------ inicio rápido */
.rapido { position:relative; display:grid; grid-template-columns:auto 1fr; gap:${n(0.4)} ${n(0.9)}; align-items:center; padding:${n(1.1)}; margin-bottom:${n(1.4)};
  border:1px solid ${d(t.leaf, 35)}; border-radius:${_(1.5)}; background:${g(t.leaf, 8, t.panel)}; }
.rapido .icono { grid-row:span 2; width:40px; height:40px; border-radius:${t.radius}; display:grid; place-items:center; background:${t.leaf}; color:${t.panel}; font-size:1.1rem; }
.rapido b { font-size:.92rem; color:${g(t.leaf, 80, t.ink)}; }
.rapido small { color:${t.muted}; font-size:.78rem; line-height:1.35; word-break:break-word; }
.rapido .boton { grid-column:1 / -1; margin-top:${n(0.6)}; background:${t.leaf}; border-color:${t.leaf}; color:${t.panel}; }
.rapido .boton:hover:not([disabled]) { background:${g(t.leaf, 85, t.ink)}; }
.rapido .cuenta { grid-column:1 / -1; font-size:.72rem; color:${t.muted}; text-align:center; letter-spacing:.02em; }
.rapido .cuenta strong { color:${t.ink}; letter-spacing:.04em; }

/* ------------------------------------------------------------------ pestañas y formularios */
.pestanas { position:relative; display:grid; grid-template-columns:1fr 1fr; gap:2px; padding:3px; background:${t.mist}; border-radius:${_(1.5)}; margin-bottom:${n(1.4)}; }
.pestanas.tres { grid-template-columns:repeat(3, 1fr); }
.pestana { font-weight:600; font-size:.88rem; padding:${n(0.65)} ${n(0.6)}; border:0; background:transparent; color:${t.muted}; border-radius:${t.radius}; cursor:pointer; transition:background .25s ${t.ease}, color .25s, box-shadow .25s; }
.pestana[aria-selected="true"] { background:${t.panel}; color:${t.brand}; box-shadow:0 1px 4px ${d(t.ink, 14)}; }
.pestana:hover { color:${t.brand}; }
label { display:block; font-weight:600; font-size:.84rem; margin:${n(1.1)} 0 ${n(0.45)}; color:${t.ink}; }
.fila-etiqueta { display:flex; align-items:center; justify-content:space-between; gap:${n(0.6)}; }
input[type=text], input[type=email], input[type=password] {
  width:100%; font:inherit; color:${t.ink}; background:${t.fog}; border:1px solid ${t.edge}; border-radius:${t.radius};
  padding:${n(0.95)} ${n(1.05)}; outline:none; transition:border-color .2s, box-shadow .2s, background .2s;
}
input::placeholder { color:${d(t.muted, 70)}; }
input:focus-visible { background:${t.panel}; border-color:${t.bright}; box-shadow:0 0 0 4px ${d(t.bright, 16)}; }
input[aria-invalid="true"] { border-color:${t.warn}; box-shadow:0 0 0 4px ${d(t.warn, 12)}; }
.campo-clave { position:relative; }
.campo-clave input { padding-right:84px; }
.ojo { position:absolute; right:6px; top:50%; transform:translateY(-50%); font-size:.78rem; font-weight:700; color:${t.bright}; background:transparent; border:0; padding:${n(0.45)} ${n(0.65)}; border-radius:${t.radius}; cursor:pointer; }
.ojo:hover { background:${t.mist}; }
.boton { width:100%; display:inline-flex; align-items:center; justify-content:center; gap:${n(0.7)}; font-weight:600; font-size:.95rem; padding:${n(0.95)} ${n(1.3)}; border-radius:${t.radius}; border:1px solid transparent; cursor:pointer; transition:transform .1s, background .2s ${t.ease}, border-color .2s, box-shadow .2s; }
.boton:active { transform:translateY(1px); }
.boton:focus-visible, .pestana:focus-visible, .ojo:focus-visible, .enlace:focus-visible, .camara:focus-visible { outline:2px solid ${t.bright}; outline-offset:2px; }
.boton[disabled] { opacity:.6; cursor:progress; }
.primario { background:${t.brand}; color:${t.panel}; border-color:${t.brand}; margin-top:${n(1.4)}; box-shadow:0 10px 24px -14px ${d(t.brand, 80)}; }
.primario:hover:not([disabled]) { background:${t.bright}; border-color:${t.bright}; }
.secundario { background:${t.panel}; color:${t.ink}; border-color:${t.edge}; }
.secundario:hover:not([disabled]) { border-color:${t.bright}; background:${t.fog}; }
.peligro { background:${g(t.warn, 10, t.panel)}; color:${t.warn}; border-color:${d(t.warn, 30)}; }
.peligro:hover:not([disabled]) { background:${t.warn}; color:${t.panel}; }
.google { position:relative; }
.google svg { color:${t.ink}; }
.chip { display:inline-block; font-size:.68rem; font-weight:700; letter-spacing:.02em; padding:2px ${n(0.55)}; border-radius:${t.radius}; background:${g(t.leaf, 12, t.panel)}; color:${t.leaf}; border:1px solid ${d(t.leaf, 30)}; white-space:nowrap; }
.google .chip { position:absolute; right:10px; top:50%; transform:translateY(-50%); }
.separador { display:flex; align-items:center; gap:${t.space}; color:${t.muted}; font-size:.78rem; margin:${n(1.4)} 0 ${n(0.2)}; }
.separador::before, .separador::after { content:""; flex:1; height:1px; background:${t.edge}; }
.bienvenida { display:flex; align-items:center; gap:${t.space}; padding:${n(0.8)} ${n(1)}; border:1px solid ${t.edge}; border-radius:${_(1.5)}; background:${t.fog}; margin-bottom:${n(1.2)}; }
.bienvenida img { width:44px; height:44px; border-radius:50%; object-fit:cover; }
.bienvenida .txt { flex:1; min-width:0; }
.bienvenida b, .bienvenida small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.bienvenida small { color:${t.muted}; }
.enlace { font-size:.84rem; color:${t.bright}; background:none; border:0; padding:2px 0; cursor:pointer; text-decoration:underline; text-underline-offset:3px; }
.mensaje { margin-top:${n(1)}; padding:${n(0.75)} ${n(1)}; border-radius:${t.radius}; font-size:.86rem; }
.mensaje.error { background:${g(t.warn, 10, t.panel)}; color:${t.warn}; border:1px solid ${d(t.warn, 25)}; }
.mensaje.ok { background:${g(t.leaf, 10, t.panel)}; color:${t.leaf}; border:1px solid ${d(t.leaf, 25)}; }
.mensaje.aviso { background:${g(t.bright, 8, t.panel)}; color:${t.brand}; border:1px solid ${d(t.bright, 25)}; }
.mensaje:empty { display:none; }
.ayuda { color:${t.muted}; font-size:.78rem; margin:${n(0.45)} 0 0; }
.nota { margin:${n(0.5)} 0 0; font-size:.74rem; color:${t.muted}; text-align:center; }
.medidor { display:grid; grid-template-columns:repeat(4, 1fr); gap:5px; margin-top:${n(0.6)}; }
.medidor i { height:5px; border-radius:${t.radius}; background:${t.mist}; transition:background .25s; }
.medidor[data-p="1"] i:nth-child(-n+1) { background:${t.warn}; }
.medidor[data-p="2"] i:nth-child(-n+2) { background:${g(t.warn, 55, t.leaf)}; }
.medidor[data-p="3"] i:nth-child(-n+3) { background:${g(t.leaf, 70, t.bright)}; }
.medidor[data-p="4"] i:nth-child(-n+4) { background:${t.leaf}; }
.etiqueta-fuerza { display:flex; justify-content:space-between; font-size:.76rem; color:${t.muted}; margin-top:${n(0.35)}; }
.recordar { display:flex; align-items:center; gap:${n(0.6)}; margin-top:${n(1.1)}; font-size:.86rem; font-weight:500; }
.recordar input { width:17px; height:17px; accent-color:${t.brand}; margin:0; }

/* ------------------------------------------------------------------ perfil */
.perfil-cab { display:flex; align-items:center; gap:${n(1.3)}; margin-bottom:${n(1.3)}; }
.avatar-grande { position:relative; width:84px; height:84px; flex:none; }
.avatar-grande img { width:84px; height:84px; border-radius:50%; object-fit:cover; border:3px solid ${t.panel}; box-shadow:0 0 0 2px ${t.bright}; }
.camara { position:absolute; right:-4px; bottom:-4px; width:32px; height:32px; border-radius:50%; border:2px solid ${t.panel}; background:${t.brand}; color:${t.panel}; cursor:pointer; display:grid; place-items:center; padding:0; transition:background .2s; }
.camara:hover { background:${t.bright}; }
.perfil-cab h3 { margin:0; font-family:${t.display}; font-weight:700; font-size:1.3rem; color:${t.brand}; word-break:break-word; }
.perfil-cab p { margin:2px 0 6px; color:${t.muted}; font-size:.86rem; word-break:break-all; }
.metodos { display:flex; gap:6px; flex-wrap:wrap; }
.metodos .chip { background:${t.fog}; color:${t.muted}; border-color:${t.edge}; }
.lista { list-style:none; margin:0; padding:0; }
.lista li { display:flex; gap:${t.space}; padding:${n(0.75)} 0; border-bottom:1px solid ${t.mist}; }
.lista li:last-child { border-bottom:0; }
.punto { width:10px; height:10px; border-radius:50%; background:${t.bright}; margin-top:6px; flex:none; box-shadow:0 0 0 3px ${d(t.bright, 15)}; }
.punto.salida { background:${t.muted}; box-shadow:0 0 0 3px ${d(t.muted, 15)}; }
.punto.cambio { background:${t.leaf}; box-shadow:0 0 0 3px ${d(t.leaf, 15)}; }
.lista b { display:block; font-size:.88rem; }
.lista small { color:${t.muted}; }
.dos { display:grid; gap:${n(0.7)}; grid-template-columns:1fr 1fr; margin-top:${n(1.1)}; }
.dos .boton { margin:0; }
.zona { margin-top:${n(1.6)}; padding-top:${n(1.2)}; border-top:1px dashed ${t.edge}; }
.zona h4 { margin:0 0 ${n(0.6)}; font-size:.78rem; font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:${t.muted}; }
.demo { background:${g(t.bright, 7, t.panel)}; color:${t.ink}; border:1px solid ${d(t.bright, 22)}; border-radius:${t.radius}; padding:${n(0.8)} ${n(1)}; font-size:.82rem; margin-top:${t.space}; }
.cargando { display:inline-block; width:16px; height:16px; border:2.5px solid currentColor; border-right-color:transparent; border-radius:50%; animation:gira .7s linear infinite; }
@keyframes gira { to { transform:rotate(360deg); } }
.solo-lectores { position:absolute; width:1px; height:1px; overflow:hidden; clip:rect(0 0 0 0); white-space:nowrap; }

/* ------------------------------------------------------------------ adaptable al hueco */
@container ident (max-width:780px) {
  .rejilla { grid-template-columns:1fr; gap:${n(1.6)}; }
  .lado { text-align:center; } .lado p { margin-left:auto; margin-right:auto; } .ventajas { display:none; }
  .tarjeta { max-width:460px; width:100%; margin:0 auto; }
}
@container ident (max-width:440px) {
  .marco { padding:${n(1)}; } .cuerpo { padding:${n(1)} ${n(1.2)} ${n(1.5)}; } .cabecera { padding:${n(1.4)} ${n(1.2)} ${n(0.4)}; }
  .dos { grid-template-columns:1fr; } .lado h1 { font-size:1.8rem; }
}
/* Movimiento reducido sin forzar: selector más específico, al final. */
.marco.reducido *, .marco.reducido *::before, .marco.reducido *::after { animation:none; transition:none; }
`, D = "ucjc-identidad:usuarios", b = "ucjc-identidad:sesion", S = "ucjc-identidad:ultimo", I = "ucjc-identidad:intentos", Q = 15e4, X = 5, Z = 5 * 60 * 1e3, ee = 30 * 1e3, te = 7 * 24 * 60 * 60 * 1e3, U = /* @__PURE__ */ new Map();
function v(a, e) {
  try {
    const i = a.getItem(e);
    return i == null ? null : JSON.parse(i);
  } catch {
    return U.has(e) ? U.get(e) : null;
  }
}
function C(a, e, i) {
  try {
    a.setItem(e, JSON.stringify(i));
  } catch {
    U.set(e, i);
  }
}
function f(a, e) {
  try {
    a.removeItem(e);
  } catch {
    U.delete(e);
  }
}
const p = () => globalThis.localStorage, k = () => globalThis.sessionStorage, ae = new TextEncoder();
function R(a) {
  let e = "";
  return a.forEach((i) => e += String.fromCharCode(i)), btoa(e);
}
function oe(a) {
  return Uint8Array.from(atob(a), (e) => e.charCodeAt(0));
}
async function z(a, e) {
  const i = e ? oe(e) : crypto.getRandomValues(new Uint8Array(16)), o = await crypto.subtle.importKey("raw", ae.encode(a), "PBKDF2", !1, ["deriveBits"]), r = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: i, iterations: Q, hash: "SHA-256" },
    o,
    256
  );
  return { salt: R(i), hash: R(new Uint8Array(r)) };
}
function N(a, e) {
  if (a.length !== e.length) return !1;
  let i = 0;
  for (let o = 0; o < a.length; o++) i |= a.charCodeAt(o) ^ e.charCodeAt(o);
  return i === 0;
}
function G(a) {
  return String(a || "").trim().toLowerCase();
}
function M(a) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(G(a));
}
const ie = /* @__PURE__ */ new Set([
  "12345678",
  "password",
  "contraseña",
  "qwertyui",
  "11111111",
  "iloveyou",
  "123456789",
  "abcd1234",
  "password1",
  "admin123",
  "letmein1",
  "ucjc1234"
]);
function L(a) {
  const e = String(a || ""), i = [];
  let o = 0;
  return e.length >= 8 ? o++ : i.push("Usa al menos 8 caracteres"), e.length >= 12 && o++, /[a-z]/.test(e) && /[A-Z]/.test(e) ? o++ : i.push("Mezcla mayúsculas y minúsculas"), /\d/.test(e) && /[^A-Za-z0-9]/.test(e) ? o++ : i.push("Añade un número y un símbolo"), ie.has(e.toLowerCase()) && (o = 0, i.unshift("Es una contraseña demasiado común")), o = Math.min(4, o), { puntos: o, etiqueta: ["Muy débil", "Débil", "Aceptable", "Buena", "Excelente"][e ? o : 0], consejos: i };
}
function q() {
  return "u-" + [...crypto.getRandomValues(new Uint8Array(6))].map((e) => e.toString(16).padStart(2, "0")).join("");
}
function re(a = "") {
  const e = /Edg\//.test(a) ? "Edge" : /Firefox\//.test(a) ? "Firefox" : /Chrome\//.test(a) ? "Chrome" : /Safari\//.test(a) ? "Safari" : "Navegador", i = /Windows/.test(a) ? "Windows" : /Android/.test(a) ? "Android" : /iPhone|iPad/.test(a) ? "iOS" : /Mac OS X/.test(a) ? "macOS" : /Linux/.test(a) ? "Linux" : "desconocido";
  return `${e} en ${i}`;
}
class ne extends Error {
}
const h = (a) => new ne(a);
function $() {
  return v(p(), D) || {};
}
function x(a) {
  C(p(), D, a);
}
function j(a) {
  if (!a) return null;
  const { salt: e, hash: i, ...o } = a;
  return { ...o, tienePassword: !!i };
}
function y(a, e, i) {
  const o = globalThis.navigator ? globalThis.navigator.userAgent : "";
  a.actividad = [{ t: (/* @__PURE__ */ new Date()).toISOString(), evento: e, metodo: i, dispositivo: re(o) }, ...a.actividad || []].slice(0, 20);
}
function V(a) {
  const e = v(p(), I) || {}, i = Date.now(), o = (e[a] || []).filter((r) => i - r < Z);
  return { todos: e, lista: o, ahora: i };
}
function se(a) {
  const { lista: e, ahora: i } = V(a);
  if (e.length < X) return 0;
  const o = e[e.length - 1] + ee;
  return Math.max(0, Math.ceil((o - i) / 1e3));
}
function le(a) {
  const { todos: e, lista: i, ahora: o } = V(a);
  e[a] = [...i, o], C(p(), I, e);
}
function B(a) {
  const e = v(p(), I) || {};
  delete e[a], C(p(), I, e);
}
function O(a, e, i) {
  const o = { userId: a.id, metodo: e, inicio: (/* @__PURE__ */ new Date()).toISOString(), recordar: !!i };
  f(p(), b), f(k(), b), C(i ? p() : k(), b, o), C(p(), S, {
    metodo: e,
    email: a.email,
    nombre: a.nombre,
    foto: a.foto || null
  });
}
const A = Object.freeze({
  nombre: "IDENTIDADBMEJORQUEIDENTIDADA",
  email: "identidadb@pruebas.ucjc.edu",
  password: "IdentidadB-Pruebas1!"
}), u = {
  /** Inicio rápido: crea la cuenta de pruebas si no existe y abre sesión sin pedir datos. */
  async iniciarRapido(a = !0) {
    const e = A.email, i = $();
    let o = i[e];
    if (!o || !o.hash) {
      const { salt: r, hash: s } = await z(A.password);
      o = {
        id: o ? o.id : q(),
        email: e,
        nombre: A.nombre,
        foto: o && o.foto || null,
        metodos: ["password"],
        salt: r,
        hash: s,
        creado: o ? o.creado : (/* @__PURE__ */ new Date()).toISOString(),
        actividad: o ? o.actividad || [] : [],
        cuentaPruebas: !0
      }, o.actividad.length || y(o, "registro", "password");
    }
    return B(e), y(o, "inicio de sesión", "password"), x({ ...i, [e]: o }), O(o, "password", a), j(o);
  },
  async registrar({ nombre: a, email: e, password: i, recordar: o = !0 }) {
    if (a = String(a || "").trim(), e = G(e), a.length < 2) throw h("Escribe tu nombre (mínimo 2 caracteres).");
    if (!M(e)) throw h("Escribe un correo válido.");
    if (L(i).puntos < 2 || String(i).length < 8)
      throw h("La contraseña es demasiado débil: usa al menos 8 caracteres y mezcla tipos.");
    const r = $();
    if (r[e]) throw h("Ya existe una cuenta con ese correo. Inicia sesión.");
    const { salt: s, hash: l } = await z(i), c = {
      id: q(),
      email: e,
      nombre: a,
      foto: null,
      metodos: ["password"],
      salt: s,
      hash: l,
      creado: (/* @__PURE__ */ new Date()).toISOString(),
      actividad: []
    };
    return y(c, "registro", "password"), r[e] = c, x(r), O(c, "password", o), j(c);
  },
  async iniciar({ email: a, password: e, recordar: i = !0 }) {
    if (a = G(a), !M(a)) throw h("Escribe un correo válido.");
    const o = se(a);
    if (o > 0) throw h(`Demasiados intentos. Espera ${o} s e inténtalo de nuevo.`);
    const r = $(), s = r[a], l = await z(String(e || ""), s && s.salt ? s.salt : void 0);
    if (!s || !s.hash || !N(l.hash, s.hash))
      throw le(a), h("Correo o contraseña incorrectos.");
    return B(a), y(s, "inicio de sesión", "password"), x({ ...r, [a]: s }), O(s, "password", i), j(s);
  },
  /** Perfil ya verificado por Google (o simulación demo). */
  iniciarConGoogle({ email: a, nombre: e, foto: i = null, demo: o = !1 }, r = !0) {
    if (a = G(a), !M(a)) throw h("Google no devolvió un correo válido.");
    const s = $();
    let l = s[a];
    return l ? (l.metodos.includes("google") || l.metodos.push("google"), i && !l.foto && (l.foto = i), y(l, "inicio de sesión", "google")) : (l = {
      id: q(),
      email: a,
      nombre: String(e || a.split("@")[0]).trim(),
      foto: i || null,
      metodos: ["google"],
      creado: (/* @__PURE__ */ new Date()).toISOString(),
      actividad: [],
      demoGoogle: o
    }, y(l, "registro", "google")), s[a] = l, x(s), O(l, "google", r), j(l);
  },
  sesionActual() {
    const a = v(k(), b) || v(p(), b);
    if (!a) return null;
    if (a.recordar && Date.now() - Date.parse(a.inicio) > te)
      return f(p(), b), null;
    const e = Object.values($()).find((i) => i.id === a.userId);
    return e ? { ...j(e), metodoSesion: a.metodo, inicioSesion: a.inicio } : null;
  },
  cerrar() {
    const a = v(k(), b) || v(p(), b);
    if (a) {
      const e = $(), i = Object.values(e).find((o) => o.id === a.userId);
      i && (y(i, "cierre de sesión", a.metodo), x({ ...e, [i.email]: i }));
    }
    f(p(), b), f(k(), b);
  },
  ultimo() {
    return v(p(), S);
  },
  olvidarUltimo() {
    f(p(), S);
  },
  actualizarPerfil(a, { nombre: e, foto: i }) {
    const o = $(), r = Object.values(o).find((l) => l.id === a);
    if (!r) throw h("La cuenta ya no existe.");
    if (e !== void 0) {
      const l = String(e).trim();
      if (l.length < 2) throw h("El nombre debe tener al menos 2 caracteres.");
      r.nombre = l;
    }
    i !== void 0 && (r.foto = i), x({ ...o, [r.email]: r });
    const s = v(p(), S);
    return s && s.email === r.email && C(p(), S, { ...s, nombre: r.nombre, foto: r.foto || null }), j(r);
  },
  async cambiarPassword(a, { actual: e, nueva: i }) {
    const o = $(), r = Object.values(o).find((c) => c.id === a);
    if (!r) throw h("La cuenta ya no existe.");
    if (r.hash) {
      const c = await z(String(e || ""), r.salt);
      if (!N(c.hash, r.hash)) throw h("La contraseña actual no es correcta.");
    }
    if (String(i).length < 8 || L(i).puntos < 2)
      throw h("La contraseña nueva es demasiado débil.");
    const { salt: s, hash: l } = await z(i);
    return r.salt = s, r.hash = l, r.metodos.includes("password") || r.metodos.push("password"), y(r, "cambio de contraseña", "password"), x({ ...o, [r.email]: r }), j(r);
  },
  eliminarCuenta(a) {
    const e = $(), i = Object.values(e).find((o) => o.id === a);
    if (i) {
      delete e[i.email], x(e);
      const o = v(p(), S);
      o && o.email === i.email && f(p(), S);
    }
    f(p(), b), f(k(), b);
  },
  actividad(a) {
    const e = Object.values($()).find((i) => i.id === a);
    return e ? e.actividad || [] : [];
  },
  /** Solo para tests y para el botón de restablecer de la demo. */
  _borrarTodo() {
    [D, b, S, I].forEach((a) => {
      f(p(), a), f(k(), a);
    });
  }
};
function de(a) {
  let e = 0;
  for (let i = 0; i < a.length; i++) e = e * 31 + a.charCodeAt(i) >>> 0;
  return e;
}
function ce(a = "", e = "") {
  const i = String(a).trim().split(/\s+/).filter(Boolean);
  return i.length >= 2 ? (i[0][0] + i[i.length - 1][0]).toUpperCase() : i.length === 1 ? i[0].slice(0, 2).toUpperCase() : String(e).slice(0, 2).toUpperCase() || "?";
}
function T(a, e) {
  try {
    return getComputedStyle(document.documentElement).getPropertyValue(a).trim() || e;
  } catch {
    return e;
  }
}
function ue(a, e) {
  const o = de(String(e || a)) % 360, r = T("--ucjc-brand", "#0b3d4a"), s = T("--ucjc-brand-bright", "#146b7a"), l = T("--ucjc-panel", "#fbfcfb"), c = T("--ucjc-font-display", "Georgia, serif").replace(/"/g, "'"), w = ce(a, e), P = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><defs><linearGradient id="g" gradientTransform="rotate(${o} .5 .5)"><stop offset="0" stop-color="${r}"/><stop offset="1" stop-color="${s}"/></linearGradient></defs><rect width="120" height="120" fill="url(#g)"/><text x="60" y="60" dy=".35em" text-anchor="middle" font-family="${c}" font-size="46" font-weight="700" fill="${l}">${w.replace(/[<&>]/g, "")}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(P);
}
function F(a) {
  return a && a.foto ? a.foto : ue(a ? a.nombre : "", a ? a.email : "");
}
const pe = ["image/jpeg", "image/png", "image/webp", "image/gif"], me = 5 * 1024 * 1024;
function ge(a, e = 192) {
  return new Promise((i, o) => {
    if (!a) return o(new Error("No se ha elegido ninguna imagen."));
    if (!pe.includes(a.type)) return o(new Error("Usa una imagen JPG, PNG, WebP o GIF."));
    if (a.size > me) return o(new Error("La imagen pesa más de 5 MB."));
    const r = URL.createObjectURL(a), s = new Image();
    s.onload = () => {
      const l = document.createElement("canvas");
      l.width = l.height = e;
      const c = l.getContext("2d"), w = Math.min(s.width, s.height), P = (s.width - w) / 2, W = (s.height - w) / 2;
      c.drawImage(s, P, W, w, w, 0, 0, e, e), URL.revokeObjectURL(r), i(l.toDataURL("image/jpeg", 0.85));
    }, s.onerror = () => {
      URL.revokeObjectURL(r), o(new Error("No se pudo leer la imagen."));
    }, s.src = r;
  });
}
const he = "https://accounts.google.com/gsi/client";
let E = null;
function be(a) {
  return globalThis.google && globalThis.google.accounts && globalThis.google.accounts.id ? Promise.resolve(globalThis.google.accounts.id) : E || (E = new Promise((e, i) => {
    const o = document.createElement("script");
    o.src = he, o.async = !0, o.onload = () => {
      globalThis.google && globalThis.google.accounts ? e(globalThis.google.accounts.id) : i(new Error("Google no respondió."));
    }, o.onerror = () => {
      E = null, i(new Error("No se pudo cargar Google. Revisa tu conexión."));
    }, a.appendChild(o);
  }), E);
}
function fe(a) {
  try {
    const e = a.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"), i = decodeURIComponent(
      atob(e).split("").map((o) => "%" + o.charCodeAt(0).toString(16).padStart(2, "0")).join("")
    );
    return JSON.parse(i);
  } catch {
    return null;
  }
}
function $e(a) {
  const e = a && a.credential ? fe(a.credential) : null;
  return !e || !e.email || e.email_verified === !1 ? null : { email: e.email, nombre: e.name || e.given_name || e.email, foto: e.picture || null };
}
const J = "ucjc:identidad:sesion-cambiada@1", m = (a) => String(a ?? "").replace(/[&<>"']/g, (e) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[e]), ve = '<svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true" fill="currentColor"><path d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" opacity=".75"/><path d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/><path d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z" opacity=".55"/><path d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" opacity=".9"/></svg>', we = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>';
function H(a) {
  try {
    return new Date(a).toLocaleString("es-ES", { dateStyle: "medium", timeStyle: "short" });
  } catch {
    return a;
  }
}
const K = { password: "Correo y contraseña", google: "Google" };
class xe extends HTMLElement {
  constructor() {
    super(), this.attachShadow({ mode: "open" }), this.vista = "login", this.pestana = "perfil", this.confirmarBorrado = !1, this.demoGoogle = !1, this.usuario = null, this._alStorage = this._alStorage.bind(this);
  }
  static get observedAttributes() {
    return ["google-client-id", "sin-inicio-rapido"];
  }
  connectedCallback() {
    var e;
    ((e = window.ucjcCampus) == null ? void 0 : e.version) !== "1" && console.warn("[identidad] sin campus: se usan los valores de reserva"), window.addEventListener("storage", this._alStorage), this.usuario = u.sesionActual(), this.vista = this.usuario ? "perfil" : "login", this.render(), this._emitir(), this._reemision = setTimeout(() => this._emitir(), 500);
  }
  disconnectedCallback() {
    window.removeEventListener("storage", this._alStorage), clearTimeout(this._reemision);
  }
  attributeChangedCallback() {
    this.isConnected && !this.usuario && this.render();
  }
  /** El botón de inicio rápido (cuenta de pruebas) sale por defecto; `sin-inicio-rapido` lo oculta. */
  get inicioRapido() {
    return !this.hasAttribute("sin-inicio-rapido");
  }
  get clientId() {
    return (this.getAttribute("google-client-id") || "").trim();
  }
  /* --------------------------------- Eventos --------------------------------- */
  _emitir() {
    var o;
    const e = this.usuario, i = e ? { autenticado: !0, usuario: { id: e.id, email: e.email, nombre: e.nombre }, momento: (/* @__PURE__ */ new Date()).toISOString() } : { autenticado: !1, usuario: null, momento: (/* @__PURE__ */ new Date()).toISOString() };
    ((o = window.ucjcCampus) == null ? void 0 : o.version) === "1" ? window.ucjcCampus.emitir(J, i) : window.dispatchEvent(new CustomEvent(J, { detail: i }));
  }
  _alStorage(e) {
    if (e.key && !e.key.startsWith("ucjc-identidad:")) return;
    const i = this.usuario ? this.usuario.id : null;
    this.usuario = u.sesionActual();
    const o = this.usuario ? this.usuario.id : null;
    i !== o ? (this.vista = this.usuario ? "perfil" : "login", this.confirmarBorrado = !1, this.render(), this._emitir()) : this.usuario && this.render();
  }
  /* --------------------------------- Plantillas ------------------------------ */
  render() {
    var c;
    const e = this.shadowRoot;
    let i, o, r;
    this.vista === "perfil" && this.usuario ? (o = "Mi identidad", r = "Tu cuenta de Tienda UCJC", i = this._tplPerfil()) : this.vista === "registro" ? (o = "Crea tu cuenta", r = "Tarda menos de un minuto", i = this._tplAcceso("registro")) : (o = "Te damos la bienvenida", r = "Inicia sesión para continuar", i = this._tplAcceso("login"));
    const s = (c = globalThis.matchMedia) != null && c.call(globalThis, "(prefers-reduced-motion: reduce)").matches ? " reducido" : "", l = this.vista === "perfil" && this.usuario ? `<aside class="lado"><span class="sello"><i>U</i>Tienda UCJC · Identidad</span>
          <h1${this.usuario.nombre.split(" ")[0].length > 14 ? ' class="largo"' : ""}>Hola, <em>${m(this.usuario.nombre.split(" ")[0])}</em>.</h1>
          <p>Tu sesión está abierta en toda la tienda: catálogo, carrito y tus pedidos ya saben quién eres.</p>
          <ul class="ventajas"><li><i>✓</i>Foto y nombre en tu perfil</li><li><i>✓</i>Historial de accesos de esta cuenta</li><li><i>✓</i>Cierra sesión o borra tu cuenta cuando quieras</li></ul></aside>` : `<aside class="lado"><span class="sello"><i>U</i>Tienda UCJC · Identidad</span>
          <h1>Tu cuenta <em>del campus</em>.</h1>
          <p>Una sola sesión para toda la tienda: el catálogo, el carrito y «Mis pedidos» se enteran al momento.</p>
          <ul class="ventajas"><li><i>✓</i>Entra con tu correo o con Google</li><li><i>✓</i>Sesión recordada 7 días en este dispositivo</li><li><i>✓</i>Perfil con foto e historial de accesos</li><li><i>✓</i>Cuenta de pruebas en un clic para el aula</li></ul></aside>`;
    e.innerHTML = `<style>${Y}</style>
      <div class="marco${s}"><div class="rejilla">${l}
        <div class="tarjeta" role="region" aria-label="Identidad">
        <div class="cabecera"><h2>${o}</h2><p>${r}</p></div>
        <div class="cuerpo">${i}</div></div></div></div>`, this._enlazar();
  }
  _tplAcceso(e) {
    const i = u.ultimo(), o = e === "registro", r = i && i.metodo === "google" ? '<span class="chip">Último usado</span>' : "", s = i && i.metodo === "password" ? '<span class="chip">Último usado</span>' : "", l = i && !o ? `<div class="bienvenida"><img alt="" src="${m(F(i))}"><div class="txt"><b>Hola de nuevo, ${m(i.nombre.split(" ")[0])}</b><small>${m(i.email)}</small></div><button type="button" class="enlace" data-a="olvidar">No soy yo</button></div>` : "", c = this.clientId ? `<div class="google" style="display:flex;justify-content:center;min-height:44px"><div id="gbtn"></div></div>${r ? `<p class="ayuda" style="text-align:center">${r} Usaste Google la última vez</p>` : ""}` : `<button type="button" class="boton secundario google" data-a="google">${ve}<span>${o ? "Registrarse" : "Continuar"} con Google</span>${r}</button>`, w = this.inicioRapido && !o ? `<div class="rapido"><span class="icono" aria-hidden="true">⚡</span><b>Probar sin registrarte</b>
          <small>Entra al momento con la cuenta de pruebas; se crea sola en este navegador.</small>
          <button type="button" class="boton" data-a="rapido">Inicio rápido con la cuenta de pruebas</button>
          <span class="cuenta"><strong>${m(A.nombre)}</strong> · ${m(A.email)}</span></div>` : "";
    return `
      ${l}
      ${w}
      <div class="pestanas" role="tablist">
        <button class="pestana" role="tab" type="button" data-vista="login" aria-selected="${!o}">Iniciar sesión</button>
        <button class="pestana" role="tab" type="button" data-vista="registro" aria-selected="${o}">Registrarse</button>
      </div>
      ${c}
      ${this.demoGoogle ? this._tplDemoGoogle() : ""}
      ${this.clientId ? "" : '<p class="nota">Modo demo: sin <code>google-client-id</code>, Google se simula y no se contacta con Google.</p>'}
      <div class="separador">o con tu correo ${s}</div>
      <form data-form="${e}" novalidate>
        ${o ? '<label for="nombre">Nombre</label><input id="nombre" name="nombre" type="text" autocomplete="name" required>' : ""}
        <label for="email">Correo electrónico</label>
        <input id="email" name="email" type="email" autocomplete="email" value="${m(!o && i ? i.email : "")}" required>
        <div class="fila-etiqueta"><label for="clave">Contraseña</label></div>
        <div class="campo-clave">
          <input id="clave" name="clave" type="password" autocomplete="${o ? "new-password" : "current-password"}" required>
          <button type="button" class="ojo" data-a="ver" aria-label="Mostrar u ocultar la contraseña" aria-pressed="false">Mostrar</button>
        </div>
        ${o ? '<div class="medidor" data-p="0" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="etiqueta-fuerza"><span data-fuerza>Muy débil</span><span data-consejo></span></div>' : ""}
        <label class="recordar"><input type="checkbox" name="recordar" checked> Mantener la sesión 7 días en este dispositivo</label>
        <button class="boton primario" type="submit">${o ? "Crear cuenta" : "Entrar"}</button>
        <div class="mensaje" role="alert" data-msg></div>
      </form>`;
  }
  _tplDemoGoogle() {
    return `<form class="demo" data-form="demo-google" novalidate>
      <b>Simulación de Google (demo)</b>
      <label for="gnombre">Nombre</label><input id="gnombre" name="nombre" type="text" value="Alumno Demo">
      <label for="gemail">Correo de Google</label><input id="gemail" name="email" type="email" value="alumno.demo@gmail.com">
      <div class="dos"><button type="button" class="boton secundario" data-a="cancelar-demo">Cancelar</button><button type="submit" class="boton primario">Continuar</button></div>
      <div class="mensaje error" data-msg></div></form>`;
  }
  _tplPerfil() {
    const e = this.usuario, i = ["perfil", "seguridad", "actividad"], o = { perfil: "Perfil", seguridad: "Seguridad", actividad: "Actividad" };
    let r = "";
    return this.pestana === "perfil" ? r = this._tplPanelPerfil(e) : this.pestana === "seguridad" ? r = this._tplPanelSeguridad(e) : r = this._tplPanelActividad(e), `
      <div class="perfil-cab">
        <div class="avatar-grande">
          <img alt="Foto de perfil de ${m(e.nombre)}" src="${m(F(e))}">
          <button type="button" class="camara" data-a="foto" aria-label="Cambiar foto de perfil">${we}</button>
          <input type="file" accept="image/*" hidden data-archivo>
        </div>
        <div><h3>${m(e.nombre)}</h3><p>${m(e.email)}</p>
          <div class="metodos">${e.metodos.map((s) => `<span class="chip">${m(K[s] || s)}${s === e.metodoSesion ? " · esta sesión" : ""}</span>`).join("")}</div></div>
      </div>
      <div class="pestanas tres" role="tablist">
        ${i.map((s) => `<button class="pestana" role="tab" type="button" data-pest="${s}" aria-selected="${this.pestana === s}">${o[s]}</button>`).join("")}
      </div>
      ${r}
      <div class="mensaje" role="alert" data-msg></div>
      <div class="zona"><button type="button" class="boton secundario" data-a="salir">Cerrar sesión</button></div>`;
  }
  _tplPanelPerfil(e) {
    return `<form data-form="perfil" novalidate>
      <label for="pn">Nombre visible</label>
      <input id="pn" name="nombre" type="text" autocomplete="name" value="${m(e.nombre)}">
      <p class="ayuda">Este nombre se comparte con el resto de piezas de la tienda junto a tu correo. La foto no se comparte.</p>
      <div class="dos"><button type="submit" class="boton primario" style="margin-top:0">Guardar</button>
      <button type="button" class="boton secundario" data-a="quitar-foto" ${e.foto ? "" : "disabled"}>Quitar foto</button></div>
      <p class="ayuda">Cuenta creada el ${m(H(e.creado))}</p></form>`;
  }
  _tplPanelSeguridad(e) {
    const i = `<form data-form="clave" novalidate>
      ${e.tienePassword ? '<label for="ca">Contraseña actual</label><input id="ca" name="actual" type="password" autocomplete="current-password">' : '<p class="ayuda">Tu cuenta entra con Google. Puedes añadir una contraseña para entrar también con tu correo.</p>'}
      <label for="cn">${e.tienePassword ? "Contraseña nueva" : "Crear contraseña"}</label>
      <input id="cn" name="nueva" type="password" autocomplete="new-password">
      <div class="medidor" data-p="0" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <div class="etiqueta-fuerza"><span data-fuerza>Muy débil</span><span data-consejo></span></div>
      <button type="submit" class="boton primario">${e.tienePassword ? "Cambiar contraseña" : "Añadir contraseña"}</button></form>`, o = this.confirmarBorrado ? `<div class="mensaje error" style="display:block"><b>¿Eliminar tu cuenta?</b> Se borrarán tus datos de este navegador y no se puede deshacer.
          <div class="dos"><button type="button" class="boton secundario" data-a="no-borrar">Cancelar</button><button type="button" class="boton peligro" data-a="si-borrar">Sí, eliminar</button></div></div>` : '<button type="button" class="boton peligro" data-a="borrar">Eliminar mi cuenta</button>';
    return `${i}<div class="zona"><h4>Zona de peligro</h4>${o}</div>`;
  }
  _tplPanelActividad(e) {
    const i = u.actividad(e.id);
    return i.length ? `<ul class="lista">${i.map((o) => `<li><span class="punto ${o.evento.startsWith("cierre") ? "salida" : o.evento.startsWith("cambio") ? "cambio" : ""}"></span><div><b>${m(o.evento[0].toUpperCase() + o.evento.slice(1))}</b><small>${m(K[o.metodo] || o.metodo)} · ${m(o.dispositivo)} · ${m(H(o.t))}</small></div></li>`).join("")}</ul>` : '<p class="ayuda">Aún no hay actividad.</p>';
  }
  /* ---------------------------------- Lógica --------------------------------- */
  $(e) {
    return this.shadowRoot.querySelector(e);
  }
  _mensaje(e, i = "error", o = null) {
    const r = o && o.querySelector("[data-msg]") || this.$("[data-msg]");
    r && (r.className = `mensaje ${i}`, r.textContent = e || "");
  }
  _entrar(e) {
    this.usuario = u.sesionActual() || e, this.vista = "perfil", this.pestana = "perfil", this.demoGoogle = !1, this.render(), this._emitir();
  }
  _enlazar() {
    const e = this.shadowRoot;
    e.querySelectorAll("[data-vista]").forEach((r) => r.addEventListener("click", () => {
      this.vista = r.dataset.vista, this.demoGoogle = !1, this.render();
    })), e.querySelectorAll("[data-pest]").forEach((r) => r.addEventListener("click", () => {
      this.pestana = r.dataset.pest, this.confirmarBorrado = !1, this.render();
    }));
    const i = {
      ver: (r) => {
        const s = this.$("#clave"), l = s.type === "password";
        s.type = l ? "text" : "password", r.textContent = l ? "Ocultar" : "Mostrar", r.setAttribute("aria-pressed", String(l));
      },
      rapido: async (r) => {
        r.disabled = !0;
        try {
          this._entrar(await u.iniciarRapido(!0));
        } catch (s) {
          r.disabled = !1, this._mensaje(s.message);
        }
      },
      olvidar: () => {
        u.olvidarUltimo(), this.render();
      },
      google: () => {
        this.demoGoogle = !0, this.render();
        const r = this.$("#gnombre");
        r && r.focus();
      },
      "cancelar-demo": () => {
        this.demoGoogle = !1, this.render();
      },
      foto: () => this.$("[data-archivo]").click(),
      "quitar-foto": () => {
        this.usuario = u.actualizarPerfil(this.usuario.id, { foto: null }), this.usuario = u.sesionActual(), this.render(), this._mensaje("Foto eliminada.", "ok");
      },
      salir: () => {
        u.cerrar(), this.usuario = null, this.vista = "login", this.render(), this._emitir();
      },
      borrar: () => {
        this.confirmarBorrado = !0, this.render();
      },
      "no-borrar": () => {
        this.confirmarBorrado = !1, this.render();
      },
      "si-borrar": () => {
        u.eliminarCuenta(this.usuario.id), this.usuario = null, this.vista = "login", this.confirmarBorrado = !1, this.render(), this._emitir();
      }
    };
    e.querySelectorAll("[data-a]").forEach((r) => {
      const s = i[r.dataset.a];
      s && r.addEventListener("click", () => s(r));
    });
    const o = this.$("[data-archivo]");
    o && o.addEventListener("change", () => this._subirFoto(o)), e.querySelectorAll("input[name=clave], input[name=nueva]").forEach((r) => r.addEventListener("input", () => this._medidor(r))), e.querySelectorAll("form[data-form]").forEach((r) => r.addEventListener("submit", (s) => {
      s.preventDefault(), this._enviar(r);
    })), this.clientId && !this.usuario && this.$("#gbtn") && this._montarGoogle();
  }
  _medidor(e) {
    const i = L(e.value), o = e.closest("form"), r = o.querySelector(".medidor");
    r && (r.dataset.p = String(e.value ? Math.max(1, i.puntos) : 0), o.querySelector("[data-fuerza]").textContent = e.value ? i.etiqueta : "Muy débil", o.querySelector("[data-consejo]").textContent = e.value && i.consejos[0] ? i.consejos[0] : "");
  }
  async _subirFoto(e) {
    const i = e.files && e.files[0];
    if (i)
      try {
        const o = await ge(i);
        u.actualizarPerfil(this.usuario.id, { foto: o }), this.usuario = u.sesionActual(), this.render(), this._mensaje("Foto actualizada.", "ok");
      } catch (o) {
        this._mensaje(o.message);
      }
  }
  async _montarGoogle() {
    try {
      const e = await be(this.shadowRoot);
      e.initialize({
        client_id: this.clientId,
        callback: (o) => {
          const r = $e(o);
          if (!r) return this._mensaje("Google no devolvió un perfil válido.");
          try {
            this._entrar(u.iniciarConGoogle(r, !0));
          } catch (s) {
            this._mensaje(s.message);
          }
        }
      });
      const i = this.$("#gbtn");
      i && e.renderButton(i, { theme: "outline", size: "large", text: this.vista === "registro" ? "signup_with" : "continue_with", width: 300, locale: "es" });
    } catch (e) {
      this._mensaje(e.message, "aviso");
    }
  }
  async _enviar(e) {
    const i = e.dataset.form, o = Object.fromEntries(new FormData(e).entries()), r = e.querySelector("button[type=submit]"), s = e.querySelector("input[name=recordar]") ? e.querySelector("input[name=recordar]").checked : !0, l = (c) => {
      r && (r.disabled = c);
    };
    this._mensaje("", "error", e);
    try {
      if (l(!0), i === "login") {
        if (!M(o.email)) throw new Error("Escribe un correo válido.");
        this._entrar(await u.iniciar({ email: o.email, password: o.clave, recordar: s }));
      } else i === "registro" ? this._entrar(await u.registrar({ nombre: o.nombre, email: o.email, password: o.clave, recordar: s })) : i === "demo-google" ? this._entrar(u.iniciarConGoogle({ email: o.email, nombre: o.nombre, demo: !0 }, !0)) : i === "perfil" ? (u.actualizarPerfil(this.usuario.id, { nombre: o.nombre }), this.usuario = u.sesionActual(), this.render(), this._mensaje("Cambios guardados.", "ok"), this._emitir()) : i === "clave" && (await u.cambiarPassword(this.usuario.id, { actual: o.actual, nueva: o.nueva }), this.usuario = u.sesionActual(), this.render(), this._mensaje("Contraseña actualizada.", "ok"));
    } catch (c) {
      l(!1), this._mensaje(c.message, "error", e);
    }
  }
}
customElements.get("ucjc-identidad") || customElements.define("ucjc-identidad", xe);
const ye = { nombre: "identidad", version: "0.4.0" };
export {
  ye as default
};

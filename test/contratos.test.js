/**
 * Contratos nuevos (v0.2.16): Identidad manda preferencias-cambiadas@1 y escucha
 * seleccion-cambiada@1, checkout-iniciado@1, lista-pedidos-cambiada@1 y carrito-cambiado@1.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '../src/main.js';
import { store, CUENTA_PRUEBAS } from '../src/store.js';
import { EVT, preferenciasGuardadas } from '../src/element.js';
import { CSS } from '../src/styles.js';
import { readFileSync } from 'node:fs';

const mandar = (n, detail) => window.dispatchEvent(new CustomEvent(n, { detail }));
const ahora = () => new Date().toISOString();
let el;
let prefs;
const oyente = (e) => prefs.push(e.detail);
const txt = () => el.shadowRoot.textContent.replace(/\s+/g, ' ');

beforeEach(() => {
  store._borrarTodo();
  localStorage.clear();
  document.body.innerHTML = '';
  prefs = [];
  window.addEventListener(EVT.preferencias, oyente);
});
afterEach(() => window.removeEventListener(EVT.preferencias, oyente));

const montar = () => { el = document.createElement('ucjc-identidad'); document.body.appendChild(el); return el; };

describe('preferencias-cambiadas@1 (lo manda Identidad)', () => {
  it('al cargar la pieza manda las preferencias guardadas con exactamente idioma, densidad y momento', () => {
    localStorage.setItem('ucjc-identidad:preferencias', JSON.stringify({ idioma: 'en', densidad: 'compacta' }));
    montar();
    expect(prefs.length).toBeGreaterThan(0);
    const d = prefs[0];
    expect(Object.keys(d).sort()).toEqual(['densidad', 'idioma', 'momento']);
    expect(d).toMatchObject({ idioma: 'en', densidad: 'compacta' });
    expect(Number.isNaN(Date.parse(d.momento))).toBe(false);
  });

  it('sin nada guardado manda español y densidad cómoda', () => {
    montar();
    expect(prefs[0]).toMatchObject({ idioma: 'es', densidad: 'comoda' });
    expect(preferenciasGuardadas()).toEqual({ idioma: 'es', densidad: 'comoda' });
  });

  it('al cambiar el idioma en el perfil lo manda, lo guarda y la propia pieza se traduce', async () => {
    await store.iniciarRapido(true);
    montar();
    el.shadowRoot.querySelector('[data-pest="preferencias"]').click();
    prefs = [];
    const en = el.shadowRoot.querySelector('[data-prefs] input[name="idioma"][value="en"]');
    en.checked = true;
    en.dispatchEvent(new Event('change'));
    expect(prefs.at(-1)).toMatchObject({ idioma: 'en', densidad: 'comoda' });
    expect(JSON.parse(localStorage.getItem('ucjc-identidad:preferencias')).idioma).toBe('en');
    expect(txt()).toContain('My identity');
    expect(txt()).toContain('Sign out');
    expect(el.getAttribute('lang')).toBe('en');
  });

  it('al cambiar la densidad (también sin sesión, desde la cabecera) la manda y se compacta', () => {
    montar();
    prefs = [];
    el.shadowRoot.querySelector('[data-densidad="compacta"]').click();
    expect(prefs.at(-1)).toMatchObject({ idioma: 'es', densidad: 'compacta' });
    expect(el.hasAttribute('data-compacta')).toBe(true);
    el.shadowRoot.querySelector('[data-densidad="comoda"]').click();
    expect(prefs.at(-1).densidad).toBe('comoda');
    expect(el.hasAttribute('data-compacta')).toBe(false);
  });

  it('vuelve a anunciar sesión y preferencias cuando se monta una pieza que llega tarde', async () => {
    montar();
    prefs = [];
    customElements.define('ucjc-pedidos', class extends HTMLElement {});
    await vi.waitFor(() => expect(prefs.length).toBeGreaterThan(0));
  });
});

describe('seleccion-cambiada@1 (lo escucha Identidad)', () => {
  it('guarda el producto como «último visto» en el perfil; cerrar la ficha no lo borra', async () => {
    await store.iniciarRapido(true);
    montar();
    mandar(EVT.seleccion, { productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, momento: ahora() });
    expect(el.shadowRoot.querySelector('[data-visto]')).toBeTruthy();
    expect(txt()).toContain('Último visto');
    expect(txt()).toContain('Camiseta UCJC');
    expect(txt()).toMatch(/19,99/);
    mandar(EVT.seleccion, { productoId: null, nombre: null, precio: null, momento: ahora() });
    expect(txt()).toContain('Camiseta UCJC');
    expect(JSON.parse(localStorage.getItem('ucjc-identidad:ultimo-visto')).productoId).toBe('prod-101');
  });
});

describe('checkout-iniciado@1 (lo escucha Identidad)', () => {
  it('sin sesión abre el inicio de sesión en ese momento y explica por qué', () => {
    montar();
    el.shadowRoot.querySelector('[data-vista="registro"]').click();
    expect(el.vista).toBe('registro');
    mandar(EVT.checkout, { totalLineas: 2, totalImporte: 39.98, moneda: 'EUR', momento: ahora() });
    expect(el.vista).toBe('login');
    expect(el.shadowRoot.querySelector('form[data-form="login"]')).toBeTruthy();
    expect(el.shadowRoot.activeElement?.id).toBe('email');
    const aviso = el.shadowRoot.querySelector('[data-aviso="checkout"]');
    expect(aviso.textContent).toContain('Vas a pagar 2 productos');
    expect(aviso.textContent).toMatch(/39,98/);
  });

  it('con sesión solo avisa del pago en curso', async () => {
    await store.iniciarRapido(true);
    montar();
    mandar(EVT.checkout, { totalLineas: 1, totalImporte: 19.99, moneda: 'USD', momento: ahora() });
    expect(el.vista).toBe('perfil');
    expect(el.shadowRoot.querySelector('[data-aviso="checkout"]').textContent).toContain('Pago en curso');
  });
});

describe('lista-pedidos-cambiada@1 (lo escucha Identidad)', () => {
  it('muestra «3 pedidos» junto al nombre del usuario y lo quita con la lista vacía', async () => {
    const u = await store.iniciarRapido(true);
    montar();
    mandar(EVT.lista, { usuarioId: u.id, totalPedidos: 3, ultimoPedidoId: 'PED-2026-1101', momento: ahora() });
    const chip = el.shadowRoot.querySelector('[data-pedidos]');
    expect(chip.textContent).toBe('3 pedidos');
    expect(chip.closest('h3').textContent).toContain(CUENTA_PRUEBAS.nombre);
    mandar(EVT.lista, { usuarioId: null, totalPedidos: 0, ultimoPedidoId: null, momento: ahora() });
    expect(el.shadowRoot.querySelector('[data-pedidos]')).toBeNull();
  });

  it('ignora la lista de otro usuario', async () => {
    await store.iniciarRapido(true);
    montar();
    mandar(EVT.lista, { usuarioId: 'otro', totalPedidos: 9, ultimoPedidoId: 'X', momento: ahora() });
    expect(el.shadowRoot.querySelector('[data-pedidos]')).toBeNull();
  });
});

describe('carrito-cambiado@1 (lo escucha Identidad)', () => {
  it('sin sesión y con productos avisa de que hay que iniciar sesión para comprar', () => {
    montar();
    mandar(EVT.carrito, { lineas: [{ productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 19.99, cantidad: 2 }], totalLineas: 2, momento: ahora() });
    expect(el.shadowRoot.querySelector('[data-aviso="carrito"]').textContent).toContain('inicia sesión para comprar');
    mandar(EVT.carrito, { lineas: [], totalLineas: 0, momento: ahora() });
    expect(el.shadowRoot.querySelector('[data-aviso="carrito"]')).toBeNull();
  });
});

describe('campus y desmontaje', () => {
  it('sigue sin colores a mano ni declaraciones forzadas', () => {
    const fuentes = ['src/element.js', 'src/styles.js', 'src/i18n.js'].map((f) => readFileSync(f, 'utf8')).join('\n') + CSS;
    fuentes.split('\n').forEach((l) => (l.match(/#[0-9a-fA-F]{3,8}\b/g) || []).forEach(() => expect(l).toMatch(/--ucjc-[a-z-]+,\s*#/)));
    expect(fuentes.includes('!' + 'important')).toBe(false);
  });

  it('al quitar la pieza deja de escuchar los eventos nuevos', () => {
    montar();
    el.remove();
    const antes = el.shadowRoot.innerHTML;
    mandar(EVT.carrito, { lineas: [], totalLineas: 4, momento: ahora() });
    mandar(EVT.seleccion, { productoId: 'p', nombre: 'n', precio: 1, momento: ahora() });
    expect(el.shadowRoot.innerHTML).toBe(antes);
  });
});

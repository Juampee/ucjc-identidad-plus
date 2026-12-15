/**
 * @2 firmados el 14/12: Identidad escucha lista-pedidos-cambiada@2 (causa + revision)
 * y carrito-cambiado@2 (moneda).
 */
import { beforeEach, describe, expect, it } from 'vitest';
import '../src/main.js';
import { store } from '../src/store.js';
import { EVT } from '../src/element.js';

const mandar = (n, detail) => window.dispatchEvent(new CustomEvent(n, { detail }));
const ahora = () => new Date().toISOString();
let el;
const montar = () => { el = document.createElement('ucjc-identidad'); document.body.appendChild(el); return el; };
const $ = (s) => el.shadowRoot.querySelector(s);
const lista2 = (usuarioId, totalPedidos, ultimoPedidoId, causa, revision) => mandar(EVT.lista2, { usuarioId, totalPedidos, ultimoPedidoId, momento: ahora(), causa, revision });

beforeEach(() => { store._borrarTodo(); localStorage.clear(); document.body.innerHTML = ''; });

describe('lista-pedidos-cambiada@2 (lo escucha Identidad)', () => {
  it('causa «pedido»: sube el contador y avisa de que el pedido está guardado en la cuenta', async () => {
    const u = await store.iniciarRapido(true);
    montar();
    lista2(u.id, 2, 'PED-2026-1214', 'pedido', 4);
    expect($('[data-pedidos]').textContent).toBe('2 pedidos');
    expect($('[data-aviso="pedido"]').textContent).toContain('Pedido PED-2026-1214 guardado en tu cuenta');
  });

  it('ignora un eco viejo: revision menor o igual que la última de ese usuario (regla 5)', async () => {
    const u = await store.iniciarRapido(true);
    montar();
    lista2(u.id, 3, 'PED-3', 'pedido', 7);
    lista2(u.id, 1, 'PED-1', 'carga', 5);
    lista2(u.id, 1, 'PED-1', 'carga', 7);
    expect($('[data-pedidos]').textContent).toBe('3 pedidos');
    lista2(u.id, 4, 'PED-4', 'pedido', 8);
    expect($('[data-pedidos]').textContent).toBe('4 pedidos');
  });

  it('causa «logout» (usuario null) quita el contador; la serie null va aparte', async () => {
    const u = await store.iniciarRapido(true);
    montar();
    lista2(u.id, 3, 'PED-3', 'login', 10);
    lista2(null, 0, null, 'logout', 1);
    expect($('[data-pedidos]')).toBeNull();
  });

  it('cuando ya llegó un @2, un @1 suelto no cambia nada', async () => {
    const u = await store.iniciarRapido(true);
    montar();
    lista2(u.id, 3, 'PED-3', 'login', 2);
    mandar(EVT.lista, { usuarioId: u.id, totalPedidos: 99, ultimoPedidoId: 'X', momento: ahora() });
    expect($('[data-pedidos]').textContent).toBe('3 pedidos');
  });

  it('un @2 sin revision entera válida se ignora', async () => {
    const u = await store.iniciarRapido(true);
    montar();
    lista2(u.id, 5, 'PED-5', 'pedido', 0);
    lista2(u.id, 5, 'PED-5', 'pedido', 'x');
    expect($('[data-pedidos]')).toBeNull();
  });
});

describe('carrito-cambiado@2 (lo escucha Identidad)', () => {
  const linea = { productoId: 'prod-101', nombre: 'Camiseta UCJC', precio: 21.99, cantidad: 3 };

  it('sin sesión avisa con unidades e importe en la moneda del carrito', () => {
    montar();
    mandar(EVT.carrito2, { lineas: [linea], totalLineas: 3, moneda: 'USD', momento: ahora() });
    const aviso = $('[data-aviso="carrito"]').textContent;
    expect(aviso).toContain('Tienes 3 productos');
    expect(aviso).toMatch(/65,97/);
    expect(aviso).toMatch(/US\$|USD/);
    expect(aviso).toContain('inicia sesión para comprar');
  });

  it('con sesión enseña el total; un @1 posterior no lo pisa; vacío lo quita', async () => {
    await store.iniciarRapido(true);
    montar();
    mandar(EVT.carrito2, { lineas: [linea], totalLineas: 3, moneda: 'GBP', momento: ahora() });
    mandar(EVT.carrito, { lineas: [], totalLineas: 9, momento: ahora() });
    expect($('[data-aviso="carrito"]').textContent).toMatch(/3 productos en tu carrito · .*(£|GBP)/);
    mandar(EVT.carrito2, { lineas: [], totalLineas: 0, moneda: 'GBP', momento: ahora() });
    expect($('[data-aviso="carrito"]')).toBeNull();
  });

  it('un @2 con moneda fuera del contrato se ignora', () => {
    montar();
    mandar(EVT.carrito2, { lineas: [linea], totalLineas: 3, moneda: 'JPY', momento: ahora() });
    expect($('[data-aviso="carrito"]')).toBeNull();
  });

  it('al quitar la pieza deja de escuchar los @2', () => {
    montar();
    el.remove();
    const antes = el.shadowRoot.innerHTML;
    mandar(EVT.carrito2, { lineas: [linea], totalLineas: 3, moneda: 'EUR', momento: ahora() });
    expect(el.shadowRoot.innerHTML).toBe(antes);
  });
});

// Ligações externas do convite (igual aos projectos fcs-convite e blue-summer-convite):
//  - API de convidados no internal3 (convite pessoal por token)
//  - Folha de confirmações numa Google Sheet (descarregável em Excel), via Apps Script
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export const RSVP_ENDPOINT = import.meta.env.VITE_RSVP_ENDPOINT || '';

async function request(path, options) {
  const res = await fetch(`${API_URL}${path}`, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error || res.statusText);
  return data;
}

// → { convidado: { nome, status, instituicao?, cargo?, email?, telefone? } }
export const getInvite = (token) =>
  request(`/api/convidados/verificar-convite/${encodeURIComponent(token)}`);

// confirmacao: true confirma, false recusa
export const respondInvite = (token, confirmacao) =>
  request('/api/convidados/confirmar-presenca', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, confirmacao })
  });

// Grava (ou actualiza, pelo código) uma linha na folha de confirmações.
// text/plain evita o pedido CORS "preflight", que o Apps Script não aceita.
export async function sendToSheet(data) {
  if (!RSVP_ENDPOINT) {
    console.warn('VITE_RSVP_ENDPOINT não definido: a resposta não foi gravada na folha.');
    return;
  }
  const res = await fetch(RSVP_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(data)
  });
  // O Apps Script responde 200 mesmo em erro, com { ok: false }
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.ok === false) throw new Error(body.error || res.statusText);
}

// ID do convidado dentro do token (JWT), para cruzar a folha com o backend
export function guestIdFromToken(token) {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.convidadoId ?? '';
  } catch {
    return '';
  }
}

// Token do convite no link: ?token=XXXX, /c/XXXX ou ?c=XXXX
export function lerToken() {
  // Tolera links mal montados com mais de um "?" (ex.: ?lang=en?token=…)
  const q = new URLSearchParams(window.location.search.slice(1).replace(/\?/g, '&'));
  const m = window.location.pathname.match(/\/c\/([^/?#]+)/i);
  return q.get('token') || (m ? decodeURIComponent(m[1]) : q.get('c') || '');
}

/* Código da resposta: o token no convite pessoal; sem convite, um código guardado neste browser */
const KEY = 'anje-rsvp-codigo';
export function codigoLivre() {
  try {
    const c = window.localStorage.getItem(KEY);
    if (c) return c;
  } catch { /* indisponível */ }
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  const novo = `ANJE-${s}`;
  try { window.localStorage.setItem(KEY, novo); } catch { /* indisponível */ }
  return novo;
}

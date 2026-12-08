// Dados do evento — editar aqui.
export const EVENTO = {
  id: 'anje-12-conferencia-2026',
  inicio: '2026-12-14T08:00:00+02:00',
  fim: '2026-12-14T17:30:00+02:00',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Centro+Internacional+de+Confer%C3%AAncias+Joaquim+Chissano+Maputo',
  local: 'Centro Internacional de Conferências Joaquim Chissano',
  cidade: 'Maputo, Moçambique',
  // Até quando se aceitam confirmações (ISO). Vazio = até ao início do evento.
  rsvpAte: ''
};

// Rodapé — contactos da ANJE
export const CONTACTOS = {
  site: 'https://anje.org.mz/',
  telefone: '+258 84 336 6993',
  whatsapp: '+258 84 336 6993',
  whatsappAlt: '+258 84 019 5358'
};

// Redes sociais da ANJE. Se ficar vazio, o ícone aparece sem link.
export const REDES = {
  facebook: '',
  instagram: '',
  linkedin: '',
  whatsapp: 'https://wa.me/258843366993'
};

// Logótipos dos parceiros (ficheiros em public/img/parceiros/), pela ordem do carrossel.
export const PARCEIROS = [
  'parceiro-01.png', 'parceiro-02.png', 'parceiro-03.jpeg', 'parceiro-04.jpeg', 'parceiro-05.png',
  'parceiro-06.png', 'parceiro-07.jpeg', 'parceiro-08.png', 'parceiro-09.png', 'parceiro-10.jpeg', 'parceiro-11.png'
].map((f) => `/img/parceiros/${f}`);

// Página da Limïntso (logótipo e assinatura no rodapé)
export const LIMINTSO_URL = 'https://rsvp.limintso.com/';

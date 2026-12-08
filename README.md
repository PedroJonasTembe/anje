# Convite ANJE · 12ª Conferência Nacional de Empreendedorismo

Convite digital em **React (Vite)**, só frontend, com a mesma estrutura e o mesmo backend dos projectos `fcs-convite` e `blue-summer-convite`:
- **Convidados**: API do **internal3** (`VITE_API_URL`), convite pessoal por token.
- **Confirmações**: gravadas numa **Google Sheet** (descarregável em Excel) através de um Apps Script (`VITE_RSVP_ENDPOINT`).

## Arranque rápido
```bash
npm install
cp .env.example .env   # e preencher VITE_RSVP_ENDPOINT
npm run dev            # http://localhost:5173
npm run build          # gera dist/
```

## Configuração (`.env`)
| Variável | Uso |
|---|---|
| `VITE_API_URL` | API de convidados, `https://internal3.limintso.com` |
| `VITE_RSVP_ENDPOINT` | URL `/exec` do Apps Script da folha de confirmações |

As variáveis entram no build: depois de as alterar, voltar a fazer `npm run build`.
Na Vercel: Settings → Environment Variables.

## Links dos convidados
```
https://SEU-DOMINIO/?token=XXXX
```
(também funcionam `/c/XXXX` e `?c=XXXX`; para abrir em inglês: `&lang=en`).
O nome do convidado vem do internal3 (`GET /api/convidados/verificar-convite/:token`).
Sem token, o convite abre como convite genérico.

## Confirmação de presença
O botão "Confirmar participação" abre a janela de confirmação. Ao enviar:
1. a resposta vai para a folha (`scripts/google-sheets-rsvp.gs`);
2. no convite pessoal, a presença é registada no internal3 (`POST /api/convidados/confirmar-presenca`).

## Onde editar
- `src/evento.js` — datas, local, mapa, contactos e redes do rodapé, parceiros.
- `src/i18n.js` — todos os textos (PT / EN).
- `src/styles.css` — estilos (identidade ANJE).

## Estrutura
```
src/
  App.jsx      página do convite
  api.js       internal3 + folha de confirmações
  evento.js    dados do evento
  agenda.js    "Adicionar à agenda" (.ics)
  i18n.js      textos PT / EN
  styles.css   estilos
  components/  Splash, RsvpModal, Faq, Rodape, Reveal, Icon
scripts/google-sheets-rsvp.gs   Apps Script da folha
public/img/    logótipos, arte da conferência e parceiros
```

## Alojamento
Site estático (pasta `dist/`). `vercel.json` (Vercel) e `public/_redirects` (Netlify) já encaminham as rotas (ex.: `/c/XXXX`) para `index.html`.

---
An Invitation by **Limïntso**

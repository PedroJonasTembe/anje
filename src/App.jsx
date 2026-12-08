import { useEffect, useMemo, useState } from 'react'
import anjeLogo from './assets/anje-logo.png'
import hero from './assets/hero.jpeg'

// Logótipos dos parceiros (ordem do documento)
const parceiros = Object.values(
  import.meta.glob('./assets/parceiro-*.{png,jpeg}', { eager: true, import: 'default' }),
)

/* ------------------------------------------------------------------ */
/*  DADOS DO EVENTO                                                    */
/* ------------------------------------------------------------------ */
const EVENTO = {
  inicio: '2026-12-14T08:00:00+02:00',
  fim: '2026-12-14T17:30:00+02:00',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Centro+Internacional+de+Confer%C3%AAncias+Joaquim+Chissano+Maputo',
  local: 'Centro Internacional de Conferências Joaquim Chissano',
  cidade: 'Maputo, Moçambique',
}

/* Rodapé — contactos e redes sociais da ANJE */
const CONTACTOS = {
  site: 'https://anje.org.mz/',
  telefone: '+258 84 336 6993',
  whatsapp: '+258 84 336 6993',
  whatsappAlt: '+258 84 019 5358',
}
// Coloque aqui os links das páginas da ANJE. Se ficar vazio, o ícone aparece sem link.
const REDES = {
  facebook: '',
  instagram: '',
  linkedin: '',
  whatsapp: 'https://wa.me/258843366993',
}
// Logótipo Limïntso (branco). Para não depender de outro site, copie o ficheiro
// para public/limintso-branco.webp e troque o endereço por '/limintso-branco.webp'.
const LIMINTSO_LOGO = 'https://bluesummer.limintso.vip/img/limintso-branco.webp'
const soDigitos = (n) => n.replace(/\D/g, '')

const T = {
  pt: {
    splashTag: 'Convite',
    abrir: 'Abrir convite',
    splashSub: 'A geração do “já” encontra-se em Maputo.',
    by: 'An invitation by',
    exclusivo: 'exclusivo para V. Ex.ª',
    dataCurta: 'Segunda-feira, 14.12.2026 · 08h00',
    conviteTitulo: 'O convite',
    saudacao: (n) => `Exmo(a). Senhor(a)${n ? ` ${n}` : ''},`,
    corpo1:
      'A Associação Nacional de Jovens Empresários (ANJE) tem a honra de convidar V. Ex.ª para a 12ª Conferência Nacional de Empreendedorismo, subordinada ao tema “Geração que Faz Moçambique Acontecer: A Era do Jovem de Resultados”.',
    corpo2: 'Será uma honra contar com a sua presença.',
    assinatura: 'A Direcção',
    assinaturaSub: 'Associação Nacional de Jovens Empresários',
    confirmar: 'Confirmar participação',
    nota: 'Este convite é pessoal e intransmissível. Confirme a sua participação até ao dia do evento.',
    sobreTitulo: 'Sobre a Conferência',
    sobre1:
      'Em diferentes sectores da economia e em diferentes pontos do país existe uma geração de jovens que deixou de esperar pelas condições ideais para começar. São jovens que transformam ideias em negócios, conhecimento em soluções, oportunidades em empresas e desafios em novas formas de criar valor.',
    sobre2:
      'Inspirada pelo lema do mandato “Por Uma ANJE Nossa: Mãos-à-obra”, a 12ª edição dá visibilidade, reconhecimento e escala aos resultados já alcançados pela juventude moçambicana, ligando jovens a parceiros, investidores e novas oportunidades.',
    sobreDestaque: 'Não somos a geração do “um dia”. Somos a geração do “já”.',
    stat1: 'Participantes',
    stat1d: 'Jovens empreendedores, startups, parceiros e decisores de todo o país.',
    stat2: 'Edição',
    stat2d: 'Conferência Nacional de Empreendedorismo da ANJE.',
    detalhes: 'Detalhes do evento',
    data: 'Data',
    dataLonga: 'Segunda-feira, 14 de Dezembro de 2026',
    hora: 'Horário',
    horaVal: '08h00 – 17h30',
    horaSub: 'Recomendamos chegar com antecedência para o registo',
    local: 'Local',
    verMapa: 'Ver no mapa',
    verMapaSub: 'Abrir no Google Maps',
    agenda: 'Adicionar à agenda',
    agendaSub: 'Guardar no calendário',
    contagem: 'Contagem decrescente',
    dias: 'Dias', horas: 'Horas', min: 'Min', seg: 'Seg',
    passou: 'Obrigado por ter estado connosco.',
    parceirosTitulo: 'Parceiros',
    parceirosSub: 'Instituições e marcas que apoiam a juventude empreendedora moçambicana.',
    faqTitulo: 'Perguntas Frequentes',
    faqSub: 'Tudo o que precisa de saber sobre a sua participação.',
    faq: [
      {
        q: 'Onde será realizado o evento?',
        a: 'A 12ª Conferência Nacional de Empreendedorismo realiza-se no Centro Internacional de Conferências Joaquim Chissano, em Maputo, Moçambique, na segunda-feira, 14 de Dezembro de 2026.',
      },
      {
        q: 'A que horas começa e termina a conferência?',
        a: 'A conferência decorre das 08h00 às 17h30. Recomendamos que chegue com alguma antecedência para efectuar o registo com tranquilidade.',
      },
      {
        q: 'Como confirmo a minha participação?',
        a: 'Basta carregar no botão “Confirmar participação” neste convite e preencher os seus dados. Pedimos que confirme até ao dia do evento.',
      },
      {
        q: 'Posso transferir o meu convite para outra pessoa?',
        a: 'Não. Este convite é pessoal e intransmissível e foi emitido em nome de V. Ex.ª.',
      },
    ],
    ctaTitulo: 'Faça Moçambique acontecer connosco',
    ctaSub: 'Confirme a sua presença e garanta o seu lugar na 12ª Conferência Nacional de Empreendedorismo.',
    modalTitulo: 'Confirmar participação',
    fNome: 'Nome completo',
    fContacto: 'Telefone ou e-mail',
    fOrg: 'Instituição / Empresa (opcional)',
    fVai: 'Estarei presente',
    fNaoVai: 'Não poderei estar presente',
    enviar: 'Enviar confirmação',
    fechar: 'Fechar',
    obrigadoSim: 'Presença confirmada! Esperamos por si no dia 14 de Dezembro.',
    obrigadoNao: 'Obrigado por nos informar. Sentiremos a sua falta.',
    pessoal: 'Convite pessoal e intransmissível',
    footDesc: 'A Associação Nacional de Jovens Empresários (ANJE). Por Uma ANJE Nossa: Mãos-à-obra!',
    redes: 'Redes sociais',
    contactos: 'Contactos',
    whats: 'WhatsApp',
    whatsAlt: 'WhatsApp alternativo',
  },
  en: {
    splashTag: 'Invitation',
    abrir: 'Open invitation',
    splashSub: 'The “now” generation meets in Maputo.',
    by: 'An invitation by',
    exclusivo: 'exclusively for you',
    dataCurta: 'Monday, 14.12.2026 · 8:00 AM',
    conviteTitulo: 'The invitation',
    saudacao: (n) => `Dear ${n || 'Sir/Madam'},`,
    corpo1:
      'The National Association of Young Entrepreneurs (ANJE) is honoured to invite you to the 12th National Entrepreneurship Conference, under the theme “The Generation Making Mozambique Happen: The Era of Young People Who Deliver Results”.',
    corpo2: 'It would be an honour to count on your presence.',
    assinatura: 'The Board',
    assinaturaSub: 'National Association of Young Entrepreneurs',
    confirmar: 'Confirm attendance',
    nota: 'This invitation is personal and non-transferable. Please confirm your attendance by the day of the event.',
    sobreTitulo: 'About the Conference',
    sobre1:
      'Across different sectors of the economy and different parts of the country, there is a generation of young people who stopped waiting for ideal conditions to begin. They turn ideas into businesses, knowledge into solutions, opportunities into companies and challenges into new ways of creating value.',
    sobre2:
      'Inspired by the mandate’s motto “Por Uma ANJE Nossa: Mãos-à-obra”, the 12th edition gives visibility, recognition and scale to the results already achieved by Mozambican youth, connecting young people with partners, investors and new opportunities.',
    sobreDestaque: 'We are not the “someday” generation. We are the “now” generation.',
    stat1: 'Participants',
    stat1d: 'Young entrepreneurs, startups, partners and decision-makers from across the country.',
    stat2: 'Edition',
    stat2d: 'ANJE National Entrepreneurship Conference.',
    detalhes: 'Event details',
    data: 'Date',
    dataLonga: 'Monday, 14 December 2026',
    hora: 'Time',
    horaVal: '8:00 AM – 5:30 PM',
    horaSub: 'We recommend arriving early for registration',
    local: 'Venue',
    verMapa: 'View on map',
    verMapaSub: 'Open in Google Maps',
    agenda: 'Add to calendar',
    agendaSub: 'Save the date',
    contagem: 'Countdown',
    dias: 'Days', horas: 'Hours', min: 'Min', seg: 'Sec',
    passou: 'Thank you for joining us.',
    parceirosTitulo: 'Partners',
    parceirosSub: 'Institutions and brands supporting young Mozambican entrepreneurs.',
    faqTitulo: 'Frequently Asked Questions',
    faqSub: 'Everything you need to know about attending.',
    faq: [
      {
        q: 'Where will the event take place?',
        a: 'The 12th National Entrepreneurship Conference takes place at the Joaquim Chissano International Conference Centre in Maputo, Mozambique, on Monday, 14 December 2026.',
      },
      {
        q: 'What time does the conference start and end?',
        a: 'The conference runs from 8:00 AM to 5:30 PM. We recommend arriving a little early so registration goes smoothly.',
      },
      {
        q: 'How do I confirm my attendance?',
        a: 'Just tap “Confirm attendance” on this invitation and fill in your details. Please confirm by the day of the event.',
      },
      {
        q: 'Can I transfer my invitation to someone else?',
        a: 'No. This invitation is personal, non-transferable and issued in your name.',
      },
    ],
    ctaTitulo: 'Make Mozambique happen with us',
    ctaSub: 'Confirm your attendance and secure your place at the 12th National Entrepreneurship Conference.',
    modalTitulo: 'Confirm attendance',
    fNome: 'Full name',
    fContacto: 'Phone or e-mail',
    fOrg: 'Institution / Company (optional)',
    fVai: 'I will attend',
    fNaoVai: 'I cannot attend',
    enviar: 'Send confirmation',
    fechar: 'Close',
    obrigadoSim: 'Attendance confirmed! We look forward to seeing you on 14 December.',
    obrigadoNao: 'Thank you for letting us know. You will be missed.',
    pessoal: 'Personal and non-transferable invitation',
    footDesc: 'The National Association of Young Entrepreneurs (ANJE). Por Uma ANJE Nossa: Mãos-à-obra!',
    redes: 'Social media',
    contactos: 'Contacts',
    whats: 'WhatsApp',
    whatsAlt: 'alternative WhatsApp',
  },
}

/* ------------------------------------------------------------------ */
/*  Ícones                                                             */
/* ------------------------------------------------------------------ */
const Icon = ({ d, size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{d}</svg>
)
const I = {
  phone: <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  wa: <><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3.6 9h16.8M3.6 15h16.8M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
  fb: <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3h2v9h3v-9h2.5l.5-3h-3V7a1 1 0 0 1 1-1h2z" />,
  ig: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></>,
  li: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M8 11v5M8 8v.01M12 16v-5M16 16v-3a2 2 0 0 0-4 0" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
  cal: <><rect x="3" y="4" width="18" height="17" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  ext: <><path d="M14 4h6v6M20 4l-9 9" /><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  check: <path d="m5 12 5 5 9-10" />,
}

/* ------------------------------------------------------------------ */
function useConvidado() {
  return useMemo(() => {
    const p = new URLSearchParams(window.location.search)
    return (p.get('nome') || p.get('n') || '').trim()
  }, [])
}

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, new Date(target).getTime() - now)
  return {
    done: diff === 0,
    d: Math.floor(diff / 864e5),
    h: Math.floor((diff / 36e5) % 24),
    m: Math.floor((diff / 6e4) % 60),
    s: Math.floor((diff / 1e3) % 60),
  }
}

function baixarICS() {
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Limintso//Convite ANJE//PT',
    'BEGIN:VEVENT',
    'UID:anje-12-conferencia-2026@limintso',
    'DTSTAMP:20261208T000000Z',
    'DTSTART:20261214T060000Z',
    'DTEND:20261214T153000Z',
    'SUMMARY:12ª Conferência Nacional de Empreendedorismo – ANJE',
    `LOCATION:${EVENTO.local}\\, ${EVENTO.cidade.replace(',', '\\,')}`,
    'DESCRIPTION:Geração que Faz Moçambique Acontecer: A Era do Jovem de Resultados',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'ANJE-12-Conferencia.ics' })
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function LimintsoLogo() {
  const [falhou, setFalhou] = useState(false)
  if (falhou) return <p className="foot__wordmark">LIMÏNTSO<small>WEB-CONVITES</small></p>
  return <img className="foot__llogo" src={LIMINTSO_LOGO} alt="Limïntso Web-Convites" onError={() => setFalhou(true)} />
}

/* ------------------------------------------------------------------ */
function Splash({ t, onOpen, closing }) {
  return (
    <div className={`splash ${closing ? 'splash--out' : ''}`}>
      <div className="splash__ring" aria-hidden="true" />
      <div className="splash__ring splash__ring--2" aria-hidden="true" />
      <img src={anjeLogo} alt="ANJE – Associação Nacional de Jovens Empresários" className="splash__logo" />
      <div className="splash__title">
        <span className="splash__num">12ª</span>
        <span className="splash__name">Conferência Nacional de <b>Empreendedorismo</b></span>
      </div>
      <div className="flagbar" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="splash__bottom">
        <span className="pill">{t.splashTag}</span>
        <button className="openbtn" onClick={onOpen}>
          <span>{t.abrir}</span>
          <span className="openbtn__arrow"><Icon d={I.arrow} size={20} /></span>
        </button>
        <p className="splash__sub">{t.splashSub}</p>
        <p className="by">{t.by} <b>LIMINTSO</b> <small>WEB-CONVITES</small></p>
      </div>
    </div>
  )
}

function RSVP({ t, nome, onClose }) {
  const [form, setForm] = useState({ nome, contacto: '', org: '', vai: 'sim' })
  const [enviado, setEnviado] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    // TODO Limintso: ligar aqui ao backend de confirmações (POST com `form`).
    setEnviado(true)
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="rsvp-t" onClick={onClose}>
      <div className="modal__card" onClick={(e) => e.stopPropagation()}>
        <button className="modal__x" onClick={onClose} aria-label={t.fechar}><Icon d={I.x} /></button>
        {enviado ? (
          <div className="modal__done">
            <span className="modal__check"><Icon d={I.check} size={30} /></span>
            <p>{form.vai === 'sim' ? t.obrigadoSim : t.obrigadoNao}</p>
            <button className="btn" onClick={onClose}>{t.fechar}</button>
          </div>
        ) : (
          <form onSubmit={submit}>
            <h3 id="rsvp-t">{t.modalTitulo}</h3>
            <label>{t.fNome}<input required value={form.nome} onChange={set('nome')} /></label>
            <label>{t.fContacto}<input required value={form.contacto} onChange={set('contacto')} /></label>
            <label>{t.fOrg}<input value={form.org} onChange={set('org')} /></label>
            <div className="choice">
              {[['sim', t.fVai], ['nao', t.fNaoVai]].map(([v, l]) => (
                <label key={v} className={form.vai === v ? 'on' : ''}>
                  <input type="radio" name="vai" value={v} checked={form.vai === v} onChange={set('vai')} />{l}
                </label>
              ))}
            </div>
            <button className="btn btn--full" type="submit">{t.enviar}<Icon d={I.arrow} size={18} /></button>
          </form>
        )}
      </div>
    </div>
  )
}

function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="faq">
      {items.map((it, i) => (
        <div key={i} className={`faq__item ${open === i ? 'is-open' : ''}`}>
          <button className="faq__q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
            <span>{it.q}</span><span className="faq__icon"><Icon d={I.plus} size={18} /></span>
          </button>
          <div className="faq__a"><div><p>{it.a}</p></div></div>
        </div>
      ))}
    </div>
  )
}

function Reveal({ children, className = '', as: Tag = 'section' }) {
  const [el, setEl] = useState(null)
  const [vis, setVis] = useState(false)
  useEffect(() => {
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setVis(true), io.disconnect()), { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [el])
  return <Tag ref={setEl} className={`reveal ${vis ? 'is-in' : ''} ${className}`}>{children}</Tag>
}

/* ------------------------------------------------------------------ */
export default function App() {
  const [lang, setLang] = useState('pt')
  const [stage, setStage] = useState('splash') // splash | closing | open
  const [rsvp, setRsvp] = useState(false)
  const nome = useConvidado()
  const t = T[lang]
  const cd = useCountdown(EVENTO.inicio)

  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => {
    document.body.style.overflow = stage !== 'open' || rsvp ? 'hidden' : ''
  }, [stage, rsvp])

  const abrir = () => { setStage('closing'); setTimeout(() => setStage('open'), 650) }

  return (
    <>
      {stage !== 'open' && <Splash t={t} onOpen={abrir} closing={stage === 'closing'} />}

      <header className="top">
        <div className="top__in">
        <img src={anjeLogo} alt="ANJE" className="top__logo" />
        <div className="lang" role="group" aria-label="Idioma / Language">
          {['pt', 'en'].map((l) => (
            <button key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
        </div>
      </header>

      <main>
        {/* HERO — imagem oficial, sem alterações */}
        <section className="hero">
          <div className="hero__frame">
          <img src={hero} alt="12ª Conferência Nacional de Empreendedorismo — Geração que Faz Moçambique Acontecer: A Era do Jovem de Resultados" className="hero__img" />
          </div>
          <div className="hero__meta">
            <p><span className="pill">{t.splashTag}</span> {t.exclusivo}</p>
            <p className="hero__date">{t.dataCurta}</p>
          </div>
        </section>

        <div className="wrap wrap--wide main-grid">
          <Reveal className="card card--convite">
            <h2 className="card__h"><Icon d={I.mail} />{t.conviteTitulo}</h2>
            <p className="saud">{t.saudacao(nome)}</p>
            <p className="body">{t.corpo1}</p>
            <p className="body">{t.corpo2}</p>
            <div className="sign"><b>{t.assinatura}</b><span>{t.assinaturaSub}</span></div>
            <button className="btn btn--full" onClick={() => setRsvp(true)}>
              {t.confirmar}<span className="btn__arrow"><Icon d={I.arrow} size={18} /></span>
            </button>
          </Reveal>

          <div className="note"><Icon d={I.info} size={20} /><p>{t.nota}</p></div>

          <Reveal className="about">
            <div className="about__text">
              <h2 className="sec__h">{t.sobreTitulo}</h2>
              <p className="body">{t.sobre1}</p>
              <p className="body">{t.sobre2}</p>
            </div>
            <div className="about__side">
            <p className="quote">{t.sobreDestaque}</p>
            <div className="stats">
              <div className="stat"><strong>1500</strong><b>{t.stat1}</b><span>{t.stat1d}</span></div>
              <div className="stat stat--alt"><strong>12ª</strong><b>{t.stat2}</b><span>{t.stat2d}</span></div>
            </div>
            </div>
          </Reveal>

          <Reveal className="card card--detalhes">
            <h2 className="card__h"><Icon d={I.info} />{t.detalhes}</h2>
            <ul className="details">
              <li><Icon d={I.cal} /><div><small>{t.data}</small><b>{t.dataLonga}</b></div></li>
              <li><Icon d={I.clock} /><div><small>{t.hora}</small><b>{t.horaVal}</b><span>{t.horaSub}</span></div></li>
              <li><Icon d={I.pin} /><div><small>{t.local}</small><b>{EVENTO.local}</b><span>{EVENTO.cidade}</span></div></li>
            </ul>
            <a className="action" href={EVENTO.mapa} target="_blank" rel="noopener noreferrer">
              <span className="action__ic"><Icon d={I.pin} /></span>
              <span><b>{t.verMapa}</b><small>{t.verMapaSub}</small></span>
              <Icon d={I.ext} size={18} />
            </a>
            <button className="action" onClick={baixarICS}>
              <span className="action__ic action__ic--soft"><Icon d={I.cal} /></span>
              <span><b>{t.agenda}</b><small>{t.agendaSub}</small></span>
              <Icon d={I.arrow} size={18} />
            </button>
          </Reveal>

          <Reveal className="count">
            <h2 className="sec__h sec__h--light">{t.contagem}</h2>
            {cd.done ? <p className="count__done">{t.passou}</p> : (
              <div className="count__grid">
                {[[cd.d, t.dias], [cd.h, t.horas], [cd.m, t.min], [cd.s, t.seg]].map(([v, l]) => (
                  <div key={l}><strong>{String(v).padStart(2, '0')}</strong><span>{l}</span></div>
                ))}
              </div>
            )}
            <div className="flagbar" aria-hidden="true"><i /><i /><i /><i /></div>
          </Reveal>
        </div>

        <Reveal className="partners">
          <div className="wrap wrap--wide partners__head">
            <h2 className="sec__h">{t.parceirosTitulo}</h2>
            <p className="sec__sub">{t.parceirosSub}</p>
          </div>
          <div className="marquee">
            <div className="marquee__track">
              {[...parceiros, ...parceiros].map((src, i) => (
                <div className="logo" key={i} aria-hidden={i >= parceiros.length}>
                  <img src={src} alt={i < parceiros.length ? `Parceiro ${i + 1}` : ''} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="wrap wrap--wide">
          <Reveal className="faq-sec">
            <div className="faq-sec__head">
              <h2 className="sec__h">{t.faqTitulo}</h2>
              <p className="sec__sub">{t.faqSub}</p>
            </div>
            <div className="faq-sec__grid">
              <Faq items={t.faq} />
              <div className="faq-sec__art" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="88" height="88" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2.5l2.4 1.6 2.9-.2 1.2 2.6 2.6 1.2-.2 2.9 1.6 2.4-1.6 2.4.2 2.9-2.6 1.2-1.2 2.6-2.9-.2L12 21.5l-2.4-1.6-2.9.2-1.2-2.6-2.6-1.2.2-2.9L1.5 12l1.6-2.4-.2-2.9 2.6-1.2 1.2-2.6 2.9.2z"/><path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 16.6h.01"/></svg>
                <div className="flagbar"><i /><i /><i /><i /></div>
              </div>
            </div>
          </Reveal>

          <Reveal className="cta">
            <h2>{t.ctaTitulo}</h2>
            <p>{t.ctaSub}</p>
            <button className="btn btn--light" onClick={() => setRsvp(true)}>
              {t.confirmar}<Icon d={I.arrow} size={18} />
            </button>
            <small>14 Dez 2026 — 08h00 · Maputo</small>
          </Reveal>
        </div>
      </main>

      <footer className="foot">
        <div className="foot__top">
          <div className="foot__brand">
            <img src={anjeLogo} alt="ANJE – Associação Nacional de Jovens Empresários" />
            <p className="foot__desc">{t.footDesc}</p>
          </div>
          <div className="foot__right">
            <ul className="foot__contacts">
              <li><Icon d={I.phone} size={18} /><a href={`tel:+${soDigitos(CONTACTOS.telefone)}`}>{CONTACTOS.telefone}</a></li>
              <li><Icon d={I.wa} size={18} /><a href={`https://wa.me/${soDigitos(CONTACTOS.whatsappAlt)}`} target="_blank" rel="noopener noreferrer">{CONTACTOS.whatsappAlt}</a></li>
              <li><Icon d={I.globe} size={18} /><a href={CONTACTOS.site} target="_blank" rel="noopener noreferrer">anje.org.mz</a></li>
            </ul>
            <div className="foot__social">
              {[['facebook', I.fb, 'Facebook'], ['instagram', I.ig, 'Instagram'], ['linkedin', I.li, 'LinkedIn'], ['whatsapp', I.wa, 'WhatsApp']].map(([k, ic, nome]) =>
                REDES[k] ? (
                  <a key={k} href={REDES[k]} target="_blank" rel="noopener noreferrer" aria-label={nome}><Icon d={ic} size={18} /></a>
                ) : (
                  <span key={k} aria-label={nome}><Icon d={ic} size={18} /></span>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="foot__limintso">
          <LimintsoLogo />
          <p className="foot__by">{t.by} <b>Limïntso</b></p>
        </div>

        <p className="foot__copy">© 2026 ANJE – Associação Nacional de Jovens Empresários · {t.pessoal}</p>
      </footer>

      {rsvp && <RSVP t={t} nome={nome} onClose={() => setRsvp(false)} />}
    </>
  )
}

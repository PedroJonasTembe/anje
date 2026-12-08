import { useEffect, useState } from 'react'
import { TXT } from './i18n.js'
import { EVENTO, PARCEIROS } from './evento.js'
import { getInvite, lerToken } from './api.js'
import { baixarICS } from './agenda.js'
import { Icon, I } from './components/Icon.jsx'
import Reveal from './components/Reveal.jsx'
import Splash from './components/Splash.jsx'
import Faq from './components/Faq.jsx'
import RsvpModal from './components/RsvpModal.jsx'
import Rodape from './components/Rodape.jsx'

/* ---------- convidado ----------
   /?token=XXXX  (também /c/XXXX e ?c=XXXX) → convite pessoal: o nome vem do internal3
   sem token → convite genérico ("Exmo(a). Senhor(a),")                          */
const TOKEN = lerToken()
const lerLang = () => (new URLSearchParams(window.location.search.slice(1).replace(/\?/g, '&')).get('lang') === 'en' ? 'en' : 'pt')

function useConvidado() {
  const [nome, setNome] = useState('')
  useEffect(() => {
    if (!TOKEN) return
    let cancelado = false
    getInvite(TOKEN)
      .then(({ convidado }) => !cancelado && setNome(convidado?.nome || ''))
      .catch(() => {}) // convite não encontrado: abre como convite genérico
    return () => { cancelado = true }
  }, [])
  return nome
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

export default function App() {
  const [lang, setLang] = useState(lerLang)
  const [stage, setStage] = useState('splash') // splash | closing | open
  const [rsvp, setRsvp] = useState(false)
  const nome = useConvidado()
  const t = TXT[lang]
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
        <img src="/img/anje-logo.png" alt="ANJE" className="top__logo" />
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
          <img src="/img/conferencia.jpeg" alt="12ª Conferência Nacional de Empreendedorismo — Geração que Faz Moçambique Acontecer: A Era do Jovem de Resultados" className="hero__img" />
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
            <button className="action" onClick={() => baixarICS(EVENTO)}>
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
              {[...PARCEIROS, ...PARCEIROS].map((src, i) => (
                <div className="logo" key={i} aria-hidden={i >= PARCEIROS.length}>
                  <img src={src} alt={i < PARCEIROS.length ? `Parceiro ${i + 1}` : ''} loading="lazy" />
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

      <Rodape t={t} />

      {rsvp && <RsvpModal t={t} lang={lang} nome={nome} token={TOKEN} onClose={() => setRsvp(false)} />}
    </>
  )
}

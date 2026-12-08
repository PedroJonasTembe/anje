import { useState } from 'react'
import { Icon, I } from './Icon.jsx'
import { EVENTO } from '../evento.js'
import { sendToSheet, respondInvite, guestIdFromToken, codigoLivre } from '../api.js'

// Janela "Confirmar participação" ligada ao backend da Limïntso:
//  1) grava a resposta na folha de confirmações (Google Sheet → Excel)
//  2) no convite pessoal (com token), regista a presença no internal3
export default function RsvpModal({ t, lang, nome, token, onClose }) {
  const [form, setForm] = useState({ nome, contacto: '', org: '', vai: 'sim' })
  const [estado, setEstado] = useState('form') // form | enviando | enviado
  const [erro, setErro] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setErro('')
    if (Date.now() > new Date(EVENTO.rsvpAte || EVENTO.inicio).getTime()) return setErro(t.prazo || t.erroRede)

    const contacto = form.contacto.trim()
    const dados = {
      nome: form.nome.trim(),
      presenca: form.vai,
      instituicao: form.org.trim(),
      cargo: '',
      email: contacto.includes('@') ? contacto : '',
      telefone: contacto.includes('@') ? '' : contacto,
      comentario: '',
      code: token || codigoLivre(),
      guestId: token ? guestIdFromToken(token) : '',
      lang,
      submittedAt: new Date().toISOString(),
    }

    setEstado('enviando')
    try {
      await sendToSheet(dados)
      if (token) await respondInvite(token, form.vai === 'sim')
      setEstado('enviado')
    } catch {
      setEstado('form')
      setErro(t.erroRede)
    }
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="rsvp-t" onClick={onClose}>
      <div className="modal__card" onClick={(e) => e.stopPropagation()}>
        <button className="modal__x" onClick={onClose} aria-label={t.fechar}><Icon d={I.x} /></button>
        {estado === 'enviado' ? (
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
            {erro && <p className="modal__erro" role="alert">{erro}</p>}
            <button className="btn btn--full" type="submit" disabled={estado === 'enviando'}>
              {estado === 'enviando' ? t.aEnviar : t.enviar}<Icon d={I.arrow} size={18} />
            </button>
          </form>
        )}
      </div>
    </div>
  )
}

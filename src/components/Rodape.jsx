import { Icon, I } from './Icon.jsx'
import { CONTACTOS, REDES, LIMINTSO_URL } from '../evento.js'

const soDigitos = (n) => n.replace(/\D/g, '')

// Rodapé: contactos da ANJE + assinatura Limïntso
export default function Rodape({ t }) {
  return (
    <footer className="foot">
      <div className="foot__top">
        <div className="foot__brand">
          <img src="/img/anje-logo.png" alt="ANJE – Associação Nacional de Jovens Empresários" />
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
        <a href={LIMINTSO_URL} target="_blank" rel="noopener noreferrer" aria-label="Limïntso Web-Convites">
          <img className="foot__llogo" src="/img/limintso-branco.webp" alt="Limïntso Web-Convites" />
        </a>
        <p className="foot__by">{t.by} <a href={LIMINTSO_URL} target="_blank" rel="noopener noreferrer"><b>Limïntso</b></a></p>
      </div>

      <p className="foot__copy">© 2026 ANJE – Associação Nacional de Jovens Empresários · {t.pessoal}</p>
    </footer>
  )
}

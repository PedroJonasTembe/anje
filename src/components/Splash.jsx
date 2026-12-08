import { Icon, I } from './Icon.jsx'
import { LIMINTSO_URL } from '../evento.js'

// Ecrã de entrada ("Abrir convite")
export default function Splash({ t, onOpen, closing }) {
  return (
    <div className={`splash ${closing ? 'splash--out' : ''}`}>
      <div className="splash__ring" aria-hidden="true" />
      <div className="splash__ring splash__ring--2" aria-hidden="true" />
      <img src="/img/anje-logo.png" alt="ANJE – Associação Nacional de Jovens Empresários" className="splash__logo" />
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
        <p className="by">{t.by} <a href={LIMINTSO_URL} target="_blank" rel="noopener noreferrer"><b>LIMINTSO</b> <small>WEB-CONVITES</small></a></p>
      </div>
    </div>
  )
}

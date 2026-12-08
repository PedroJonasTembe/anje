import { useState } from 'react'
import { Icon, I } from './Icon.jsx'

// Perguntas frequentes (textos em i18n.js → faq)
export default function Faq({ items }) {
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

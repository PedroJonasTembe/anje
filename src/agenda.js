// "Adicionar à agenda": descarrega um ficheiro .ics com os dados do evento
export function baixarICS(ev) {
  const f = (d) => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
  const ics = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Limintso//Convite ANJE//PT',
    'BEGIN:VEVENT',
    `UID:${ev.id}@limintso`,
    `DTSTAMP:${f(Date.now())}`,
    `DTSTART:${f(ev.inicio)}`,
    `DTEND:${f(ev.fim)}`,
    'SUMMARY:12ª Conferência Nacional de Empreendedorismo – ANJE',
    `LOCATION:${ev.local}\\, ${ev.cidade.replace(',', '\\,')}`,
    'DESCRIPTION:Geração que Faz Moçambique Acontecer: A Era do Jovem de Resultados',
    'END:VEVENT', 'END:VCALENDAR',
  ].join('\r\n')
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }))
  const a = Object.assign(document.createElement('a'), { href: url, download: 'ANJE-12-Conferencia.ics' })
  document.body.appendChild(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

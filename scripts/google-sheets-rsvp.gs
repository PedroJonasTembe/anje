/**
 * Recebe as confirmações do convite da 12ª Conferência Nacional de Empreendedorismo (ANJE) e grava-as numa Google Sheet
 * (descarregável como Excel: Ficheiro → Transferir → Microsoft Excel .xlsx).
 *
 * Instalação:
 *  1. Criar uma Google Sheet nova → Extensões → Apps Script.
 *  2. Colar este ficheiro, guardar.
 *  3. Implementar → Nova implementação → Tipo "Aplicação Web"
 *     Executar como: "Eu" · Quem tem acesso: "Qualquer pessoa".
 *  4. Copiar o URL da aplicação web para VITE_RSVP_ENDPOINT no .env do site e fazer novo build.
 *
 * Ao alterar o script: Implementar → Gerir implementações → editar → Nova versão
 * (assim o URL mantém-se).
 */

const SHEET_NAME = 'Confirmações'

const COLUMNS = [
  ['Data / hora', (d) => new Date(d.submittedAt || Date.now())],
  ['Código', (d) => d.code],
  ['ID convidado', (d) => d.guestId],
  ['Nome completo', (d) => d.nome],
  ['Presença', (d) => (d.presenca === 'sim' ? 'Sim' : d.presenca === 'nao' ? 'Não' : '')],
  ['Instituição / Departamento', (d) => d.instituicao],
  ['Cargo / Função', (d) => d.cargo],
  ['Email', (d) => d.email],
  ['Telefone', (d) => d.telefone],
  ['Idioma', (d) => d.lang],
  ['Comentário', (d) => String(d.comentario || '').slice(0, 280)],
]

// Coluna a seguir às de cima, gerida pela organização: "Não" esconde o comentário do mural.
// Fica "Sim" por omissão e não é alterada quando o convidado corrige os dados.
const COL_MURAL = COLUMNS.length + 1
const MURAL_MAX = 60

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.waitLock(10000)
  try {
    const data = JSON.parse(e.postData.contents)
    const ss = SpreadsheetApp.getActiveSpreadsheet()
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME)

    // Cabeçalho (reescrito sempre, para folhas criadas antes das colunas novas)
    sheet.getRange(1, 1, 1, COL_MURAL).setValues([[...COLUMNS.map(([title]) => title), 'Mostrar no mural']]).setFontWeight('bold')
    sheet.setFrozenRows(1)

    const row = COLUMNS.map(([, get]) => get(data) ?? '')

    // "Corrigir dados": actualiza a linha com o mesmo código em vez de duplicar
    const last = sheet.getLastRow()
    let target = 0
    if (data.code && last > 1) {
      const codes = sheet.getRange(2, 2, last - 1, 1).getValues().map((r) => r[0])
      const i = codes.indexOf(data.code)
      if (i >= 0) target = i + 2
    }
    if (!target) target = Math.max(sheet.getLastRow(), 1) + 1
    sheet.getRange(target, 1, 1, row.length).setValues([row])
    const mural = sheet.getRange(target, COL_MURAL)
    if (!mural.getValue()) mural.setValue('Sim')

    return json({ ok: true })
  } catch (err) {
    return json({ ok: false, error: String(err) })
  } finally {
    lock.releaseLock()
  }
}

// GET ?accao=comentarios → mural: { ok, comentarios: [{ nome, texto, data }] }, mais recentes primeiro.
// Verificação: abrir o URL /exec no browser deve mostrar {"ok":true,...}.
// Se aparecer "Acesso negado", a implementação não está com acesso "Qualquer pessoa".
function doGet(e) {
  if (e && e.parameter && e.parameter.accao === 'comentarios') return json({ ok: true, comentarios: lerComentarios() })
  return json({ ok: true, service: 'anje-rsvp' })
}

function lerComentarios() {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME)
  if (!sheet || sheet.getLastRow() < 2) return []
  const iNome = COLUMNS.findIndex(([t]) => t === 'Nome completo')
  const iTexto = COLUMNS.findIndex(([t]) => t === 'Comentário')
  return sheet
    .getRange(2, 1, sheet.getLastRow() - 1, COL_MURAL)
    .getValues()
    .filter((r) => String(r[iTexto]).trim() && String(r[COL_MURAL - 1]).trim().toLowerCase() !== 'não')
    .map((r) => ({ nome: String(r[iNome]).trim(), texto: String(r[iTexto]).trim(), data: r[0] instanceof Date ? r[0].toISOString() : '' }))
    .sort((a, b) => (b.data > a.data ? 1 : -1))
    .slice(0, MURAL_MAX)
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}

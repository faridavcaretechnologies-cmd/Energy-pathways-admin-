export function draftKey(sheet) { return 'mp.admin.inputs.v1.' + sheet; }
export function readDraft(sheet) {
  try { return JSON.parse(sessionStorage.getItem(draftKey(sheet))) || {}; } catch { return {}; }
}

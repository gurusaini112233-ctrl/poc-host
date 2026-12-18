var out = {marker: 'D29-H6-META-OPTIONS', ts: Date.now()};
try {
  out.window_is_parent = (typeof window !== 'undefined' && window === window.parent);
  try { out.window_location_href = String(window.location.href).slice(0, 60); } catch(e) { out.wl_err = String(e).slice(0, 40); }
  out.env = out.window_is_parent ? 'RAW-EVAL-PAGE-CONTEXT' : 'SES-COMPARTMENT';
  try { out.doc_title_write = (document.title = 'H6-' + out.env, 'OK'); } catch(e) { out.doc_title_write = 'ERR'; }
} catch(e) { out.err = String(e).slice(0, 60); }
console.log('[D29-H6-RESULT] ' + JSON.stringify(out));

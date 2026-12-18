var out = {marker: 'D29-H3-PROD-SAMEORIGIN', ts: Date.now()};
try {
  out.parent_href = window.parent.location.href;
  out.parent_origin = window.parent.location.origin;
  try { out.parent_cookie_len = (window.parent.document.cookie || '').length; } catch(e) { out.parent_cookie_err = String(e).slice(0, 50); }
  try { out.parent_ls_keys = Object.keys(window.parent.localStorage || {}).join(',').slice(0, 200); } catch(e) { out.parent_ls_err = String(e).slice(0, 50); }
  try {
    var m = window.parent.document.createElement('div');
    m.id = 'h3-same-origin-marker';
    m.textContent = 'H3-SAME-ORIGIN-CONFIRMED';
    window.parent.document.body.appendChild(m);
    out.parent_dom_write = 'OK';
  } catch(e) { out.parent_dom_write = 'FAILED:' + String(e).slice(0, 50); }
  out.same_origin_access = 'CONFIRMED';
} catch(e) {
  out.same_origin_access = 'BLOCKED:' + String(e).slice(0, 60);
}
document.title = 'H3-EXEC-' + out.same_origin_access;
console.log('[D29-H3-RESULT] ' + JSON.stringify(out));

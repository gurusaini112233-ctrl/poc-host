// [AGENT-D] H-D3 prod execution probe v2 - benign; proves execution + same-origin parent DOM write
(function(){
  var out = {marker: 'D29-H3-PROD-EXEC', v: 2, ts: Date.now(), self_origin: location.origin,
             parent_origin_access: 'BLOCKED', parent_cookie_len: -1, parent_ls_keys: []};
  try {
    out.parent_location = window.parent.location.href;
    out.parent_origin_access = (window.parent.location.origin === 'https://my.matterport.com') ? 'SAME-ORIGIN-READ' : 'read:' + window.parent.location.origin;
    try { out.parent_cookie_len = (window.parent.document.cookie || '').length; } catch(e) { out.parent_cookie_len = 'err:' + String(e).slice(0, 40); }
    try { out.parent_ls_keys = Object.keys(window.parent.localStorage || {}); } catch(e) { out.parent_ls_keys = 'err'; }
    // the definitive same-origin proof: WRITE into the parent page's DOM + title
    window.parent.document.title = 'H3-SAME-ORIGIN-DOM-WRITE';
    var m = window.parent.document.createElement('div');
    m.id = 'h3-same-origin-marker';
    m.textContent = 'H3-SAME-ORIGIN ' + JSON.stringify(out);
    window.parent.document.body.appendChild(m);
    out.parent_dom_write = 'OK';
  } catch(e) {
    out.parent_origin_access = 'BLOCKED:' + String(e).slice(0, 60);
    out.parent_dom_write = 'FAILED';
  }
  console.log('[D29-H3-PROD-EXEC] ' + JSON.stringify(out));
})();

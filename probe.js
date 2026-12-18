// [AGENT-D] H-D3 prod execution probe - benign, console-reporting only
(function(){
  var out = {marker: 'D29-H3-PROD-EXEC', ts: Date.now(), self_origin: location.origin,
             parent_origin_access: 'BLOCKED', parent_cookie_len: -1, parent_ls_keys: []};
  try {
    out.parent_location = window.parent.location.href;
    out.parent_origin_access = (window.parent.location.origin === 'https://my.matterport.com') ? 'SAME-ORIGIN-READ' : 'read:'+window.parent.location.origin;
    try { out.parent_cookie_len = (window.parent.document.cookie || '').length; } catch(e) { out.parent_cookie_len = 'err:'+String(e).slice(0,40); }
    try { out.parent_ls_keys = Object.keys(window.parent.localStorage || {}); } catch(e) { out.parent_ls_keys = 'err'; }
  } catch(e) { out.parent_origin_access = 'BLOCKED:'+String(e).slice(0,60); }
  console.log('[D29-H3-PROD-EXEC] ' + JSON.stringify(out));
})();

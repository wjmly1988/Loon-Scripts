// S1Fun v3.0 — diagnostic logs never include post content or credentials.
(function () {
  const log = s => console.log('[S1Fun v3] ' + s);
  try {
    const method = String($request.method || '').toUpperCase();
    if (method !== 'POST') { $done({}); return; }
    log('POST triggered');
    const body = $request.body;
    if (typeof body !== 'string' || !body.length) { log('No text body; type=' + typeof body); $done({}); return; }
    let found = false, changed = false;
    const result = body.replace(/(^|&)message=([^&]*)/g, (all, prefix, encoded) => {
      found = true;
      try {
        const message = decodeURIComponent(encoded.replace(/\+/g, ' '));
        const cleaned = message.replace(/(?:\r?\n[ \t]*)*[-—–－]{1,4}\s*来自\s*\[url=https?:\/\/s1fun\.koalcat\.com\/?\]S1Fun\[\/url\]\s*$/i, '');
        if (cleaned === message) return all;
        changed = true;
        return prefix + 'message=' + encodeURIComponent(cleaned);
      } catch (_) { log('Message decoding failed'); return all; }
    });
    log(!found ? 'Message field not found' : changed ? 'Signature removed' : 'Signature not matched');
    $done(changed ? {body: result} : {});
  } catch (_) { log('Unexpected script error'); $done({}); }
})();

// S1Fun v4.0 — silent mode.
(function () {
  try {
    const method = String($request.method || '').toUpperCase();
    if (method !== 'POST') { $done({}); return; }
    const body = $request.body;
    if (typeof body !== 'string' || !body.length) { $done({}); return; }
    let changed = false;
    const result = body.replace(/(^|&)message=([^&]*)/g, (all, prefix, encoded) => {
      try {
        const message = decodeURIComponent(encoded.replace(/\+/g, ' '));
        const cleaned = message.replace(/(?:\r?\n[ \t]*)*[-—–－]{1,4}\s*来自\s*\[url=https?:\/\/s1fun\.koalcat\.com\/?\]S1Fun\[\/url\]\s*$/i, '');
        if (cleaned === message) return all;
        changed = true;
        return prefix + 'message=' + encodeURIComponent(cleaned);
      } catch (_) { return all; }
    });
    $done(changed ? {body: result} : {});
  } catch (_) { $done({}); }
})();

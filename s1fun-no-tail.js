// S1Fun: remove only the trailing client signature from post messages.
let body = $request.body;
if ($request.method === 'POST' && typeof body === 'string') {
  body = body.replace(/(^|&)message=([^&]*)/g, function (all, prefix, encoded) {
    try {
      const message = decodeURIComponent(encoded.replace(/\+/g, ' '));
      const cleaned = message.replace(/(?:\r?\n[ \t]*)*——[ \t]*来自[ \t]*\[url=https:\/\/s1fun\.koalcat\.com\/?\]S1Fun\[\/url\][ \t\r\n]*$/i, '');
      if (cleaned === message) return all;
      return prefix + 'message=' + encodeURIComponent(cleaned);
    } catch (e) { return all; }
  });
  $done({body: body});
} else { $done({}); }

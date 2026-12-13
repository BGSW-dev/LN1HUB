(function () {
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const getLangVal = (obj, lang) => {
    if (typeof obj === 'string') return obj;
    if (!obj) return '';
    if (Object.prototype.hasOwnProperty.call(obj, lang)) return obj[lang] || '';
    return obj.ru ?? obj.en ?? '';
  };

  const videoEmbed = (url) => {
    if (!url) return null;
    try {
      const u = new URL(url);
      const host = u.hostname.replace(/^(www\.|m\.)/, '');
      let id;
      if (host === 'youtu.be') id = u.pathname.slice(1);
      else if (host === 'youtube.com') {
        if (u.pathname === '/watch') id = u.searchParams.get('v');
        else if (['embed', 'shorts', 'live', 'v'].includes(u.pathname.split('/')[1])) id = u.pathname.split('/')[2];
      }
      if (id && /^[\w-]{11}$/.test(id)) return 'https://www.youtube-nocookie.com/embed/' + id;
      if (host === 'twitch.tv') {
        const m = u.pathname.match(/^\/videos\/(\d+)/);
        if (m) return 'https://player.twitch.tv/?video=' + m[1] + '&parent=' + location.hostname + '&autoplay=false';
      }
      if (host === 'rutube.ru') {
        const parts = u.pathname.split('/').filter(Boolean);
        if (parts[0] === 'video' && /^[0-9a-f]{32}$/i.test(parts[1] || '')) return 'https://rutube.ru/play/embed/' + parts[1];
      }
    } catch (e) {}
    return null;
  };

  window.LNShared = { esc, getLangVal, videoEmbed };
})();

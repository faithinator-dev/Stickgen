(() => {
  'use strict';
  const icons = {
    play:'<path d="M8 5.5v13l10-6.5z"/>',
    pause:'<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>',
    restart:'<path d="M3 11a9 9 0 1 1 2.7 6.4"/><path d="M3 4v7h7"/>',
    previous:'<path d="M6 5v14"/><path d="m18 6-9 6 9 6z"/>',
    next:'<path d="M18 5v14"/><path d="m6 6 9 6-9 6z"/>',
    record:'<circle cx="12" cy="12" r="6"/>',
    back:'<path d="M9 7 4 12l5 5"/><path d="M4 12h10a6 6 0 0 1 6 6"/>',
    forward:'<path d="m15 7 5 5-5 5"/><path d="M20 12H10a6 6 0 0 0-6 6"/>',
    fullscreen:'<path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M3 16v3a2 2 0 0 0 2 2h3"/>',
    portrait:'<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18.5h2"/>',
    landscape:'<rect x="2.5" y="7" width="19" height="10" rx="2"/><path d="M18.5 11v2"/>'
  };
  function setIcon(id, key, label) {
    const button = document.getElementById(id);
    if (!button || !icons[key]) return;
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + icons[key] + '</svg>';
    button.classList.add('sg-icon-control');
    button.setAttribute('aria-label', label);
    button.setAttribute('title', label);
    button.setAttribute('type', 'button');
  }
  function apply() {
    setIcon('pp','play','Play');
    setIcon('pause','pause','Pause');
    setIcon('restart','restart','Restart video');
    setIcon('prev','previous','Previous scene');
    setIcon('next','next','Next scene');
    setIcon('rec','record','Record and download video');
    setIcon('sg-skip-back','back','Back five seconds');
    setIcon('sg-skip-forward','forward','Forward five seconds');
    setIcon('sg-fullscreen','fullscreen','Toggle full screen');
    const orientation = document.getElementById('sg-orientation');
    if (orientation) {
      const portrait = orientation.classList.contains('selected') || document.getElementById('sg-preview-frame')?.classList.contains('portrait');
      setIcon('sg-orientation',portrait?'landscape':'portrait','Toggle video orientation');
    }
    if (orientation) {
      orientation.addEventListener('click', () => window.setTimeout(() => {
        const isPortrait = document.getElementById('sg-preview-frame')?.classList.contains('portrait');
        setIcon('sg-orientation',isPortrait?'landscape':'portrait','Toggle video orientation');
      },0));
    }
    const preview = document.getElementById('sg-preview-frame');
    if (preview && window.MutationObserver) {
      new MutationObserver(() => {
        const isPortrait = preview.classList.contains('portrait');
        setIcon('sg-orientation',isPortrait?'landscape':'portrait','Toggle video orientation');
      }).observe(preview,{attributes:true,attributeFilter:['class']});
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',apply,{once:true});
  else apply();
})();
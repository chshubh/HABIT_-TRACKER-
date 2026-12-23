const style=document.createElement('style');
style.textContent='ytd-browse[page-subtype="home"],ytd-watch-next-secondary-results-renderer,ytd-reel-shelf-renderer,ytd-rich-shelf-renderer[is-shorts]{display:none!important}';
const apply=on=>on?document.documentElement.append(style):style.remove();
chrome.storage.local.get('on').then(v=>apply(v.on));
chrome.storage.onChanged.addListener(c=>c.on&&apply(c.on.newValue));

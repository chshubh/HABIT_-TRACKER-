const SITES=['instagram.com','facebook.com','x.com','twitter.com','reddit.com','snapchat.com','netflix.com','youtube.com/shorts'];
const show=on=>{s.textContent=on?'Focus is on':'Focus is off';b.textContent=on?'Stop focus':'Start focus'};
const s=document.getElementById('s'),b=document.getElementById('b');
chrome.storage.local.get('on').then(v=>show(v.on));
b.onclick=async()=>{
 const on=!(await chrome.storage.local.get('on')).on;
 await chrome.declarativeNetRequest.updateDynamicRules({removeRuleIds:SITES.map((_,i)=>i+1),
  addRules:on?SITES.map((x,i)=>({id:i+1,action:{type:'block'},condition:{urlFilter:'||'+x,resourceTypes:['main_frame']}})):[]});
 const n=chrome.contentSettings.notifications;
 await n.clear({});
 if(on){await n.set({primaryPattern:'<all_urls>',setting:'block'});await n.set({primaryPattern:'https://web.whatsapp.com/*',setting:'allow'})}
 await chrome.storage.local.set({on});show(on);
};

/* Tawk.to 即時對話（訪客免註冊）
   隱藏 Tawk 預設圓形圖示，改用和 LINE 同款的圓角長條按鈕「Instant Talk」，放在左下角。 */
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
Tawk_API.customStyle={visibility:{desktop:{position:"bl",xOffset:20,yOffset:84},mobile:{position:"bl",xOffset:8,yOffset:68}}};
(function(){
var css=document.createElement('style');
css.textContent='.tk-fab{position:fixed;left:20px;bottom:20px;z-index:80;display:flex;align-items:center;gap:8px;background:#2F7FA3;color:#fff;border:0;cursor:pointer;font-family:inherit;padding:12px 18px 12px 14px;border-radius:999px;font-size:14px;font-weight:500;letter-spacing:.06em;line-height:1.2;box-shadow:0 4px 14px rgba(0,0,0,.22);transition:transform .2s,box-shadow .2s}.tk-fab:hover{transform:translateY(-2px);box-shadow:0 6px 18px rgba(0,0,0,.28)}.tk-fab svg{width:22px;height:22px;flex:none}@media (max-width:600px){.tk-fab{left:14px;bottom:14px;padding:11px 16px 11px 12px}}';
document.head.appendChild(css);
var b=document.createElement('button');b.type='button';b.className='tk-fab';b.setAttribute('aria-label','Instant Talk');
b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H9l-5 4v-4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="currentColor"/></svg><span>Instant Talk</span>';
var open=false;
b.onclick=function(){try{if(open){Tawk_API.minimize();}else{Tawk_API.showWidget();Tawk_API.maximize();}}catch(e){}};
function add(){document.body.appendChild(b)}
if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
Tawk_API.onLoad=function(){Tawk_API.hideWidget();};
Tawk_API.onChatMaximized=function(){open=true;};
Tawk_API.onChatMinimized=function(){open=false;Tawk_API.hideWidget();};
Tawk_API.onChatHidden=function(){open=false;};
})();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/6b1cf2de8899fc43c475ab73/1k9kh9e89';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();

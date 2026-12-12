/* Tawk.to 即時對話（訪客免註冊）— 位置：左下角，避免與右下角 LINE 按鈕重疊 */
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
Tawk_API.customStyle={visibility:{desktop:{position:'bl',xOffset:20,yOffset:20},mobile:{position:'bl',xOffset:8,yOffset:8}}};
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/6b1cf2de8899fc43c475ab73/1k9kh9e89';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();

/* 對話框旁的文字標籤：即時通訊 Instant Talk */
(function(){
var css=document.createElement('style');
css.textContent='.tk-label{position:fixed;left:86px;bottom:30px;z-index:999998;display:flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;background:#fff;color:#222;font:500 13px/1.2 "Noto Sans TC","Inter",sans-serif;letter-spacing:.04em;box-shadow:0 2px 10px rgba(0,0,0,.18);cursor:pointer;border:0;white-space:nowrap}.tk-label b{font-weight:500;color:#3B8905}@media (max-width:900px){.tk-label{left:62px;bottom:20px;padding:8px 12px;font-size:12px}}';
document.head.appendChild(css);
var b=document.createElement('button');b.type='button';b.className='tk-label';b.setAttribute('aria-label','即時通訊 Instant Talk');
b.innerHTML='即時通訊 <b>Instant Talk</b>';
b.onclick=function(){try{Tawk_API.toggle();}catch(e){}};
function add(){document.body.appendChild(b);}
if(document.body)add();else document.addEventListener('DOMContentLoaded',add);
Tawk_API.onChatMaximized=function(){b.style.display='none';};
Tawk_API.onChatMinimized=function(){b.style.display='flex';};
Tawk_API.onChatHidden=function(){b.style.display='none';};
})();

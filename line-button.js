/* LINE 官方帳號浮動按鈕
   只要把下面 LINE_ID 填成你的官方帳號 ID（含 @，例如 '@123abcde'），按鈕就會出現在全站右下角。
   留空時不顯示。 */
(function(){
  var LINE_ID = '@148wjrbf';
  if(!LINE_ID) return;
  var a=document.createElement('a');
  a.className='line-fab';
  a.href='https://line.me/R/ti/p/'+encodeURIComponent(LINE_ID);
  a.target='_blank'; a.rel='noopener';
  a.setAttribute('aria-label','LINE 傳圖詢價');
  a.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3C6.8 3 2.6 6.4 2.6 10.6c0 3.7 3.3 6.8 7.7 7.4.3.1.7.2.8.5.1.3.1.7 0 1l-.1.9c0 .3-.2 1.1 1 .6s6.2-3.7 8.4-6.3c1.5-1.7 2.2-3.4 2.2-5.1C22.6 6.4 18.4 3 12 3z" fill="currentColor"/></svg><span>LINE 傳圖詢價</span>';
  function add(){document.body.appendChild(a)}
  if(document.body) add(); else document.addEventListener('DOMContentLoaded',add);
})();

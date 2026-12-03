/* Подмена Telegram для показа: настоящая программа получает этот объект от самого Telegram */
(function(){var H={},bh=[],vis=false;function dark(){var t=document.documentElement.getAttribute('data-theme');return t?t=='dark':matchMedia('(prefers-color-scheme:dark)').matches}
function lab(){var b=document.getElementById('bk');if(b){b.textContent=vis?'Назад':'Закрыть';b.style.visibility=vis||innerWidth<=860?'':'hidden'}}
var tw={initData:'demo',initDataUnsafe:{},themeParams:{},colorScheme:dark()?'dark':'light',isVersionAtLeast:function(){return true},ready:function(){},expand:function(){},disableVerticalSwipes:function(){},onEvent:function(k,f){(H[k]=H[k]||[]).push(f)},offEvent:function(k,f){H[k]=(H[k]||[]).filter(function(x){return x!=f})},
BackButton:{onClick:function(f){bh.push(f)},offClick:function(f){bh=bh.filter(function(x){return x!=f})},show:function(){vis=true;lab()},hide:function(){vis=false;lab()}}};
window.Telegram={WebApp:tw};window.__back=function(){if(vis){bh.forEach(function(f){f()});return true}return false};window.addEventListener('resize',lab);
function th(){tw.colorScheme=dark()?'dark':'light';(H.themeChanged||[]).forEach(function(f){f()})}
new MutationObserver(th).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',th)})();

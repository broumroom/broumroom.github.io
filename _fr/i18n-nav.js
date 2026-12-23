(function(){
  function loc(p){var m=p.match(/^\/(es|en)(\/|$)/);return m?m[1]:'ca';}
  var here=loc(location.pathname);
  function target(lang){var rest=location.pathname.replace(/^\/(es|en)(?=\/|$)/,'')||'/';
    return (lang==='ca'?'':'/'+lang)+(rest==='/'&&lang!=='ca'?'/':rest)+location.hash;}
  document.addEventListener('click',function(e){
    var li=e.target&&e.target.closest&&e.target.closest('li[role=option]'); if(!li) return;
    var t=(li.textContent||'').trim().toLowerCase(); if(!/^(ca|es|en)$/.test(t)) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    if(t!==here) location.href=target(t);
  },true);
  setInterval(function(){ if(loc(location.pathname)!==here){ here=loc(location.pathname); location.replace(location.href);} },400);
})();

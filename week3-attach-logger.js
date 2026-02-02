// Attach document-level listeners that forward events to ProjectLogger
document.addEventListener('DOMContentLoaded', function (){
  const logEl = document.getElementById('projectLogs');
  const clearBtn = document.getElementById('clearLogsBtn');
  if (!window.ProjectLogger) return;

  function describeTarget(t){
    if(!t) return '';
    let desc = t.tagName ? t.tagName.toLowerCase() : 'node';
    if(t.id) desc += `#${t.id}`;
    if(t.className && typeof t.className === 'string' && t.className.trim()) desc += `.${t.className.trim().split(/\s+/).join('.')}`;
    if(t.innerText && t.innerText.length && desc.length < 60) desc += ` (${t.innerText.trim().slice(0,40)})`;
    return desc;
  }

  function handle(ev){
    try{
      const details = { target: describeTarget(ev.target) };
      if(ev.type === 'keydown' || ev.type === 'keyup') details.key = ev.key || null;
      if(ev.type === 'input' || ev.type === 'change') details.value = ev.target && ev.target.value;
      if(ev.type === 'scroll') details.scrollTop = (ev.target && ev.target.scrollTop) || document.documentElement.scrollTop || window.scrollY;
      if(ev.type === 'contextmenu') details.client = { x: ev.clientX, y: ev.clientY };

      window.ProjectLogger.logEvent(ev.type, details);
      window.ProjectLogger.renderTo(logEl);
    }catch(e){ console.error('logger attach error', e); }
  }

  ['click','dblclick','contextmenu','input','change','keydown','keyup','focusin','focusout','scroll','mouseover','mouseout'].forEach(function(t){
    document.addEventListener(t, handle, true);
  });

  if(clearBtn){
    clearBtn.addEventListener('click', function(){
      window.ProjectLogger.clearLogs();
      window.ProjectLogger.renderTo(logEl);
    });
  }

  window.ProjectLogger.renderTo(logEl);
});

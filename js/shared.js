export function setStatus(el,msg,type=""){if(!el)return;el.textContent=msg;el.className="status "+type}
export function makeCode(){return String(Math.floor(100000+Math.random()*900000))}
export function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
export function getParam(name){return new URLSearchParams(location.search).get(name)}
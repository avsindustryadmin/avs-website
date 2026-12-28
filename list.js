const s=document.currentScript.dataset.src,L=document.getElementById('list');
const el=(t,x,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;return e};
fetch(s).then(r=>r.json()).then(d=>{if(!d.items.length)L.append(el('p','Articles coming soon.'));d.items.forEach(i=>{const c=el('article','','card');
if(!s.includes('blog')){if(i.image){const m=el('img');m.src=i.image;m.alt=i.name;m.loading='lazy';c.append(m)}else c.append(el('div','Photo coming soon','ph'))}
c.append(el('h3',i.name||i.title));if(i.date)c.append(el('p',i.date));c.append(el('p',i.text,'spec'));
if(s.includes('products')){c.append(el('p',i.specs||'Specifications on request','spec'));const a=el('a','Request a quote');a.href='contact.html';c.append(a)}L.append(c)})});
const get=f=>fetch('data/'+f+'.json').then(r=>r.json()).then(d=>d.items);
get('projects').then(l=>l.forEach(p=>{const r=document.getElementById('rows').insertRow();r.insertCell().textContent=p.name;const c=r.insertCell();c.textContent=p.text;c.className='spec'}));
get('gallery').then(l=>l.forEach(p=>{const c=document.createElement('figure');c.className='card';
const m=document.createElement(p.image?'img':'div');if(p.image){m.src=p.image;m.alt=p.caption||'Project photo';m.loading='lazy'}else{m.className='ph';m.textContent='Photo coming soon'}
const t=document.createElement('figcaption');t.textContent=p.caption||'';c.append(m,t);document.getElementById('photos').append(c)}));

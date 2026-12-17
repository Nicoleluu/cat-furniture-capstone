const scenarios={40:[10.30,10.71],60:[8.04,8.50],70:[7.00,7.43],100:[5.32,5.56]};
document.querySelectorAll('input[name=width]').forEach(input=>input.addEventListener('change',()=>{const [raw,corrected]=scenarios[input.value];document.getElementById('raw-area').textContent=raw.toFixed(2)+' m²';document.getElementById('corrected-area').textContent=corrected.toFixed(2)+' m²';document.getElementById('raw-bar').style.width=(raw/12*100)+'%';document.getElementById('corrected-bar').style.width=(corrected/12*100)+'%';document.getElementById('route-note').textContent=Number(input.value)>60?'At least one route fails: the corrected dining approach narrows to 68.5 cm.':'All six routes pass the configured width check.'}));
const sections=[...document.querySelectorAll('main [id]')].filter(s=>['problem','proposal','experiments','next','references'].includes(s.id));
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}},{rootMargin:'-10% 0px -60% 0px'});sections.forEach(s=>observer.observe(s));}

const dialog=document.getElementById('image-dialog');
function expandImage(src,alt){document.getElementById('expanded-image').src=src;document.getElementById('expanded-image').alt=alt;document.getElementById('dialog-caption').textContent=alt;dialog.showModal();}
document.querySelectorAll('.image-link,.original-system>a,.gh-figure>a,.supplemental-gh figure>a').forEach(link=>link.addEventListener('click',event=>{if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;event.preventDefault();expandImage(link.href,link.querySelector('img').alt)}));
document.querySelectorAll('.zoom-image').forEach(button=>button.addEventListener('click',()=>expandImage(button.dataset.image,button.dataset.alt)));
document.getElementById('close-image').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});

const steps=[
 ['scan','Capture the room and turn its geometry into a digital model.','Scanning experiment completed'],
 ['space','Review the suggested areas and verify dimensions before selecting a location.','Zoning experiment completed'],
 ['needs','Describe cat size, mobility, activities, and the areas that must stay clear.','Individual calibration proposed'],
 ['options','Compare furniture arrangements recommended for the selected space.','Generation tested; ranking proposed'],
 ['adjust','Change parameters and inspect how the configuration and its checks respond.','Grasshopper regeneration tested'],
 ['ar','See the chosen configuration in the room at full scale.','Integrated AR preview proposed']
];
const tabs=[...document.querySelectorAll('[data-step]')];
function selectStep(i){tabs.forEach((b,j)=>{b.setAttribute('aria-selected',String(j===i));b.tabIndex=j===i?0:-1});const [file,caption,status]=steps[i];const img=document.getElementById('journey-image');img.src=`assets/journey-${file}.png`;img.alt=`Conceptual KITKIT storyboard: ${caption}`;document.getElementById('journey-caption').textContent=caption;document.getElementById('journey-status').textContent=status;document.getElementById('journey-panel').setAttribute('aria-labelledby',`step-${i}`);}
tabs.forEach((button,i)=>{button.addEventListener('click',()=>selectStep(i));button.addEventListener('keydown',e=>{let target=i;if(['ArrowDown','ArrowRight'].includes(e.key))target=(i+1)%6;else if(['ArrowUp','ArrowLeft'].includes(e.key))target=(i+5)%6;else if(e.key==='Home')target=0;else if(e.key==='End')target=5;else return;e.preventDefault();selectStep(target);tabs[target].focus()})});
const scenarios={40:[10.30,10.71],60:[8.04,8.50],70:[7.00,7.43],100:[5.32,5.56]};
document.querySelectorAll('input[name=width]').forEach(input=>input.addEventListener('change',()=>{const [raw,corrected]=scenarios[input.value];document.getElementById('raw-area').textContent=raw.toFixed(2)+' m²';document.getElementById('corrected-area').textContent=corrected.toFixed(2)+' m²';document.getElementById('raw-bar').style.width=(raw/12*100)+'%';document.getElementById('corrected-bar').style.width=(corrected/12*100)+'%';document.getElementById('route-note').textContent=Number(input.value)>60?'At least one route fails: the corrected dining approach narrows to 68.5 cm.':'All six routes pass the configured width check.'}));
const sections=[...document.querySelectorAll('main [id]')].filter(s=>['problem','proposal','experiments','next','references'].includes(s.id));
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+entry.target.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}}},{rootMargin:'-10% 0px -60% 0px'});sections.forEach(s=>observer.observe(s));}

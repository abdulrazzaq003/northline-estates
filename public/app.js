'use strict';
const photos={
 hero:['assets/hero.webp','Illuminated contemporary residence and outdoor pools at twilight','Twilight exterior / design reference'],
 villa:['assets/villa.webp','Contemporary home with a wood and stone exterior in a landscaped garden','Exterior architecture / design reference'],
 stone:['assets/stone.webp','Contemporary residence with a stone facade, windows and balcony','Stone facade / design reference'],
 wood:['assets/wood.webp','Sculptural timber-clad modern home framed by greenery','Timber architecture / design reference'],
 night:['assets/night.webp','Modern house with warm lights reflected in a pool at night','Evening architecture / design reference'],
 apartment:['assets/apartment.webp','Multi-storey apartment building with elegant balconies','Urban architecture / design reference'],
 townhouse:['assets/townhouse.webp','Modern townhouses at dusk','Townhouse exterior / design reference'],
 lounge:['assets/lounge.webp','A warm minimalist living room with neutral furniture and concrete walls','Living space / independent inspiration'],
 dining:['assets/dining.webp','Dining and living space with mountain views','Dining space / independent inspiration'],
 living:['assets/living.webp','Modern interior with a glass partition and marble floor','Interior details / independent inspiration']
};
const homes=[
 {id:'havens',name:'The Havens',location:'Islamabad',type:'Villa',price:16.5,beds:5,baths:6,area:6800,photo:'hero',tag:'SIGNATURE HOME',description:'Glass walls, generous volumes, and a striking connection to the outdoors.',long:'Conceived as a quiet retreat with expansive terraces, beautifully proportioned living space and a seamless connection to a landscaped garden. A signature residence brought to life through light and generous scale.',features:['Private pool','Garden terrace','Open-plan living','Floor-to-ceiling glazing'],gallery:['hero','lounge','dining','night']},
 {id:'grove',name:'The Grove House',location:'Lahore',type:'Villa',price:11.8,beds:4,baths:5,area:5200,photo:'villa',tag:'GARDEN RESIDENCE',description:'Warm timber, natural materials and lush, secluded garden spaces.',long:'A concept centered on natural materiality and indoor-outdoor living. Thoughtfully composed rooms open toward planted spaces, creating a welcoming balance of privacy and openness.',features:['Landscaped garden','Natural materials','Covered terrace','Generous glazing'],gallery:['villa','living','lounge']},
 {id:'stone',name:'Stone & Sky',location:'Islamabad',type:'Villa',price:9.2,beds:4,baths:4,area:4100,photo:'stone',tag:'ARCHITECTURAL EDIT',description:'A tactile stone facade and airy, layered contemporary interiors.',long:'Stone & Sky is an architectural study of material contrast and quiet sophistication. A layered facade frames open living areas and protected balconies with a distinctive relationship to light.',features:['Stone detailing','Upper balconies','Open living','Outdoor dining'],gallery:['stone','dining','lounge']},
 {id:'timber',name:'The Timber Pavilion',location:'Lahore',type:'Villa',price:7.6,beds:3,baths:3,area:3200,photo:'wood',tag:'DESIGN-LED',description:'Sculptural timber volumes with a calm and considered landscape.',long:'An intimate pavilion conceived around the timeless character of wood, shaded spaces and elegant proportions. The design gives everyday life a sense of rhythm and ease.',features:['Timber facade','Private courtyard','Shaded entry','Minimalist interiors'],gallery:['wood','lounge','living']},
 {id:'altitude',name:'Altitude Residence',location:'Karachi',type:'Apartment',price:4.8,beds:3,baths:3,area:2350,photo:'apartment',tag:'URBAN LIVING',description:'An elegantly composed city residence with sweeping balconies.',long:'Altitude explores refined apartment living through private outdoor spaces, an efficient floor plan and flexible rooms for modern city life.',features:['City views','Private balcony','Lift access','Contemporary layout'],gallery:['apartment','dining','living']},
 {id:'row',name:'The North Row',location:'Lahore',type:'Townhouse',price:5.9,beds:3,baths:3,area:2600,photo:'townhouse',tag:'PRIVATE COMMUNITY',description:'A distinctive townhouse concept with a welcoming streetscape.',long:'A townhouse concept with layered spaces, an inviting facade, and a carefully considered relationship to the street. An adaptable home for an active urban lifestyle.',features:['Private entry','Upper floor living','Outdoor space','Flexible layout'],gallery:['townhouse','living','lounge']}
];
const byId=id=>document.getElementById(id);
const root=byId('properties'), query=byId('query'), locationFilter=byId('location'), priceFilter=byId('price'), sort=byId('sort');
const homeMap=new Map(homes.map(h=>[h.id,h]));
const storageKey='northline-saved-homes-v1';
function readSaved(){try{const stored=JSON.parse(localStorage.getItem(storageKey)||'[]');return new Set(Array.isArray(stored)?stored.filter(x=>typeof x==='string'&&homeMap.has(x)):[]);}catch{return new Set();}}
const saved=readSaved(), compared=new Set();
let category='all',showSaved=false,selected=null,slide=0,detailTrigger=null,compareTrigger=null;
function el(tag,cls='',str=''){const node=document.createElement(tag);if(cls)node.className=cls;if(str)node.textContent=str;return node;}
const iconPaths={
 heart:['M20.8 8.6c0 4.1-8.8 9.4-8.8 9.4S3.2 12.7 3.2 8.6a4.8 4.8 0 0 1 8.8-2.7 4.8 4.8 0 0 1 8.8 2.7Z'],
 pin:['M12 21s7-6.3 7-12a7 7 0 0 0-14 0c0 5.7 7 12 7 12Z','M12 9h.01'],
 bed:['M3 18V6 M3 13h18v5 M21 18v-5 M4 13V9h5v4 M9 10h9a3 3 0 0 1 3 3'],
 bath:['M3 12h18v3a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-3Z M6 12V6a3 3 0 0 1 6 0 M7 19v2 M17 19v2'],
 area:['M8 3H3v5 M16 3h5v5 M21 16v5h-5 M8 21H3v-5 M3 3l7 7 M21 21l-7-7'],
 compare:['M4 5h7v14H4z M13 5h7v14h-7z']
};
function icon(name){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');for(const d of iconPaths[name]){const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',d);svg.append(p);}return svg;}
function formatPrice(p){return p.toLocaleString('en-US',{maximumFractionDigits:1});}
function status(str){byId('live-status').textContent=str;}
function makeButton(cls,label,action,id){const b=el('button',cls,label);b.type='button';b.dataset.action=action;b.dataset.id=id;return b;}
function createCard(h){
 const card=el('article','property-card');
 const photoWrap=el('div','photo-wrap');
 const photoBtn=makeButton('property-photo','','detail',h.id);photoBtn.setAttribute('aria-label','View details for '+h.name);
 const image=el('img');image.src=photos[h.photo][0];image.alt=photos[h.photo][1];image.loading='lazy';image.width=1200;image.height=800;
 photoBtn.append(image);photoWrap.append(photoBtn,el('span','property-badge',h.tag));
 const save=makeButton('save-btn','','save',h.id);save.setAttribute('aria-label',(saved.has(h.id)?'Unsave ':'Save ')+h.name);save.setAttribute('aria-pressed',String(saved.has(h.id)));save.append(icon('heart'));photoWrap.append(save);
 const body=el('div','property-body'), place=el('p','location');place.append(icon('pin'),document.createTextNode(h.location+' · '+h.type));
 const title=el('h3','',h.name), price=el('p','card-price','PKR '+formatPrice(h.price)+' ');price.append(el('small','','crore'));
 const desc=el('p','description',h.description), specs=el('div','specs');
 for(const [key,value] of [['bed',h.beds+' beds'],['bath',h.baths+' baths'],['area',h.area.toLocaleString('en-US')+' sq ft']]){const item=el('span');item.append(icon(key),document.createTextNode(value));specs.append(item);}
 const actions=el('div','card-actions'), detail=makeButton('detail-btn','View property','detail',h.id);detail.append(el('span','','↗'));
 const cmp=makeButton('compare-btn','','compare',h.id);cmp.setAttribute('aria-label',(compared.has(h.id)?'Remove from comparison: ':'Compare ')+h.name);cmp.setAttribute('aria-pressed',String(compared.has(h.id)));cmp.append(icon('compare'),document.createTextNode(compared.has(h.id)?'Added':'Compare'));
 actions.append(detail,cmp);body.append(place,title,price,desc,specs,actions);card.append(photoWrap,body);return card;
}
function visibleHomes(){
 const q=query.value.trim().toLowerCase();
 const filtered=homes.filter(h=>(category==='all'||h.type===category)&&(!showSaved||saved.has(h.id))&&(locationFilter.value==='all'||h.location===locationFilter.value)&&(priceFilter.value==='all'||h.price<=Number(priceFilter.value))&&(!q||[h.name,h.location,h.type,h.description,...h.features].join(' ').toLowerCase().includes(q)));
 if(sort.value==='low')filtered.sort((a,b)=>a.price-b.price);
 if(sort.value==='high')filtered.sort((a,b)=>b.price-a.price);
 if(sort.value==='area')filtered.sort((a,b)=>b.area-a.area);
 return filtered;
}
function syncTabs(){for(const tab of document.querySelectorAll('.tab[data-type]')){const active=tab.dataset.type===category&&!showSaved;tab.classList.toggle('active',active);tab.setAttribute('aria-pressed',String(active));}byId('saved-filter').classList.toggle('active',showSaved);byId('saved-filter').setAttribute('aria-pressed',String(showSaved));byId('quick-type').value=category;byId('quick-price').value=priceFilter.value;byId('quick-location').value=locationFilter.value;}
function render(focusAction='',focusId=''){
 const filtered=visibleHomes();
 root.replaceChildren(...filtered.map(createCard));
 byId('results').textContent=filtered.length+' '+(filtered.length===1?'property':'properties')+(showSaved?' saved':' available');
 byId('no-results').hidden=filtered.length!==0;
 byId('saved-count').textContent=saved.size;
 syncTabs();syncCompare();
 if(focusAction&&homeMap.has(focusId)){const b=[...root.querySelectorAll('button')].find(x=>x.dataset.action===focusAction&&x.dataset.id===focusId);if(b)b.focus({preventScroll:true});else byId('saved-filter').focus({preventScroll:true});}
}
function syncCompare(){
 const n=compared.size;byId('compare-tray').hidden=n===0;byId('compare-count').textContent=n+(n===1?' home selected':' homes selected');
 byId('compare-names').textContent=[...compared].map(id=>homeMap.get(id).name).join(' · ');
 byId('compare-open').disabled=n<2;document.body.classList.toggle('has-compare',n>0);
}
function reset(){category='all';showSaved=false;query.value='';locationFilter.value='all';priceFilter.value='all';sort.value='featured';render();}
for(const id of ['location','price','sort'])byId(id).addEventListener('change',()=>render());
query.addEventListener('input',()=>render());
for(const tab of document.querySelectorAll('.tab[data-type]'))tab.addEventListener('click',()=>{category=tab.dataset.type;showSaved=false;render();});
function showSavedHomes(){reset();showSaved=true;render();}
byId('saved-filter').addEventListener('click',showSavedHomes);
byId('header-saved').addEventListener('click',()=>{showSavedHomes();byId('collection').scrollIntoView();byId('saved-filter').focus({preventScroll:true});});
byId('clear').addEventListener('click',reset);byId('clear-empty').addEventListener('click',()=>{reset();byId('clear').focus();});
byId('quick-search').addEventListener('submit',e=>{e.preventDefault();query.value='';sort.value='featured';category=byId('quick-type').value;showSaved=false;locationFilter.value=byId('quick-location').value;priceFilter.value=byId('quick-price').value;render();byId('collection').scrollIntoView();byId('query').focus({preventScroll:true});});
function toggleSaved(id){if(saved.has(id)){saved.delete(id);status(homeMap.get(id).name+' removed from saved homes.');}else{saved.add(id);status(homeMap.get(id).name+' saved.');}try{localStorage.setItem(storageKey,JSON.stringify([...saved]));}catch{/* favorites still work for this session */}render('save',id);}
function toggleCompare(id){if(compared.has(id)){compared.delete(id);status(homeMap.get(id).name+' removed from comparison.');}else if(compared.size>=3){status('You can compare up to three homes. Clear a selection first.');byId('compare-count').textContent='Maximum 3 homes selected';return;}else{compared.add(id);status(homeMap.get(id).name+' added to comparison.');}render('compare',id);}
root.addEventListener('click',e=>{const b=e.target.closest('button[data-action]');if(!b||!root.contains(b)||!homeMap.has(b.dataset.id))return;const id=b.dataset.id;if(b.dataset.action==='save')toggleSaved(id);if(b.dataset.action==='compare')toggleCompare(id);if(b.dataset.action==='detail')openDetail(id,b);});
const detailDialog=byId('detail-dialog');
function showSlide(){
 if(!selected)return;const p=photos[selected.gallery[slide]];byId('detail-image').src=p[0];byId('detail-image').alt=p[1];byId('gallery-caption').textContent=p[2];byId('gallery-counter').textContent=(slide+1)+' / '+selected.gallery.length;
}
function nextSlide(dir){if(!selected)return;slide=(slide+dir+selected.gallery.length)%selected.gallery.length;showSlide();}
function openDetail(id,trigger){
 selected=homeMap.get(id);slide=0;detailTrigger=trigger;showSlide();
 byId('detail-title').textContent=selected.name;byId('detail-location').textContent=selected.location+' / '+selected.type;byId('detail-price').textContent='PKR '+formatPrice(selected.price)+' crore';
 byId('detail-facts').replaceChildren(...[selected.beds+' beds',selected.baths+' baths',selected.area.toLocaleString('en-US')+' sq ft',selected.type].map(x=>el('span','',x)));
 byId('detail-description').textContent=selected.long;byId('detail-features').replaceChildren(...selected.features.map(x=>el('span','',x)));
 detailDialog.showModal();byId('detail-close').focus();
}
byId('detail-close').addEventListener('click',()=>detailDialog.close());
detailDialog.addEventListener('close',()=>{if(detailTrigger&&detailTrigger.isConnected)detailTrigger.focus({preventScroll:true});});
byId('gallery-prev').addEventListener('click',()=>nextSlide(-1));byId('gallery-next').addEventListener('click',()=>nextSlide(1));
detailDialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();nextSlide(-1);}if(e.key==='ArrowRight'){e.preventDefault();nextSlide(1);}});
byId('detail-inquiry').addEventListener('click',()=>{if(!selected)return;byId('inquiry-property').value=selected.id;byId('form-result').textContent='';detailTrigger=null;detailDialog.close();byId('consultation').scrollIntoView();byId('inquiry-day').focus({preventScroll:true});});
const compareDialog=byId('compare-dialog');
function buildCompare(){
 const cards=[...compared].map(id=>{const h=homeMap.get(id),card=el('div','compare-card'),img=el('img');img.src=photos[h.photo][0];img.alt=photos[h.photo][1];img.width=1200;img.height=800;const body=el('div'),title=el('h3','',h.name),dl=el('dl');
 for(const [term,value] of [['Price','PKR '+formatPrice(h.price)+' crore'],['Location',h.location],['Type',h.type],['Bedrooms',String(h.beds)],['Bathrooms',String(h.baths)],['Area',h.area.toLocaleString('en-US')+' sq ft']]){const pair=el('div');pair.append(el('dt','',term),el('dd','',value));dl.append(pair);}
 body.append(title,dl);card.append(img,body);return card;});
 byId('compare-grid').replaceChildren(...cards);
}
byId('compare-open').addEventListener('click',()=>{if(compared.size<2)return;compareTrigger=byId('compare-open');buildCompare();compareDialog.showModal();byId('compare-close').focus();});
byId('compare-close').addEventListener('click',()=>compareDialog.close());
compareDialog.addEventListener('close',()=>{if(compareTrigger&&compareTrigger.isConnected)compareTrigger.focus({preventScroll:true});});
byId('compare-clear').addEventListener('click',()=>{compared.clear();render();status('All comparison selections cleared.');byId('query').focus({preventScroll:true});});
for(const h of homes){const opt=el('option','',h.name);opt.value=h.id;byId('inquiry-property').append(opt);}
byId('inquiry').addEventListener('submit',e=>{
 e.preventDefault();const h=homeMap.get(byId('inquiry-property').value),day=byId('inquiry-day').value,time=byId('inquiry-time').value,format=byId('inquiry-format').value;
 if(!h||!['Weekday','Weekend'].includes(day)||!['Morning','Afternoon','Evening'].includes(time)||!['In person','Virtual tour'].includes(format)||!byId('inquiry-ack').checked){byId('inquiry').reportValidity();return;}
 byId('form-result').textContent='Preview ready: '+format+' · '+h.name+' · '+day.toLowerCase()+' '+time.toLowerCase()+'. This is a demo; nothing was booked or sent.';
});
byId('inquiry').addEventListener('change',()=>{byId('form-result').textContent='';});
const menu=byId('menu-toggle'),nav=byId('main-nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const state=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(state));});
for(const a of nav.querySelectorAll('a'))a.addEventListener('click',closeMenu);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
render();
if(typeof window!=='undefined' && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target);}}, {threshold:.14});
 for(const target of document.querySelectorAll('.section-heading, .approach-copy, .consult-copy, .inquiry'))observer.observe(target);
}

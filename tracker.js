const extras=[
 ['bags','hospital','Прозрачные сумки','Clear hospital bags'],
 ['slides','hospital','Моющиеся тапочки','Washable slippers'],
 ['undies','hospital','Одноразовые трусы','Disposable briefs'],
 ['gown','hospital','Сорочка для кормления','Nursing gown'],
 ['bra','hospital','Бюстгальтер для кормления','Nursing bra'],
 ['socks','clothing','Носки','Socks'],
 ['sleepbag','sleep','Спальный мешок','Sleep sack'],
 ['cotton','care','Ватные диски','Cotton pads'],
 ['temp','care','Термометр для тела','Body thermometer'],
 ['steril','care','Пакеты для стерилизации','Sterilising bags'],
 ['pump','care','Ручной молокоотсос','Manual breast pump']
];
const checklist=needs.concat(extras),owned=new Set();
let sectionKey='sleep',preview=false,studio=null,highlight='';
try{
 const saved=JSON.parse(localStorage.getItem('quiet-room-v1'));
 for(const row of checklist)if(saved?.includes(row[0]))owned.add(row[0]);
}catch{}
function mark(key){
 if(owned.has(key))owned.delete(key);else owned.add(key);
 preview=false;highlight=key;
 try{localStorage.setItem('quiet-room-v1',JSON.stringify([...owned]))}
 catch{announce(t('Отметки сохранятся только до закрытия страницы','Changes will last until this page closes'))}
 refreshRoom(key);
 document.querySelectorAll('[data-owned]').forEach(b=>{b.checked=owned.has(b.dataset.owned)});
}
function locate(key){
 const row=checklist.find(n=>n[0]===key);if(!row)return;
 sectionKey=row[1];highlight=key;renderPanel();
 const b=$('inventory').querySelector('[data-mark="'+key+'"]');
 $('inventory').scrollTop=b.parentElement.offsetTop-40;b.focus({preventScroll:true})
}
const places={
 travel:['Коридор','Entryway','M4 21h16M6 21V3h12v18M14 12h1'],
 sleep:['Детская комната','Nursery','M3 5v16m18-16v16M3 8h18M3 18h18M8 8v10m4-10v10m4-10v10'],
 clothing:['Шкаф в детской','Nursery wardrobe','M10 6a2 2 0 1 1 2 2v3L2 17v1h20v-1l-10-6'],
 bath:['Ванная','Bathroom','M2 12h20l-2 6H5l-3-6M5 12V5a2 2 0 0 1 4 0M6 18v2m12-2v2'],
 care:['Шкаф в ванной','Bathroom cabinet','M4 3h16v18H4zM4 15h16M12 6v6M9 9h6M10 18h4'],
 hospital:['Сумка в роддом','Hospital bag','M3 8h18v13H3zM8 8V6a4 4 0 0 1 8 0v2M12 12v5m-2.5-2.5h5']
};
function switchScene(key,fromCatalog=false){
 sectionKey=key;highlight='';
 if(!fromCatalog)showDepartment(key);
 refreshRoom();$('inventory').scrollTop=0
}
function renderPanel(){
 const rows=checklist.filter(n=>n[1]===sectionKey),pos=$('inventory').scrollTop;
 $('zones').innerHTML=departments.map(d=>{
  const id=d[0],items=checklist.filter(row=>row[1]===id);
  return `<button data-zone="${id}" aria-pressed="${sectionKey===id}"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="${places[id][2]}"/></svg><span>${field(d,1)}</span><small>${items.filter(n=>owned.has(n[0])).length}/${items.length}</small></button>`
 }).join('');
 $('sectionCount').textContent=field(departments.find(d=>d[0]===sectionKey),1)+' · '+rows.filter(n=>owned.has(n[0])).length+' / '+rows.length;
 $('home').dataset.scene=sectionKey;
 $('inventory').innerHTML=rows.map(n=>{
  const id=n[0],name=field(n,2),done=owned.has(id),model=selected[id];
  return `<div class="entry ${id===highlight?'active':''}"><button data-mark="${id}" aria-pressed="${done}" aria-label="${t('Куплено','Purchased')} · ${name}"><i>${done?'✓':''}</i><span>${name}${model?'<small>'+field(byId.get(model.id),2)+' × '+model.qty+'</small>':''}</span></button>${n.length>4?'<button data-view="'+id+'" aria-label="'+t('Сравнить','Compare')+' · '+name+'">↗</button>':'<a href="'+extraLinks[id]+'" target="_blank" rel="noopener" aria-label="'+t('В магазин','Shop')+' · '+name+'">↗</a>'}</div>`
 }).join('');
 $('inventory').scrollTop=pos;
 $('progress').value=owned.size;$('progress').max=checklist.length;
 $('counter').textContent=t('Куплено','Purchased')+'   '+owned.size+' / '+checklist.length;
 $('percent').textContent=Math.round(owned.size/checklist.length*100)+'%';
 $('mode').textContent=preview?t('Вернуться к покупкам','Back to my room'):t('Показать все вещи','Preview all items');
 $('mode').setAttribute('aria-pressed',preview);
 $('hint').textContent=preview?t('Предпросмотр раздела · отметки не изменены','Full preview · your purchases are unchanged'):t('Потяните, чтобы повернуть · нажмите на вещь, чтобы найти её в списке','Drag to rotate · tap an item to find it in the checklist');
 $('roomTitle').textContent=field(places[sectionKey],0);
 $('roomNote').textContent=t('Отмечайте покупки, чтобы увидеть их на своих местах.','Tick off purchases to see where they go.');
 $('guideRoom').textContent=t('Мои покупки','My purchases');
 $('zones').setAttribute('aria-label',t('Раздел покупок','Shopping category'));
 $('world').setAttribute('aria-label',field(places[sectionKey],0));
 $('backRoom').textContent=t('↑ В комнату','↑ My room');
 $('inventoryHint').textContent=t('Галочка — куплено. Стрелка открывает варианты или магазин.','Tick to mark as bought. Arrows open options or a store.');
 $('fallback').textContent=t('Для 3D нужен WebGL 2. Список покупок доступен.','3D requires WebGL 2. The checklist is still available.');
 document.querySelectorAll('[data-control]').forEach((b,i)=>{b.title=[t('Влево','Left'),t('Вправо','Right'),t('Отдалить','Zoom out'),t('Приблизить','Zoom in'),t('Общий вид','Reset view')][i];b.setAttribute('aria-label',b.title)})
}
function refreshRoom(key){
 renderPanel();studio?.sync(k=>preview||owned.has(k),key,sectionKey)
}
function purchasedBox(id){
 return `<label class="purchased"><input type="checkbox" data-owned="${id}" ${owned.has(id)?'checked':''}>${t('Куплено','Purchased')}</label>`
}
function bootRoom(){
 try{studio=window.createNursery($('world'),locate,checklist)}
 catch(error){console.warn(error);$('fallback').hidden=false;$('mode').hidden=true;$('controls').hidden=true;$('hint').hidden=true}
 $('zones').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  switchScene(b.dataset.zone);
  $('zones').querySelector('[aria-pressed=true]').focus({preventScroll:true})
 };
 $('mode').onclick=()=>{preview=!preview;studio?.control('reset');refreshRoom()};
 $('controls').onclick=e=>{const action=e.target.closest('button')?.dataset.control;if(action)studio?.control(action)};
 $('inventory').onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.view){
   showDepartment(sectionKey);$('need-'+b.dataset.view).scrollIntoView();return
  }
  mark(b.dataset.mark);
  $('inventory').querySelector('[data-mark="'+b.dataset.mark+'"]').focus({preventScroll:true})
 };
 document.addEventListener('change',e=>{
  if(e.target.dataset.owned){
   const key=e.target.dataset.owned;sectionKey=checklist.find(n=>n[0]===key)[1];
   if(department!==sectionKey)showDepartment(sectionKey);mark(key);locate(key);
   if($('list').open)$('list').close();
   $('home').scrollIntoView({behavior:'instant'})
  }
 });
 addEventListener('scroll',()=>$('backRoom').hidden=scrollY<$('catalog').offsetTop-100,{passive:true});
 refreshRoom()
}

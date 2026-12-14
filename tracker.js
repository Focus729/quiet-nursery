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
function renderPanel(){
 const rows=checklist.filter(n=>n[1]===sectionKey),pos=$('inventory').scrollTop;
 $('zone').innerHTML=departments.map(d=>'<option value="'+d[0]+'">'+field(d,1)+'</option>').join('');
 $('zone').value=sectionKey;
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
 $('hint').textContent=preview?t('Пример полной комнаты · отметки не изменены','Full preview · your purchases are unchanged'):t('Потяните, чтобы повернуть · нажмите на вещь, чтобы найти её в списке','Drag to rotate · tap an item to find it in the checklist');
 $('roomTitle').textContent=t('Детская комната','Baby’s room');
 $('roomNote').textContent=t('Отмечайте купленные вещи, и они появятся в комнате.','Tick off purchases to see them in the room.');
 $('guideRoom').textContent=t('Мои покупки','My purchases');
 $('zone').setAttribute('aria-label',t('Раздел покупок','Shopping category'));
 $('world').setAttribute('aria-label',t('Трёхмерная детская комната','3D nursery'));
 $('backRoom').textContent=t('↑ В комнату','↑ My room');
 $('inventoryHint').textContent=t('Галочка — куплено. Стрелка открывает варианты или магазин.','Tick to mark as bought. Arrows open options or a store.');
 $('fallback').textContent=t('Для 3D нужен WebGL 2. Список покупок доступен.','3D requires WebGL 2. The checklist is still available.');
 document.querySelectorAll('[data-control]').forEach((b,i)=>{b.title=[t('Влево','Left'),t('Вправо','Right'),t('Отдалить','Zoom out'),t('Приблизить','Zoom in'),t('Общий вид','Reset view')][i];b.setAttribute('aria-label',b.title)})
}
function refreshRoom(key){
 renderPanel();studio?.sync(k=>preview||owned.has(k),key)
}
function purchasedBox(id){
 return `<label class="purchased"><input type="checkbox" data-owned="${id}" ${owned.has(id)?'checked':''}>${t('Куплено','Purchased')}</label>`
}
function bootRoom(){
 try{studio=window.createNursery($('world'),locate)}
 catch(error){console.warn(error);$('fallback').hidden=false;$('mode').hidden=true;$('controls').hidden=true;$('hint').hidden=true}
 $('zone').onchange=e=>{sectionKey=e.target.value;highlight='';renderPanel();$('inventory').scrollTop=0};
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
   mark(key);locate(key);
   if($('list').open)$('list').close();
   $('home').scrollIntoView({behavior:'instant'})
  }
 });
 addEventListener('scroll',()=>$('backRoom').hidden=scrollY<$('catalog').offsetTop-100,{passive:true});
 refreshRoom()
}

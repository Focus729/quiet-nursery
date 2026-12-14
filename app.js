const $ = id => document.getElementById(id);
const byId = new Map(products.map(p => [p[0], p]));
const storageKey = "quiet-nursery-v1";
const symbols = ["☀","☾","✿","≈","❀","❋"];
let language = 0;
let selected = {};
let department = sectionKey;
let priority = "all";
let storageFailed = false;
let toastTimer;
function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
    language = saved?.language === 1 ? 1 : 0;
    for (const [need, line] of Object.entries(saved?.selected || {})) {
      if (byId.get(line?.id)?.[1] === need && Number.isInteger(line.qty) && line.qty > 0 && line.qty <= 99) selected[need] = {id:line.id,qty:line.qty};
    }
  } catch { /* Start with an empty list if storage is unavailable or invalid. */ }
}
function persist() {
  try { localStorage.setItem(storageKey,JSON.stringify({language,selected})); storageFailed = false; }
  catch { storageFailed = true; }
}
const t = (ru,en) => language ? en : ru;
const field = (row,i) => row[i + language];
const money = amount => new Intl.NumberFormat(t("ru-RU","en-GB"),{style:"currency",currency:"RUB",maximumFractionDigits:0}).format(amount);
function announce(message) {
  $("toast").textContent = storageFailed ? t("Список доступен до закрытия страницы.","List available until the page closes.") : message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{$("toast").textContent="";},2700);
}
function pick(id) {
  const product = byId.get(id);
  const need = product[1];
  const removing = selected[need]?.id === id;
  const replacing = !!selected[need];
  if (removing) delete selected[need];
  else selected[need] = {id,qty:product[8]};
  persist();
  renderCatalog();
  updateCount();
  document.querySelector('[data-pick="' + id + '"]')?.focus({preventScroll:true});
  announce(removing ? t("Убрано из списка","Removed from list") : replacing ? t("Модель в списке заменена","Model replaced in your list") : t("Добавлено в список","Added to your list"));
}
function updateCount() {
  renderPanel();
  $("openList").textContent = t("Мой список","My list") + " · " + Object.keys(selected).length;
}
function showDepartment(key, scroll=false) {
  department=key;
  priority="all";
  renderCatalog();
  if (scroll) $("catalog").scrollIntoView();
}
function renderCatalog() {
  const section=departments.find(row=>row[0]===department);
  const index=departments.indexOf(section);
  $("departments").innerHTML=departments.map(row=>`<button class="tab" type="button" aria-pressed="${row[0]===department}" data-dept="${row[0]}">${field(row,1)}</button>`).join("");
  $("sectionTitle").textContent=field(section,3);
  $("sectionDescription").textContent=field(section,5);
  $("sectionIcon").textContent=symbols[index];
  const filters=[["all",t("Все пункты","All items")],["base",t("Обязательные по RANT","Required in RANT")],["optional",t("Рекомендуемые по RANT","Recommended in RANT")]];
  const inSection=needs.filter(n=>n[1]===department);
  const visible=inSection.filter(n=>priority==="all" || n[6]===priority);
  $("priorities").innerHTML=filters.filter(([key])=>key==="all" || inSection.some(n=>n[6]===key)).map(([key,label])=>`<button class="tab" type="button" aria-pressed="${key===priority}" data-priority="${key}">${label}</button>`).join("");
  $("jump").setAttribute("aria-label",t("Пункты раздела","Items in this department"));
  $("jump").innerHTML=visible.map(n=>`<a href="#need-${n[0]}">${field(n,2)}</a>`).join("");
  $("items").innerHTML=visible.map(n=>`<section id="need-${n[0]}" class="group"><div class="group-title"><h3>${field(n,2)}</h3>${purchasedBox(n[0])}<span class="rank ${n[6]}">${n[6]==="base"?t("Обязательное по RANT","Required in RANT"):t("Рекомендация RANT","RANT recommendation")}</span></div><p class="note">${field(n,4)}</p><div class="shelf">${products.filter(p=>p[1]===n[0]).map(card).join("")}</div></section>`).join("");
}
function card(p) {
  const o=offers[p[0]];
  const chosen=selected[p[1]]?.id===p[0];
  const shopNames={"lapsi":"Lapsi","Детский мир":t("Детский мир","Detsky Mir"),"detmir":t("Детский мир","Detsky Mir"),"Акушерство.ру":t("Акушерство.ру","Akusherstvo.ru"),"Яндекс Маркет":t("Яндекс Маркет","Yandex Market"),"Всё крохам":t("Всё крохам","Vse Kroham"),"КупиМама":t("КупиМама","KupiMama"),"Тополь":t("Тополь","Topol"),"Кроха":t("Кроха","Kroha")};
  const store=shopNames[o.store] || o.store;
  const price=o.price==null?t("Цена в магазине","See store price"):money(o.price);
  const photo=o.image?`<div class="pic"><img loading="lazy" src="${o.image}" alt="${field(p,2)}"></div>`:"";
  const label=chosen ? t("✓ В списке","✓ In list") : selected[p[1]] ? t("Заменить модель","Switch to this") : t("+ В список","+ Add to list");
  return `<article class="card ${chosen?"chosen":""}">${photo}<div class="card-body"><div class="card-head"><h4>${field(p,2)}</h4><span class="price">${price}</span></div><div class="facts"><div class="fact"><span class="mark" aria-label="${t("Плюс","Benefit")}">+</span><span>${field(p,4)}</span></div><div class="fact"><span class="mark minus" aria-label="${t("Минус","Trade-off")}">−</span><span>${field(p,6)}</span></div></div><div class="actions"><a class="shop" href="${o.url}" target="_blank" rel="noopener">${store} ↗</a><button type="button" class="pick" aria-pressed="${chosen}" data-pick="${p[0]}">${label}</button></div></div></article>`;
}
function renderList() {
  const lines=needs.flatMap(n=>selected[n[0]]?[selected[n[0]]]:[]);
  $("listRows").innerHTML=lines.length ? lines.map(({id,qty})=>{
    const p=byId.get(id),o=offers[id];
    const name=field(p,2);
    const linePrice=o.price==null?t("Цена в магазине","See store price"):`${money(o.price)} × ${qty} = ${money(o.price*qty)}`;
    return `<div class="list-row"><div class="list-info"><strong><a href="${o.url}" target="_blank" rel="noopener">${name} ↗</a></strong><small>${linePrice}</small>${purchasedBox(p[1])}<button class="remove" data-act="remove" data-id="${id}">${t("Убрать","Remove")}</button></div><div class="stepper"><button data-act="less" data-id="${id}" aria-label="${t("Уменьшить количество","Decrease quantity")} · ${name}" ${qty===1?"disabled":""}>−</button><span>${qty}</span><button data-act="more" data-id="${id}" aria-label="${t("Увеличить количество","Increase quantity")} · ${name}" ${qty===99?"disabled":""}>+</button></div></div>`;
  }).join("") : `<p>${t("Список пока пуст. Откройте раздел и нажмите «В список» рядом с подходящей моделью.","Your list is empty. Open a department and select “Add to list” on a model.")}</p>`;
  const total=lines.reduce((sum,line)=>sum+(offers[line.id].price ?? 0)*line.qty,0);
  const unpriced=lines.filter(line=>offers[line.id].price==null).length;
  const priceNote=unpriced ? `<p class="warning">${t("Позиций с ценой в магазине","Items to price in store")} · ${unpriced}</p>` : "";
  const sheet=selected.sheet?.id;
  const mattress=selected.mattress?.id;
  const mismatch=(sheet==="6578244" && mattress==="7112461") || (sheet==="6545841" && mattress==="7078463");
  const warning=mismatch?`<p class="warning">${t("Глубина простыни не подходит к матрасу. В разделе «Детская комната» выберите Mr.Jersy для Cocos Comfort или Perina для Eco Twin.","The sheet depth does not match your mattress. In the Nursery, pair Mr.Jersy with Cocos Comfort or Perina with Eco Twin.")}</p>`:"";
  $("summary").innerHTML=warning+priceNote+`<div class="total"><span>${t("Ориентир по сумме","Estimated total")}</span><span>${money(total)}</span></div><small>${t("По ценам карточек, без доставки. Количество указано в упаковках магазина.","Based on listed prices, excluding delivery. Quantities count retail packs.")}</small>`+(storageFailed?`<p class="warning">${t("Браузер заблокировал сохранение. Выбор доступен до закрытия страницы.","Browser storage is blocked. Your choices last until this page is closed.")}</p>`:"");
}
function render() {
  document.documentElement.lang=t("ru","en");
  document.title=t("Тихая лавка · До встречи, малыш","Quiet Nursery · Hello, little one");
  const labels={
    brand:t("Тихая лавка","Quiet Nursery"),place:t("⌖ Санкт-Петербург","⌖ Saint Petersburg"),
    catalogTitle:t("Витрина покупок","Shop the essentials"),meta:t("6 разделов · 55 пунктов · 165 вариантов","6 departments · 55 items · 165 options"),
    skip:t("Перейти к покупкам","Skip to products"),listTitle:t("Мой список","My list"),
    footTitle:t("Покупки в Санкт-Петербурге","Shopping in Saint Petersburg"),
    footText:t("Цены взяты из доступных карточек и служат ориентиром. Укажите Санкт-Петербург и нужный размер у продавца для проверки цены, наличия и доставки. Пометки RANT перенесены с фотографии чек-листа.","Prices are estimates from available listings. Select Saint Petersburg and your size on the retailer’s site to check the price, stock and delivery. The RANT labels follow the photographed checklist."),
    sleepGuide:t("Безопасный сон · Американская академия педиатрии ↗","Safe sleep · American Academy of Pediatrics ↗"),
    careGuide:t("Безопасное купание и переноска · NHS ↗","Bath and carrier safety · NHS ↗"),
    localStores:t("Магазины «Детский мир» в Петербурге ↗","Detsky Mir stores in Saint Petersburg ↗")
  };
  Object.entries(labels).forEach(([id,value])=>{$(id).textContent=value;});
  $("departments").setAttribute("aria-label",t("Разделы каталога","Catalogue departments"));
  $("lang").textContent=t("EN","RU");
  $("lang").setAttribute("aria-label",t("Switch to English","Переключить на русский"));
  $("closeList").setAttribute("aria-label",t("Закрыть список","Close list"));
  renderCatalog(); updateCount(); renderList();
}
$("departments").addEventListener("click",event=>{
  const button=event.target.closest("[data-dept]");
  if(button) {showDepartment(button.dataset.dept);switchScene(department,true); document.querySelector('[data-dept="'+department+'"]').focus({preventScroll:true});}
});
$("items").addEventListener("click",event=>{const b=event.target.closest("[data-pick]"); if(b) pick(b.dataset.pick);});
$("priorities").addEventListener("click",event=>{
  const button=event.target.closest("[data-priority]");
  if (!button) return;
  priority=button.dataset.priority;
  renderCatalog();
  document.querySelector('[data-priority="'+priority+'"]').focus({preventScroll:true});
});
$("items").addEventListener("error",event=>{
  if (event.target instanceof HTMLImageElement) event.target.closest(".pic")?.remove();
},true);
$("lang").onclick=()=>{language=1-language;persist();render();};
$("openList").onclick=()=>{renderList();$("list").showModal();};
$("closeList").onclick=()=>$("list").close();
$("listRows").addEventListener("click",event=>{
  const b=event.target.closest("button[data-act]");
  if(!b) return;
  const need=byId.get(b.dataset.id)[1],line=selected[need];
  if(b.dataset.act==="remove") delete selected[need];
  else line.qty=Math.min(99,Math.max(1,line.qty+(b.dataset.act==="more"?1:-1)));
  persist(); renderList(); renderCatalog(); updateCount();
  const next=$("listRows").querySelector('[data-id="'+b.dataset.id+'"][data-act="'+b.dataset.act+'"]:not(:disabled)');
  (next || $("closeList")).focus({preventScroll:true});
});
restore();
bootRoom();
render();
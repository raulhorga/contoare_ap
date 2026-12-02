'use strict';
/* Casa mea: local-first month ledger, optional EtherCalc CSV synchronization. */
const ROOM='efzx9g0n1r12', BASE='https://calc.domainepublic.net', KEY='casa-contori-v1', PENDING='casa-contori-pending-v1';
const FIELDS=['water_small','water_large','gas','electricity','gas_bill','electric_bill','maintenance','internet_bill','other'];
const METER=FIELDS.slice(0,4), COST=FIELDS.slice(4);
const HEAD=['record_type','month',...FIELDS,'notes','updated_at','deleted'];
const MONTHS={ro:['Ianuarie','Februarie','Martie','Aprilie','Mai','Iunie','Iulie','August','Septembrie','Octombrie','Noiembrie','Decembrie'],en:['January','February','March','April','May','June','July','August','September','October','November','December']};
const L={ro:{brand:'Casa mea',subtitle:'Contoare & cheltuieli',navigation:'LOCUINȚA MEA',overview:'Prezentare',readings:'Contoare',bills:'Facturi',history:'Istoric',settings:'Setări',sidenote:'O evidență clară a consumurilor și cheltuielilor lunare, an după an.',workspace:'JURNALUL LOCUINȚEI',overviewDesc:'Tot ce consumi și plătești, într-un singur loc.',readingsDesc:'Citiri lunare și diferențe calculate automat.',billsDesc:'Toate facturile și cheltuielile în lei.',historyDesc:'Registrul anual complet, inspirat din tabelul tău.',settingsDesc:'Sincronizare, fișiere și preferințe.',sync:'↻ Sincronizează',export:'↓ Export Excel',year:'Anul',month:'Luna',editMonth:'✎ Completează luna',monthlyCosts:'Cheltuieli pe lună',costBreakdown:'Defalcarea costurilor',monthDetails:'Situația lunii selectate',meterRegister:'Registrul contoarelor',meterHint:'Citirile sunt cumulative. Consumul este diferența față de ultima citire anterioară.',billRegister:'Registrul facturilor',billsHint:'Sume efectiv facturate sau plătite, introduse în lei (RON).',annualHistory:'Istoric anual',historyHint:'Indexuri, consumuri și facturi — aceeași ordine din registrul pe hârtie, într-un tabel digital.',bills:'Facturi',readingLegend:'Index contor',consumptionLegend:'Consum lunar',costLegend:'Cost RON',ledgerScroll:'Glisează orizontal pentru a vedea întregul registru',overviewLead:'Panoul tău lunar, organizat ca un registru digital.',periodTitle:'PERIOADA DE RAPORTARE',date:'Luna',waterSmall:'Apă baie mică',waterLarge:'Apă baie mare',waterTotal:'Apă total mc',gas:'Gaz',electricity:'Curent',consumption:'Consum calculat',gasBill:'Factură gaz',electricBill:'Factură curent',maintenance:'Întreținere bloc',internetBill:'Internet / TV',other:'Altele',total:'Total',ethercalcTitle:'Salvare și sincronizare',ethercalcText:'Datele se păstrează local și se sincronizează cu EtherCalc când conexiunea permite. Nu suprascriem o foaie cu structură necunoscută.',import:'↑ Import CSV',importHint:'Importul adaugă sau actualizează luni folosind un CSV exportat din această aplicație. Fă un export de rezervă înainte.',preferences:'Preferințe',language:'Limbă',appearance:'Aspect',currencyHint:'Moneda: RON. Valorile înregistrate reprezintă sume reale; aplicația nu inventează tarife.',footer:'Registru pentru anii trecuți și viitori · RON',monthRecord:'FIȘĂ LUNARĂ',emptyHint:'Lasă necompletate valorile necunoscute. Introdu citirile cumulative, nu consumul.',readingSection:'Citiri contoare',costSection:'Facturi și cheltuieli (RON)',notes:'Observații',delete:'Șterge luna',cancel:'Anulează',save:'Salvează',none:'—',noData:'Nu există date pentru această lună.',noCosts:'Nu sunt facturi înregistrate pentru această lună.',noYear:'Nu există încă înregistrări în anul ales.',expenses:'Cheltuieli lunare',yearExpenses:'Cheltuieli anuale',waterUsed:'Apă consumată',electricUsed:'Curent consumat',gasUsed:'Gaz consumat',meterReading:'Citire',previousReading:'Citire precedentă',edit:'Editează',annualTotal:'TOTAL ANUAL',savedLocal:'Salvat local · sincronizare în așteptare',savedOnline:'Salvat în EtherCalc ✓',synced:'Sincronizat cu EtherCalc',syncing:'Se sincronizează…',offline:'Local · fără conexiune la EtherCalc',unsafe:'Foaia EtherCalc conține alte date sau un format necunoscut. Nu o suprascriem.',syncFail:'Nu se poate confirma salvarea în EtherCalc. Datele rămân local.',invalid:'Verifică valorile introduse.',deleted:'Luna a fost ștearsă.',deleteConfirm:'Ștergi toate citirile și facturile pentru această lună?',importConfirm:'Importi înregistrările din CSV? Lunile existente pot fi actualizate.',imported:'Import finalizat.',importError:'Fișier CSV incompatibil. Folosește un export din această aplicație.',readingReset:'Contorul este mai mic decât citirea anterioară — verifică schimbarea contorului.',noPrevious:'Fără citire anterioară',detail:'Detalii'},en:{brand:'My home',subtitle:'Meters & expenses',navigation:'MY HOME',overview:'Overview',readings:'Meters',bills:'Bills',history:'History',settings:'Settings',sidenote:'A clear record of household use and expenses, month after month.',workspace:'HOME LEDGER',overviewDesc:'Every reading and payment, all in one place.',readingsDesc:'Monthly readings and automatically calculated usage.',billsDesc:'All household bills and expenses in RON.',historyDesc:'Full yearly ledger, based on your paper sheet.',settingsDesc:'Synchronization, files and preferences.',sync:'↻ Sync',export:'↓ Export Excel',year:'Year',month:'Month',editMonth:'✎ Fill in month',monthlyCosts:'Monthly expenses',costBreakdown:'Expense breakdown',monthDetails:'Selected month',meterRegister:'Meter ledger',meterHint:'Readings are cumulative. Usage is the difference from the previous recorded reading.',billRegister:'Bills ledger',billsHint:'Actual billed or paid amounts, entered in Romanian lei (RON).',annualHistory:'Yearly history',historyHint:'Readings, usage and bills — the same order as your paper sheet, in a digital ledger.',bills:'Bills',readingLegend:'Meter reading',consumptionLegend:'Monthly use',costLegend:'Cost RON',ledgerScroll:'Scroll sideways to explore the entire ledger',overviewLead:'Your monthly dashboard, styled like a digital ledger.',periodTitle:'REPORTING PERIOD',date:'Month',waterSmall:'Small bathroom water',waterLarge:'Large bathroom water',waterTotal:'Total water m³',gas:'Gas',electricity:'Electricity',consumption:'Calculated usage',gasBill:'Gas bill',electricBill:'Electricity bill',maintenance:'Building maintenance',internetBill:'Internet / TV',other:'Other',total:'Total',ethercalcTitle:'Saving & synchronization',ethercalcText:'Data is stored locally and synchronized with EtherCalc when the connection allows. Sheets with unrecognized structures are never overwritten.',import:'↑ Import CSV',importHint:'Import merges months from a CSV exported by this app. Make a backup export first.',preferences:'Preferences',language:'Language',appearance:'Appearance',currencyHint:'Currency: RON. Amounts are actual bill values; the app does not invent utility rates.',footer:'Ledger for past and future years · RON',monthRecord:'MONTHLY RECORD',emptyHint:'Leave unknown values blank. Enter cumulative readings, not usage.',readingSection:'Meter readings',costSection:'Bills and expenses (RON)',notes:'Notes',delete:'Delete month',cancel:'Cancel',save:'Save',none:'—',noData:'No entries for this month.',noCosts:'No bills recorded for this month.',noYear:'No entries in the selected year yet.',expenses:'Monthly expenses',yearExpenses:'Annual expenses',waterUsed:'Water usage',electricUsed:'Electricity usage',gasUsed:'Gas usage',meterReading:'Reading',previousReading:'Previous reading',edit:'Edit',annualTotal:'YEAR TOTAL',savedLocal:'Saved locally · sync pending',savedOnline:'Saved in EtherCalc ✓',synced:'Synced with EtherCalc',syncing:'Syncing…',offline:'Local · cannot reach EtherCalc',unsafe:'EtherCalc already contains other data or an unknown format. We will not overwrite it.',syncFail:'Could not verify saving to EtherCalc. Data remains on this device.',invalid:'Check the entered values.',deleted:'Month deleted.',deleteConfirm:'Delete all readings and bills for this month?',importConfirm:'Import CSV entries? Existing months may be updated.',imported:'CSV import complete.',importError:'Incompatible CSV. Use a file exported by this app.',readingReset:'Reading lower than the previous one — check if the meter was replaced.',noPrevious:'No previous reading',detail:'Details'}};
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let lang=localStorage.getItem('casa-meter-lang')==='en'?'en':'ro',theme=localStorage.getItem('casa-meter-theme')==='dark'?'dark':'light';
let tab='sheet',year=new Date().getFullYear(),month=new Date().getMonth()+1,records=[],pending=localStorage.getItem(PENDING)==='1',blocked=false,syncBusy=false,syncTimer=0,toastTimer=0,revision=0;
const SHEET_COLUMNS=['water_large','water_small','gas','electricity','digi','gas_bill','electric_bill','maintenance','cold_water','admin','block_rest','rate','other'];
const SHEET_COSTS=['digi','gas_bill','electric_bill','maintenance','cold_water','admin','block_rest','rate','other'];
const SHEET_LABELS={ro:{sheet:'Registru Excel',sheetDesc:'Tabelul tău de întreținere, cu editare direct în celule.',sheetTitle:'Evidență contoare și cheltuieli',sheetEyebrow:'REGISTRUL LOCUINȚEI',sheetHelp:'01.11 și 15.11.2026 au datele inițiale. 01.12.2026 este liberă; din 15.12.2026 apare doar ziua de 15, lunar. Editează direct în celule.',sheetDate:'Data',colWaterLarge:'Contor baie mare',colWaterSmall:'Contor baie mică',colGas:'Contor gaz',colElectric:'Contor curent',coldWater:'Apă rece',admin:'Admin.',otherBlock:'Alte chelt. bloc – rest',rate:'Rată',addDate:'+ Adaugă dată',sheetExport:'↓ Export Excel (.xlsx)',autoSave:'Salvare automată',sheetScroll:'Derulează orizontal pentru toate coloanele →',sheetNote:'Valorile numerice se reflectă și în prezentare, contoare și facturi.',dateExists:'Această dată există deja.',invalidDate:'Selectează o dată validă.',sheetRows:'rânduri',usageColumn:'Consum',usageNote:'Consum = index curent − ultima citire numerică anterioară. Câmpurile x și cele goale nu sunt calculate.'},en:{sheet:'Excel ledger',sheetDesc:'Your household record in an editable spreadsheet.',sheetTitle:'Meter and expense ledger',sheetEyebrow:'HOME SPREADSHEET',sheetHelp:'Initial values are filled for 1 and 15 Nov 2026. 1 Dec is blank; from 15 Dec 2026 only the 15th appears each month. Edit cells directly.',sheetDate:'Date',colWaterLarge:'Large bath meter',colWaterSmall:'Small bath meter',colGas:'Gas meter',colElectric:'Electricity meter',coldWater:'Cold water',admin:'Admin.',otherBlock:'Other building costs',rate:'Installment',addDate:'+ Add date',sheetExport:'↓ Export Excel (.xlsx)',autoSave:'Autosave',sheetScroll:'Scroll sideways to see every column →',sheetNote:'Numeric values are also reflected in Overview, Meters and Bills.',dateExists:'This date already exists.',invalidDate:'Choose a valid date.',sheetRows:'rows',usageColumn:'Usage',usageNote:'Usage = current reading − last previous numeric reading. Blank values and x are skipped.'}};
const t=k=>SHEET_LABELS[lang][k]||L[lang][k]||k;
const pad=n=>String(n).padStart(2,'0'),monthKey=(y,m)=>`${y}-${pad(m)}`,monthName=m=>MONTHS[lang][m-1],fmt=n=>Number(n).toLocaleString(lang==='ro'?'ro-RO':'en-GB',{maximumFractionDigits:2}),money=n=>fmt(n)+' RON';
const escapeHtml=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function notify(s){const el=$('#toast');el.textContent=s;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),3500)}
function status(s,type=''){const el=$('#status');el.textContent='● '+s;el.className='status '+type;$('#syncDetail').textContent=s;}
function safeNumber(v){if(v===null||v===undefined||v==='')return null;const n=Number(String(v).replace(',','.'));return Number.isFinite(n)&&n>=0?n:null;}
function clean(r){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(String(r.month||'')))return null;const obj={record_type:'month',month:r.month,notes:String(r.notes||'').slice(0,30000),updated_at:r.updated_at||new Date().toISOString(),deleted:r.deleted===true||r.deleted==='true'||r.deleted==='1'};for(const f of FIELDS)obj[f]=safeNumber(r[f]);return obj;}
function loadCache(){try{const x=JSON.parse(localStorage.getItem(KEY)||'[]');records=Array.isArray(x)?x.map(clean).filter(Boolean):[];}catch{records=[];}}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(records));localStorage.setItem(PENDING,pending?'1':'0');}catch(e){status('Local storage unavailable','bad');}}
function get(k){return records.find(r=>r.month===k&&!r.deleted)}
function merge(a,b){const map=new Map();for(const r of [...a,...b]){const old=map.get(r.month);if(!old||Date.parse(r.updated_at||'1970-01-01')>=Date.parse(old.updated_at||'1970-01-01'))map.set(r.month,r);}return [...map.values()].sort((x,y)=>x.month.localeCompare(y.month));}
function modify(r){records=merge(records,[clean(r)]);pending=true;revision++;persist();render();status(t('savedLocal'),'bad');if(!blocked)scheduleSync();}
function earlierReading(k,f){return records.filter(r=>!r.deleted&&r.month<k&&r[f]!==null).sort((a,b)=>b.month.localeCompare(a.month))[0]||null}
function usage(k,f){const r=get(k);if(!r||r[f]===null)return null;const prev=earlierReading(k,f);if(!prev)return null;const diff=r[f]-prev[f];return diff<0?null:Math.round(diff*1000)/1000;}
function total(r){return r?COST.reduce((s,f)=>s+(r[f]??0),0):0}
function yearRows(){return Array.from({length:12},(_,i)=>({k:monthKey(year,i+1),m:i+1,r:get(monthKey(year,i+1))}));}
function selectYears(){const found=records.map(r=>Number(r.month.slice(0,4)));const min=Math.min(year-2,...found,new Date().getFullYear()-1),max=Math.max(year+3,...found,new Date().getFullYear()+3);$('#year').innerHTML=Array.from({length:max-min+1},(_,i)=>max-i).map(y=>`<option value="${y}" ${year===y?'selected':''}>${y}</option>`).join('');$('#month').innerHTML=MONTHS[lang].map((n,i)=>`<option value="${i+1}" ${month===i+1?'selected':''}>${n}</option>`).join('')}
function translate(){document.documentElement.lang=lang;document.documentElement.dataset.theme=theme;localStorage.setItem('casa-meter-lang',lang);localStorage.setItem('casa-meter-theme',theme);$$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$('#lang').textContent=lang==='ro'?'EN':'RO';$('#theme').textContent=theme==='light'?'☾':'☀';$('#langSelect').value=lang;$('#themeSelect').value=theme;const meta=$('meta[name="theme-color"]');meta.content=theme==='dark'?'#101a2b':'#eef2f7';setTab(tab)}
function positionPeriod(){
 const period=$('.period'), sheet=$('#sheetView'), heading=$('.heading');
 const compact=window.matchMedia('(max-width:680px)').matches&&tab==='sheet';
 if(compact){sheet.after(period);}else{heading.after(period);}
 document.body.classList.toggle('compact-sheet',compact);
}
function setTab(v){tab=v;$$('[data-tab]').forEach(e=>e.classList.toggle('on',e.dataset.tab===v));$$('.view').forEach(e=>e.hidden=e.id!==v+'View');$('#pageTitle').textContent=t(v);$('#pageDesc').textContent=t(v+'Desc');positionPeriod();render()}
function metric(label,value,note){return `<article class="metric"><div class="metriclabel">${escapeHtml(label)}</div><strong>${escapeHtml(value)}</strong><small>${escapeHtml(note||'')}</small></article>`}
function renderOverview(){const k=monthKey(year,month),r=get(k),rows=yearRows(),annual=rows.reduce((s,x)=>s+total(x.r),0),wa=[usage(k,'water_small'),usage(k,'water_large')],water=wa.every(v=>v===null)?null:wa.reduce((s,v)=>s+(v??0),0);$('#kpis').innerHTML=metric(t('expenses'),r?money(total(r)):'—',monthName(month)+' '+year)+metric(t('yearExpenses'),money(annual),String(year))+metric(t('waterUsed'),water===null?'—':fmt(water)+' mc',monthName(month))+metric(t('electricUsed'),usage(k,'electricity')===null?'—':fmt(usage(k,'electricity'))+' kWh',monthName(month));
const max=Math.max(...rows.map(x=>total(x.r)),1);$('#chartYear').textContent=year;$('#chart').innerHTML=rows.map(x=>`<div class="barcol ${month===x.m?'selected':''}" title="${monthName(x.m)}: ${money(total(x.r))}"><div class="barlabel">${x.r?fmt(total(x.r)):' '}</div><div class="bartrack"><div class="barfill" style="height:${Math.max(0,total(x.r)/max*100)}%"></div></div><small>${monthName(x.m).slice(0,3)}</small></div>`).join('');
const costs=r?COST.filter(f=>r[f]!==null):[],grand=costs.reduce((s,f)=>s+r[f],0);$('#breakdown').innerHTML=costs.length?costs.map((f,i)=>`<div class="breakrow"><div><span class="swatch tone${i%5}"></span><span>${escapeHtml(t(f==='gas_bill'?'gasBill':f==='electric_bill'?'electricBill':f==='internet_bill'?'internetBill':f))}</span><strong>${money(r[f])}</strong></div><div class="progress"><div class="progressfill tone${i%5}" style="width:${grand?r[f]/grand*100:0}%"></div></div></div>`).join(''):`<p class="empty">${t('noCosts')}</p>`;
const readings=[['water_small','mc'],['water_large','mc'],['gas','mc'],['electricity','kWh']];$('#summary').innerHTML=r?readings.map(([f,u])=>{const val=usage(k,f);return `<div class="summaryrow"><span>${t(f)} <small>${t('meterReading')}: ${r[f]===null?'—':fmt(r[f])} ${u}</small></span><b>${val===null?'—':fmt(val)+' '+u}</b></div>`}).join('')+COST.filter(f=>r[f]!==null).map(f=>`<div class="summaryrow"><span>${t(f==='gas_bill'?'gasBill':f==='electric_bill'?'electricBill':f==='internet_bill'?'internetBill':f)}</span><b>${money(r[f])}</b></div>`).join('')+`<div class="summaryrow totalrow"><span>${t('total')}</span><b>${money(total(r))}</b></div>${r.notes&&!r.notes.startsWith(SHEET_PREFIX)?`<p class="note">${escapeHtml(r.notes)}</p>`:''}`:`<p class="empty">${t('noData')}</p>`;}
function editButton(k){return `<button class="editbtn" data-edit="${k}" title="${t('edit')}">✎</button>`}
function renderTables(){const rr=yearRows();$('#metersTable').innerHTML=rr.map(x=>`<tr class="${month===x.m?'selectedrow':''}"><th>${monthName(x.m)}</th>${METER.map(f=>`<td>${x.r&&x.r[f]!==null?fmt(x.r[f]):'—'}</td>`).join('')}<td class="compact">${METER.map(f=>`${t(f)}: ${usage(x.k,f)===null?'—':fmt(usage(x.k,f))}`).join('<br>')}</td><td>${editButton(x.k)}</td></tr>`).join('');$('#billsTable').innerHTML=rr.map(x=>`<tr class="${month===x.m?'selectedrow':''}"><th>${monthName(x.m)}</th>${COST.map(f=>`<td>${x.r&&x.r[f]!==null?fmt(x.r[f]):'—'}</td>`).join('')}<td class="moneycell">${x.r?fmt(total(x.r)):'—'}</td><td>${editButton(x.k)}</td></tr>`).join('');$('#ledgerYear').textContent=year;
const val=(r,f)=>r&&r[f]!==null?fmt(r[f]):'—';
const use=(k,f)=>{const u=usage(k,f);return u===null?'—':fmt(u)};
$('#historyTable').innerHTML=rr.map(x=>{const a=usage(x.k,'water_small'),b=usage(x.k,'water_large'),water=a===null&&b===null?null:(a??0)+(b??0);return `<tr class="${month===x.m?'selectedrow':''}"><th><span class="monthcell">${monthName(x.m)}</span><small>${year}</small></th>${METER.map(f=>`<td class="readingcell">${val(x.r,f)}</td><td class="usagecell">${use(x.k,f)}</td>`).join('')}${COST.map(f=>`<td class="costcell">${val(x.r,f)}</td>`).join('')}<td class="usagecell">${water===null?'—':fmt(water)}</td><td class="moneycell">${x.r?fmt(total(x.r)):'—'}</td><td>${editButton(x.k)}</td></tr>`}).join('');
const sumUse=f=>rr.reduce((s,x)=>s+(usage(x.k,f)??0),0);
const sumCost=f=>rr.reduce((s,x)=>s+(x.r?.[f]??0),0);
$('#historyFoot').innerHTML=`<tr><th>${t('annualTotal')}</th>${METER.map(f=>`<td class="readingcell">—</td><td class="usagecell">${fmt(sumUse(f))}</td>`).join('')}${COST.map(f=>`<td>${fmt(sumCost(f))}</td>`).join('')}<td>${fmt(sumUse('water_small')+sumUse('water_large'))}</td><td class="moneycell">${money(rr.reduce((s,x)=>s+total(x.r),0))}</td><td></td></tr>`;}
function render(){selectYears();renderOverview();renderTables();renderSheet();}
function openEditor(k=monthKey(year,month)){const [y,m]=k.split('-').map(Number);year=y;month=m;render();const r=get(k);$('#editorHeading').textContent=monthName(m)+' '+y;$('#entryForm').dataset.month=k;for(const f of FIELDS)$('#entryForm').elements.namedItem(f).value=r?.[f]??'';$('#entryForm').elements.namedItem('notes').value=r?.notes?.startsWith(SHEET_PREFIX)?sheetPayload(r).memo:(r?.notes??'');$('#delete').hidden=!r;$('#editor').showModal();}
function saveEntry(e){e.preventDefault();const form=$('#entryForm'),k=form.dataset.month,previous=get(k);const r={record_type:'month',month:k,notes:previous?.notes?.startsWith(SHEET_PREFIX)?SHEET_PREFIX+JSON.stringify({...sheetPayload(previous),memo:form.elements.namedItem('notes').value.trim()}):form.elements.namedItem('notes').value.trim(),updated_at:new Date().toISOString(),deleted:false};for(const f of FIELDS){const value=form.elements.namedItem(f).value.trim().replace(',','.');const num=safeNumber(value);if(value!==''&&num===null){notify(t('invalid'));return;}r[f]=num;}modify(r);$('#editor').close();if(METER.some(f=>r[f]!==null&&earlierReading(k,f)&&r[f]<earlierReading(k,f)[f]))notify(t('readingReset'));}
function csvParse(s){s=String(s||'').replace(/^\ufeff/,'');const rows=[];let row=[],cell='',quoted=false;for(let i=0;i<s.length;i++){const c=s[i];if(quoted){if(c==='"'&&s[i+1]==='"'){cell+='"';i++}else if(c==='"')quoted=false;else cell+=c;}else if(c==='"')quoted=true;else if(c===','){row.push(cell);cell='';}else if(c==='\n'){row.push(cell.replace(/\r$/,''));rows.push(row);row=[];cell='';}else cell+=c}if(row.length||cell){row.push(cell.replace(/\r$/,''));rows.push(row)}return rows;}
function csvMake(rows){return rows.map(row=>row.map(v=>{const s=String(v??'');return /[",\r\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s}).join(',')).join('\r\n')+'\r\n';}
function serialize(rs){return csvMake([HEAD,...rs.slice().sort((a,b)=>a.month.localeCompare(b.month)).map(r=>HEAD.map(f=>f==='deleted'?String(!!r.deleted):(r[f]??'')))]);}
function parseRemote(s){const rows=csvParse(s).filter(row=>row.some(c=>String(c).trim()));if(!rows.length)return {safe:true,rows:[]};const head=rows[0].map(c=>String(c).trim().toLowerCase());if(!HEAD.every(c=>head.includes(c)))return {safe:false,rows:[]};const parsed=[];for(const row of rows.slice(1)){const raw=Object.fromEntries(HEAD.map(f=>[f,row[head.indexOf(f)]??'']));if(raw.record_type!=='month')return {safe:false,rows:[]};const x=clean(raw);if(!x)return {safe:false,rows:[]};parsed.push(x);}return {safe:true,rows:parsed};}
async function request(url,opts={}){const c=new AbortController(),timer=setTimeout(()=>c.abort(),12000);try{const r=await fetch(url,{...opts,cache:'no-store',signal:c.signal});if(!r.ok)throw Error('HTTP '+r.status);return await r.text();}finally{clearTimeout(timer)}}
async function readSheet(){let last;for(const url of [`${BASE}/_/${ROOM}/csv?v=${Date.now()}`,`${BASE}/=${ROOM}.csv?v=${Date.now()}`]){try{return parseRemote(await request(url))}catch(e){last=e}}throw last;}
async function writeSheet(rs){await request(`${BASE}/_/${ROOM}`,{method:'PUT',headers:{'Content-Type':'text/csv; charset=utf-8'},body:serialize(rs)});}
function scheduleSync(){clearTimeout(syncTimer);syncTimer=setTimeout(()=>sync(true),1100);}
async function sync(silent=false){if(syncBusy)return;syncBusy=true;status(t('syncing'));try{const remote=await readSheet();if(!remote.safe){blocked=true;status(t('unsafe'),'bad');if(!silent)notify(t('unsafe'));return;}blocked=false;const initialRevision=revision;const combined=merge(remote.rows,records);records=combined;persist();if(pending){const snapshot=combined.map(r=>({...r}));await writeSheet(snapshot);const verification=await readSheet();if(!verification.safe||snapshot.some(r=>!verification.rows.some(v=>v.month===r.month&&v.updated_at===r.updated_at)))throw Error('Write not verified');records=merge(verification.rows,records);pending=revision!==initialRevision;persist();}status(pending?t('savedLocal'):t('synced'),pending?'bad':'ok');if(!silent)notify(pending?t('savedLocal'):t('synced'));render();}catch(e){console.warn('EtherCalc sync:',e);status(pending?t('savedLocal'):t('offline'),'bad');if(!silent)notify(t('syncFail'));}finally{syncBusy=false;}}
function exportCsv(){const blob=new Blob(['\ufeff'+serialize(records)],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='casa-contori-'+new Date().toISOString().slice(0,10)+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);}
async function importCsv(file){try{const parsed=parseRemote(await file.text());if(!parsed.safe||!parsed.rows.length)throw Error('CSV');if(!confirm(t('importConfirm')))return;records=merge(records,parsed.rows);pending=true;revision++;persist();render();status(t('savedLocal'),'bad');notify(t('imported'));if(!blocked)scheduleSync();}catch(e){notify(t('importError'))}}
// The mobile view is only a second editor for the same underlying monthly rows.
let mobileView='excel'; // On phones, open the editable Excel grid immediately; cards remain optional.
const MOBILE_LABELS={
 ro:{mobileCards:'Fișe lunare',mobileExcel:'Tabel Excel',mobileMeters:'Contoare și consum',mobileExpenses:'Facturi și cheltuieli',mobileReading:'Index',mobileConsumption:'Consum',mobileEmpty:'Nicio valoare introdusă',mobileFilled:'completate',mobileUsage:'consumuri',mobileTap:'Atinge pentru completare',mobileMoney:'RON'},
 en:{mobileCards:'Monthly cards',mobileExcel:'Excel table',mobileMeters:'Meters and usage',mobileExpenses:'Bills and expenses',mobileReading:'Reading',mobileConsumption:'Usage',mobileEmpty:'No entries yet',mobileFilled:'filled',mobileUsage:'usage values',mobileTap:'Tap to edit',mobileMoney:'RON'}
};
function mobileT(k){return MOBILE_LABELS[lang][k]||t(k)}
function syncMobileMode(){
 document.querySelectorAll('[data-i=mobileCards]').forEach(e=>e.textContent=mobileT('mobileCards'));
 document.querySelectorAll('[data-i=mobileExcel]').forEach(e=>e.textContent=mobileT('mobileExcel'));
 const view=$('#sheetView');if(!view)return;
 view.classList.toggle('mobile-excel-mode',mobileView==='excel');
 $('#mobileCardsMode')?.classList.toggle('active',mobileView==='cards');
 $('#mobileExcelMode')?.classList.toggle('active',mobileView==='excel');
}
function renderMobileSheet(dates,history){
 const container=$('#mobileSheetCards');if(!container)return;
 const previousOpen=new Set([...container.querySelectorAll('details[open]')].map(e=>e.dataset.mobileDate));
 const hasExisting=container.querySelector('details')!==null;
 const names={water_large:'colWaterLarge',water_small:'colWaterSmall',gas:'colGas',electricity:'colElectric',digi:'DIGI',gas_bill:'gasBill',electric_bill:'electricBill',maintenance:'maintenance',cold_water:'coldWater',admin:'admin',block_rest:'otherBlock',rate:'rate',other:'other'};
 const fieldLabel=f=>f==='digi'?'DIGI':t(names[f]);
 const editing=(d,f)=>`<input class="mobile-field-input" type="text" inputmode="decimal" spellcheck="false" autocomplete="off" data-sheet-date="${d}" data-sheet-field="${f}" aria-label="${escapeHtml(dateDisplay(d)+' '+fieldLabel(f))}" placeholder="—" value="${escapeHtml(sheetRow(d)[f]??'')}">`;
 const card=(d,i)=>{
  const row=sheetRow(d),filled=SHEET_COLUMNS.filter(f=>String(row[f]??'').trim()!=='').length;
  const used=SHEET_METERS.map(f=>sheetConsumption(d,f,history));
  const totalUsage=used.filter(v=>v!==null).length;
  const expenseValues=SHEET_COSTS.map(f=>readingNumber(row[f])).filter(v=>v!==null);
  const totalExpenses=expenseValues.length?expenseValues.reduce((a,b)=>a+b,0):null;
  const summary=totalExpenses!==null?`${money(totalExpenses)}`:`${filled} / ${SHEET_COLUMNS.length} ${mobileT('mobileFilled')}`;
  const meters=SHEET_METERS.map((f,j)=>`<div class="mobile-meter"><div class="mobile-meter-top"><span>${escapeHtml(fieldLabel(f))}</span><span class="mobile-usage">${mobileT('mobileConsumption')}: <b>${used[j]===null?'—':fmt(used[j])}</b> <small>${f==='electricity'?'kWh':'m³'}</small></span></div><label class="mobile-field-label">${mobileT('mobileReading')}${editing(d,f)}</label></div>`).join('');
  const expenses=SHEET_COSTS.map(f=>`<label class="mobile-expense"><span>${escapeHtml(fieldLabel(f))}</span>${editing(d,f)}</label>`).join('');
  const open=hasExisting?previousOpen.has(d):d==='2026-12-01'||(year>2026&&d===`${year}-01-15`);
  return `<details class="mobile-month" data-mobile-date="${d}" ${open?'open':''}><summary><span class="mobile-date-icon">${d.slice(-2)}</span><span class="mobile-date-copy"><strong>${dateDisplay(d)}</strong><small>${filled?`${filled} ${mobileT('mobileFilled')} · ${totalUsage} ${mobileT('mobileUsage')}`:mobileT('mobileTap')}</small></span><span class="mobile-card-right"><b>${summary}</b><span class="mobile-chevron">⌄</span></span></summary><div class="mobile-month-body"><div class="mobile-section-head"><span>◉ ${mobileT('mobileMeters')}</span><small>m³ / kWh</small></div><div class="mobile-meter-grid">${meters}</div><div class="mobile-section-head mobile-cost-head"><span>▣ ${mobileT('mobileExpenses')}</span><small>RON</small></div><div class="mobile-expenses-grid">${expenses}</div></div></details>`;
 };
 container.innerHTML=dates.map(card).join('');
 syncMobileMode();
}
const SHEET_PREFIX='LEDGER_V2:';
function sheetPayload(r){if(r?.notes?.startsWith(SHEET_PREFIX)){try{const p=JSON.parse(r.notes.slice(SHEET_PREFIX.length));return {rows:p.rows&&typeof p.rows==='object'?p.rows:{},extraDates:Array.isArray(p.extraDates)?p.extraDates:[],memo:String(p.memo||'')};}catch{}}return {rows:{},extraDates:[],memo:r?.notes||''};}
function sheetRow(date){const key=date.slice(0,7),r=get(key),p=sheetPayload(r);if(p.rows[date])return p.rows[date];if(date.endsWith('-01')&&r&&!r.notes?.startsWith(SHEET_PREFIX)){const old={};for(const f of SHEET_COLUMNS)old[f]=r[f]===null||r[f]===undefined?'':String(r[f]);if(r.internet_bill!==null)old.digi=String(r.internet_bill);return old;}return {};}
// Calendar fix: first three dates 01/11, 15/11, 01/12/2026; from 15/12/2026, ONLY the 15th.
function allowedSheetDate(d){return d==='2026-11-01'||d==='2026-11-15'||d==='2026-12-01'||(d>='2026-12-15'&&/^\d{4}-(0[1-9]|1[0-2])-15$/.test(d));}
function sheetDates(){const dates=[];if(year===2026)dates.push('2026-11-01','2026-11-15','2026-12-01','2026-12-15');if(year>2026)for(let m=1;m<=12;m++)dates.push(monthKey(year,m)+'-15');return dates;}

function dateDisplay(d){const [y,m,day]=d.split('-');return `${day}.${m}.${y}`;}
// Consumurile se calculează folosind date calendaristice, NU totalurile lunare.
// Ignorăm x și celulele goale; dacă indexul scade, nu afișăm consum negativ.
const SHEET_METERS=['water_large','water_small','gas','electricity'];
function readingNumber(raw){
 const value=String(raw??'').trim();
 if(!value||value.toLowerCase()==='x')return null;
 const numeric=Number(value.replace(',','.'));
 return Number.isFinite(numeric)&&numeric>=0?numeric:null;
}
function allDatedReadings(){
 const dates=new Set(['2026-11-01','2026-11-15','2026-12-01']);
 for(const record of records){
  if(record.deleted)continue;
  const payload=sheetPayload(record);
  for(const d of Object.keys(payload.rows))if(/^\d{4}-\d{2}-\d{2}$/.test(d))dates.add(d);
 }
 return [...dates].sort().map(date=>({date,row:sheetRow(date)}));
}
function sheetConsumption(date,field,datedRows){
 const history=datedRows||allDatedReadings(),current=readingNumber(sheetRow(date)[field]);
 if(current===null)return null;
 for(let i=history.length-1;i>=0;i--){
  if(history[i].date>=date)continue;
  const previous=readingNumber(history[i].row[field]);
  if(previous===null)continue;
  const result=current-previous;
  return result>=0?Math.round(result*1000)/1000:null;
 }
 return null;
}
function renderSheet(){
 const body=$('#sheetBody');if(!body)return;
 const dates=sheetDates(),history=allDatedReadings();
 body.innerHTML=dates.map((d,i)=>`<tr data-row-date="${d}"><th scope="row"><span class="rownum">${i+1}</span><span>${dateDisplay(d)}</span></th>${SHEET_COLUMNS.map(f=>{
  const cell=`<td><input class="sheet-cell" data-sheet-date="${d}" data-sheet-field="${f}" aria-label="${escapeHtml(d+' '+f)}" type="text" inputmode="decimal" spellcheck="false" autocomplete="off" value="${escapeHtml(sheetRow(d)[f]??'')}"></td>`;
  if(!SHEET_METERS.includes(f))return cell;
  const used=sheetConsumption(d,f,history);
  return cell+`<td class="consumption-cell" data-consumption-date="${d}" data-consumption-field="${f}" title="${escapeHtml(t('usageNote'))}">${used===null?'—':fmt(used)}</td>`;
 }).join('')}</tr>`).join('');
 renderMobileSheet(dates,history);
 $('#sheetCounter').textContent=`${dates.length} ${t('sheetRows')} · ${year}`;
}
function saveSheetCell(date,field,value){const k=date.slice(0,7),old=get(k),p=sheetPayload(old),row={...sheetRow(date)};value=String(value).trim();if(value&&value.toLowerCase()!=='x'&&(!Number.isFinite(Number(value.replace(',','.')))||Number(value.replace(',','.'))<0)){notify(t('invalid'));renderSheet();return;}row[field]=value;p.rows[date]=row;const allRows=Object.entries(p.rows).sort(([a],[b])=>a.localeCompare(b));const updated={record_type:'month',month:k,updated_at:new Date().toISOString(),deleted:false,notes:SHEET_PREFIX+JSON.stringify(p)};for(const f of FIELDS)updated[f]=old?.[f]??null;
for(const f of METER){const entries=allRows.map(([,r])=>r[f]).filter(v=>v!==undefined&&v!==''&&v.toLowerCase?.()!=='x'&&Number.isFinite(Number(String(v).replace(',','.'))));updated[f]=entries.length?Number(entries.at(-1).replace(',','.')):null;}
const map={gas_bill:'gas_bill',electric_bill:'electric_bill',maintenance:'maintenance',internet_bill:'digi'};
for(const [target,source] of Object.entries(map)){const values=allRows.map(([,r])=>r[source]).filter(v=>v!==undefined&&v!==''&&String(v).toLowerCase()!=='x'&&Number.isFinite(Number(String(v).replace(',','.'))));updated[target]=values.length?values.reduce((sum,v)=>sum+Number(String(v).replace(',','.')),0):null;}
const otherFields=['cold_water','admin','block_rest','rate','other'];const otherValues=allRows.flatMap(([,r])=>otherFields.map(f=>r[f])).filter(v=>v!==undefined&&v!==''&&String(v).toLowerCase()!=='x'&&Number.isFinite(Number(String(v).replace(',','.'))));updated.other=otherValues.length?otherValues.reduce((sum,v)=>sum+Number(String(v).replace(',','.')),0):null;
modify(updated);}
function addSheetDate(d){if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||Number.isNaN(Date.parse(d))||new Date(d+'T12:00:00').toISOString().slice(0,10)!==d){notify(t('invalidDate'));return false;}if(!allowedSheetDate(d)){notify(lang==='ro'?'Din 15.12.2026 este permisă doar ziua de 15 a fiecărei luni.':'From 15 December 2026 only the 15th of each month is permitted.');return false;}if(sheetDates().includes(d)){notify(t('dateExists'));return false;}const k=d.slice(0,7),r=get(k),p=sheetPayload(r);p.extraDates.push(d);const updated={record_type:'month',month:k,notes:SHEET_PREFIX+JSON.stringify(p),updated_at:new Date().toISOString(),deleted:false};for(const f of FIELDS)updated[f]=r?.[f]??null;year=Number(d.slice(0,4));modify(updated);return true;}
// Both export formats use the exact same up-to-date spreadsheet rows.
function currentLedgerExport(){
 const labels=['colWaterLarge','colWaterSmall','colGas','colElectric','DIGI','gasBill','electricBill','maintenance','coldWater','admin','otherBlock','rate','other'];
 const head=[lang==='ro'?'Data':'Date'],usageColumns=[];
 for(let i=0;i<SHEET_COLUMNS.length;i++){
  head.push(labels[i]==='DIGI'?'DIGI':t(labels[i]));
  if(SHEET_METERS.includes(SHEET_COLUMNS[i])){usageColumns.push(head.length);head.push(t('usageColumn'));}
 }
 const history=allDatedReadings();
 const rows=sheetDates().map(d=>{
  const row=[dateDisplay(d)];
  for(const f of SHEET_COLUMNS){
   const raw=sheetRow(d)[f]??'',number=readingNumber(raw);
   row.push(number===null?raw:number);
   if(SHEET_METERS.includes(f)){const consumption=sheetConsumption(d,f,history);row.push(consumption===null?'':consumption);}
  }
  return row;
 });
 return {head,rows,usageColumns};
}
function commitActiveCell(){const active=document.activeElement;if(active?.matches?.('[data-sheet-date][data-sheet-field]'))active.blur();}
function exportSheetXlsx(){
 commitActiveCell();
 const {head,rows,usageColumns}=currentLedgerExport();
 if(typeof window.downloadLedgerXlsx!=='function'){notify(lang==='ro'?'Exportul Excel nu este disponibil. Verifică fișierele aplicației.':'Excel export unavailable. Check application files.');return;}
 window.downloadLedgerXlsx(head,rows,usageColumns,'casa-mea-registru-'+year+'.xlsx');
}
function exportSheetCsv(){
 commitActiveCell();const {head,rows}=currentLedgerExport();
 const blob=new Blob(['\ufeff'+csvMake([head,...rows])],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='casa-mea-registru-'+year+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),12000);
}
function wire(){document.addEventListener('click',e=>{const nav=e.target.closest('[data-tab]');if(nav){setTab(nav.dataset.tab);return}const edit=e.target.closest('[data-edit]');if(edit){openEditor(edit.dataset.edit);return}if(e.target.closest('[data-close]'))e.target.closest('dialog')?.close();});$('#mobileSheetCards').addEventListener('change',e=>{const cell=e.target.closest('[data-sheet-field]');if(cell)saveSheetCell(cell.dataset.sheetDate,cell.dataset.sheetField,cell.value);});$('#mobileCardsMode').onclick=()=>{mobileView='cards';localStorage.setItem('casa-mobile-register-view',mobileView);syncMobileMode();};$('#mobileExcelMode').onclick=()=>{mobileView='excel';localStorage.setItem('casa-mobile-register-view',mobileView);syncMobileMode();};$('#sheetBody').addEventListener('change',e=>{const cell=e.target.closest('[data-sheet-field]');if(cell)saveSheetCell(cell.dataset.sheetDate,cell.dataset.sheetField,cell.value);});$('#sheetBody').addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('.sheet-cell')){e.preventDefault();e.target.blur();const cells=[...$('#sheetBody').querySelectorAll('.sheet-cell')];cells[cells.indexOf(e.target)+SHEET_COLUMNS.length]?.focus();}});$('#sheetExport').onclick=exportSheetXlsx;$('#sheetCsv').onclick=exportSheetCsv;$('#settingsExcel').onclick=exportSheetXlsx;$('#settingsTableCsv').onclick=exportSheetCsv;$('#backupCsv').onclick=exportCsv;$('#sheetAddDate').onclick=()=>{notify(lang==='ro'?'Datele sunt generate automat: 01.11, 15.11, 01.12.2026, apoi numai pe 15 ale lunii.':'Dates are generated automatically: 1 Nov, 15 Nov, 1 Dec 2026, then the 15th of each month.');};$('#dateForm').onsubmit=e=>{e.preventDefault();if(addSheetDate($('#newDate').value))$('#dateDialog').close();};$('#year').onchange=e=>{year=Number(e.target.value);render()};$('#month').onchange=e=>{month=Number(e.target.value);render()};$('#addMonth').onclick=()=>openEditor();$('#entryForm').onsubmit=saveEntry;$('#delete').onclick=()=>{const k=$('#entryForm').dataset.month,r=get(k);if(r&&confirm(t('deleteConfirm'))){modify({...r,deleted:true,updated_at:new Date().toISOString()});$('#editor').close();notify(t('deleted'));}};$('#sync').onclick=()=>sync();$('#retry').onclick=()=>sync();$('#export').onclick=exportSheetXlsx;$('#import').onclick=()=>$('#importFile').click();$('#importFile').onchange=e=>{if(e.target.files[0])importCsv(e.target.files[0]);e.target.value=''};$('#lang').onclick=()=>{lang=lang==='ro'?'en':'ro';translate()};$('#theme').onclick=()=>{theme=theme==='light'?'dark':'light';translate()};$('#langSelect').onchange=e=>{lang=e.target.value;translate()};$('#themeSelect').onchange=e=>{theme=e.target.value;translate()};window.addEventListener('online',()=>sync(true));document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync(true)});}

// The two starter entries come directly from the supplied spreadsheet screenshot.
// Seed only a fresh local installation. Never replace existing local or remote data.
function seedScreenshotRows(){
 if(localStorage.getItem(KEY)!==null||records.length)return;
 const rows={
  '2026-11-01':{water_large:'102',water_small:'162',gas:'4033',electricity:'18746',digi:'x',gas_bill:'x',electric_bill:'x',maintenance:'323'},
  '2026-11-15':{water_large:'x',water_small:'x',gas:'4069',electricity:'x',digi:'x',gas_bill:'x',electric_bill:'x'}
 };
 const base={record_type:'month',month:'2026-11',notes:SHEET_PREFIX+JSON.stringify({rows,extraDates:[],memo:''}),updated_at:'2026-11-15T12:00:00.000Z',deleted:false};
 for(const f of FIELDS)base[f]=null;
 base.water_large=102;base.water_small=162;base.gas=4069;base.electricity=18746;base.maintenance=323;
 records=[base];pending=true;persist();
}
loadCache();seedScreenshotRows();wire();window.addEventListener('resize',positionPeriod);translate();status(pending?t('savedLocal'):t('offline'),pending?'bad':'');sync(true);

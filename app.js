'use strict';
const $=s=>document.querySelector(s);
const BASE_COLORS=['#ff7f7f','#ffbf7f','#ffdf7f','#ffff7f','#bfff7f','#7fff7f','#7fffff'];
const V411_BASE_COLORS=['#F2A3AD','#F3BA9D','#F4D98E','#EAC4D7','#D5C3ED','#BFCBF1','#B1DDEE'];
const PALETTES={pastel:['#D3D8E5','#F2D3AC','#E8B9BE','#F5E4A8','#C7DEB6','#CAAFA0','#D6C2E8','#E6DDF1','#C5E0E0','#F1D1C4','#CFE1F1','#DCE8BD'],bright:['#F9AA92','#F6D96D','#93D6A0','#90C9ED','#CAA6EC'],mono:['#F3E8D7']};
const V411_PALETTES={pastel:['#D9D8F0','#F4D1B9','#EEC0CF','#F5DEA3','#D7C3EA','#D9C6BE','#BFC9EF','#E9DDF5','#C3DFF3','#F4D4D2','#D5DFF3','#E7CFE5'],bright:['#F29B9A','#F6D36C','#BF9BE8','#8DBBEF','#F1ADD7'],mono:['#EAE4F3']};
const FLAVOR={'芝麻':'#D3D8E5','花生':'#F2D3AC','紅豆':'#E8B9BE','奶黃':'#F5E4A8','抹茶':'#C7DEB6','巧克力':'#CAAFA0','紫薯':'#D6C2E8','芋頭':'#E6DDF1','流心奶黃':'#F8D98E','黑糖':'#DDB99D','豆沙':'#DBB2C0','原味小湯圓':'#E4E7D5','鹹湯圓':'#B9D8CF','起司':'#F4D994','草莓':'#F1B8C8','開心果':'#BBD8A8','榴槤':'#E7D69F','椰子':'#D1E6E9','阿華田':'#CDAA8D','杜拜巧克力':'#C5A07D'};
const V411_FLAVOR={'芝麻':'#D3D8E5','花生':'#F2D3AC','紅豆':'#E8B9BE','奶黃':'#F5E4A8','抹茶':'#D7C3EA','巧克力':'#CAAFA0','紫薯':'#D6C2E8','芋頭':'#E6DDF1','流心奶黃':'#F8D98E','黑糖':'#DDB99D','豆沙':'#DBB2C0','原味小湯圓':'#F1ECF3','鹹湯圓':'#BED5ED','起司':'#F4D994','草莓':'#F1B8C8','開心果':'#D6C5E9','榴槤':'#E7D69F','椰子':'#D7E3F4','阿華田':'#CDAA8D'};
const CANTONESE={'起司':'芝士','草莓':'士多啤梨','巧克力':'朱古力','杜拜巧克力':'杜拜朱古力','蛋撻':'蛋撻','春捲':'春卷','玉米':'粟米','大白菜':'大白菜','午餐肉':'午餐肉','魚丸':'魚蛋','蝦':'蝦','油豆腐':'豆卜','火鍋配料':'打邊爐配料','茶樓點心':'飲茶點心','貓的品種':'貓品種','狗的品種':'狗品種','大白菜':'大白菜','春捲':'春卷','原味小湯圓':'齋湯圓','鹹湯圓':'鹹湯圓','英國短毛貓':'英短','美國短毛貓':'美短','貴賓犬':'貴婦狗','博美犬':'松鼠狗','黃金獵犬':'金毛尋回犬','拉布拉多':'拉布拉多','蘇格蘭摺耳貓':'摺耳貓','柯基犬':'哥基','吉娃娃':'芝娃娃','邊境牧羊犬':'邊牧','法國鬥牛犬':'法鬥','臘腸犬':'臘腸狗'};
const UI_YUE={'探索':'探索','建立':'整新表','我的':'我的','‹ 返回':'‹ 返回','分享':'分享','級別管理':'級別管理','點擊方塊可改名':'撳方塊可以改名','↻ 重置':'↻ 重設','設定':'設定','音量':'音量','語言':'語言','建立自己的排行榜':'整自己嘅排行榜','逐張揭曉方塊，與朋友分享你的 Tier List。':'逐塊揭曉，整好之後同朋友分享。','＋ 建立排行榜':'＋ 整新表','搜尋排行榜':'搵排行榜','探索排行榜':'探索排行榜','每次遊玩皆從空白排行榜開始。':'每次玩都由空白表開始。','沒有符合的排行榜':'搵唔到符合嘅排行榜','新增自訂方塊':'新增自訂方塊','自訂方塊':'自訂方塊','最多6字':'最多6個字','取消':'取消','新增':'新增','儲存':'儲存','開始':'開始','已排名':'已排好','個項目':'個項目','尚未建立排行榜。':'仲未整排行榜。','請輸入名稱及至少一個項目':'請輸入名稱同至少一個項目','確定重置排名？所有方塊會回到待排名區。':'確定重設排名？全部方塊會返去待排名區。','編輯項目':'修改項目','刪除項目':'刪除項目','方塊顏色':'方塊顏色','輸入項目名稱':'輸入項目名','圖片來源':'相片來源','編輯排行榜':'修改排行榜','我的排行榜':'我嘅排行榜','建立排行榜':'整排行榜','分享我的排名':'分享我嘅排名','保留全部排名位置，朋友可查看結果或另存空白模板。':'保留所有排名，朋友可以睇結果或者另存空白模板。','匯出完整圖片':'下載完整圖片','下載包含所有已排名方塊的 PNG。':'下載所有已排好方塊嘅 PNG。','分享網址':'分享網址','匯出圖片':'匯出圖片','複製網址或傳給朋友。':'複製網址或者傳畀朋友。','下載目前排版的 PNG。':'下載目前排版嘅 PNG。','分享空白模板':'分享空白模板','保留項目及級別，朋友從空白排名開始。':'保留項目同級別，朋友由空白表開始。','返回':'返回','複製連結':'複製連結','儲存空白模板':'儲存空白模板','拖曳或使用上下按鈕調整順序；刪除級別後其項目回到待排名區。':'拖曳或者用上下掣調次序；刪除級別之後，方塊會返去待排名區。'};
function ui(v){if(data.language!=='yue'||typeof v!=='string')return v;return UI_YUE[v]||v.replace(/ 已排名$/,' 已排好')}
function alias(v){return data.language==='yue'?(CANTONESE[v]||v):v}
function itemLabel(i){return i.presetName===i.name?alias(i.name):i.name}
function boxLabel(b){return PRESETS.some(t=>t.id===b.templateId&&t.title===b.title)?alias(b.title):b.title}
function photoFor(i){return i.photoId&&Object.hasOwn(PHOTO_ASSETS,i.photoId)?PHOTO_ASSETS[i.photoId]:null}
const KEY='tier-box-v4',LIMIT=200,MAX_SHARE=7500;
const uid=()=>globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2);
const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const validColor=(c,f='#D3D8E5')=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c)?c:f;
const clone=o=>JSON.parse(JSON.stringify(o));
const HANG_NAMES=['夯','頂級','人上人','NPC','拉完了'];
const HANG_COLORS=['#ef5a50','#f4c359','#ffe76b','#faf0d8','#fffefd'];
function rankingMode(b){return b?.mode==='hang'?'hang':'tier'}
function baseLevels(mode='tier'){
  const names=mode==='hang'?HANG_NAMES:['S','A','B','C','D','E','F'],colors=mode==='hang'?HANG_COLORS:BASE_COLORS;
  return colors.map((color,i)=>({id:'l'+i,name:names[i],color}));
}
function defaultLevels(b){
  const defaults=baseLevels(rankingMode(b));
  return b.levels.length===defaults.length&&b.levels.every((l,n)=>l.name===defaults[n].name&&l.color.toLowerCase()===defaults[n].color.toLowerCase());
}
function convertRankingMode(b,next){
  if(rankingMode(b)===next)return;
  const oldMode=rankingMode(b),old=b.levels,fresh=baseLevels(next);
  const defaultMap=oldMode==='tier'?[0,1,2,2,3,3,4]:[0,1,3,5,6];
  const useDefaultMap=defaultLevels(b);
  for(const item of b.items){
    const index=old.findIndex(l=>l.id===item.zone);
    if(index<0){item.zone='pool';continue}
    const mapped=useDefaultMap?defaultMap[index]:old.length===1?0:Math.round(index*(fresh.length-1)/(old.length-1));
    item.zone=fresh[Math.max(0,Math.min(fresh.length-1,mapped))].id;
  }
  b.levels=fresh;b.mode=next;
}
function boardClass(b){return 'board'+(rankingMode(b)==='hang'?' hang-board':'')}
function rankingModeControl(mode,onChange){
  return h('div',{class:'mode-switch',role:'group','aria-label':'排行榜模式'},
    ...[['tier','Tier List'],['hang','從夯到拉']].map(([id,label])=>btn(label,()=>onChange(id),'mode-choice'+(id===mode?' active':''),{'aria-pressed':id===mode?'true':'false'})));
}
function switchRankingMode(next){
  if(!box||rankingMode(box)===next)return;
  const message=(rankedCount(box)?'已排名方塊將按級別高低轉換；合併後的細分排名可能無法還原。':'')+(!defaultLevels(box)?'自訂級別將被新模式的預設級別取代。':'')+'確定切換？';
  if((rankedCount(box)||!defaultLevels(box))&&!confirm(message))return;
  snapshot();convertRankingMode(box,next);selected=null;lastTap=null;touchBox();render();
}

function itemColor(name,index,palette='pastel',flavor=false){return (flavor&&FLAVOR[name])||PALETTES[palette]?.[index%PALETTES[palette].length]||PALETTES.pastel[index%PALETTES.pastel.length]}
function makeBox(title,names,options={}){let now=Date.now();return{id:uid(),templateId:options.templateId||null,title,description:options.description||'',category:options.category||'',created:now,modified:now,palette:options.palette||'pastel',mode:rankingMode(options),levels:clone(options.levels||baseLevels(rankingMode(options))),items:names.map((name,i)=>({id:uid(),name,color:itemColor(name,i,options.palette,options.templateId==='tangyuan'),zone:'pool',...(options.templateId?{presetName:name,photoId:PRESETS.find(t=>t.id===options.templateId)?.photos?.[name]}:{})}))}}
// Upgrade the complete previous tangyuan preset without changing custom lists.
function upgradeTangyuanPreset(b){
  if(b.templateId!=='tangyuan'||!Array.isArray(b.items))return b;
  const current=PRESETS.find(t=>t.id==='tangyuan').items;
  const previous=current.filter(name=>name!=='杜拜巧克力').concat(['流心奶黃','豆沙']);
  const normalize=n=>({'芝士':'起司','士多啤梨':'草莓','朱古力':'巧克力'})[n]||n;
  const names=b.items.map(item=>normalize(item.name));
  if(names.length!==previous.length||new Set(names).size!==previous.length||!previous.every(name=>names.includes(name))||b.items.some(item=>item.custom))return b;
  // The two retained flavours use their original item/palette; prefer a ranked alias if the retained item is unranked.
  for(const [keep,drop] of [['奶黃','流心奶黃'],['紅豆','豆沙']]){
    const kept=b.items.find(item=>normalize(item.name)===keep),removed=b.items.find(item=>normalize(item.name)===drop);
    if(kept.zone==='pool'&&removed.zone!=='pool')kept.zone=removed.zone;
    if(b.drawId===removed.id)b.drawId=null;
    b.items=b.items.filter(item=>item.id!==removed.id);
  }
  b.items.push({id:uid(),name:'杜拜巧克力',presetName:'杜拜巧克力',color:FLAVOR['杜拜巧克力'],zone:'pool'});
  return b;
}
let data={boxes:[],sound:true,volume:70};
function migrate(){try{let current=JSON.parse(localStorage.getItem(KEY));if(current?.boxes&&Array.isArray(current.boxes)){data=current;return}let old=JSON.parse(localStorage.getItem('tier-list-v2'));if(!old?.topics){let first=JSON.parse(localStorage.getItem('tangyuan-v1'));if(first?.items)old={topics:[{id:'tangyuan',title:'湯圓',items:first.items,labels:first.labels||{}}],sound:true}}
if(!old?.topics)return;data.sound=old.sound!==false;data.volume=Number.isFinite(old.volume)?old.volume:70;
for(let t of old.topics){let b=makeBox(t.id==='tangyuan'?'湯圓':(t.title||'我的排行榜'),[],{templateId:t.id==='tangyuan'?'tangyuan':null,category:t.id==='tangyuan'?'飲食':''});b.levels=baseLevels().map((l,i)=>({...l,name:clean(t.labels?.[['S','A','B','C','D','E','F'][i]],16)||l.name}));b.items=(t.items||[]).map((x,i)=>{let name=t.id==='tangyuan'&&x.name==='朱古力'?'巧克力':x.name;return{id:uid(),name,color:validColor(x.color,itemColor(name,i,'pastel',t.id==='tangyuan')),zone:x.zone==='pool'?'pool':(b.levels[['S','A','B','C','D','E','F'].indexOf(x.zone)]?.id||'pool')}});data.boxes.push(b)}
}catch{}}
migrate();
// Reverse the short-lived V4.11 default rainbow change without touching manually edited tiers.
for(const b of data.boxes){
  const labels=['S','A','B','C','D','E','F'];
  if(b.levels?.length===7&&new Set(b.levels.map(l=>l.name)).size===7&&b.levels.every(l=>{let n=labels.indexOf(l.name);return n>=0&&l.color?.toLowerCase()===V411_BASE_COLORS[n].toLowerCase()})){
    for(const l of b.levels)l.color=BASE_COLORS[labels.indexOf(l.name)];
  }
  // Only migrate a recognizable set of V4.11 default item colors, not individual custom edits.
  const palette=b.palette||'pastel',before=V411_PALETTES[palette],after=PALETTES[palette];
  if(b.templateId==='tangyuan'){
    for(const item of b.items||[]){if(!item.custom&&V411_FLAVOR[item.name]&&item.color?.toLowerCase()===V411_FLAVOR[item.name].toLowerCase())item.color=FLAVOR[item.name]}
  }else if(before&&after&&b.items?.length&&b.items.every(item=>!item.custom&&before.some(c=>c.toLowerCase()===item.color?.toLowerCase()))){
    for(const item of b.items)item.color=after[before.findIndex(c=>c.toLowerCase()===item.color.toLowerCase())];
  }
}
data.language=data.language==='yue'?'yue':'zh-Hant';for(let b of data.boxes){if(b.templateId==='cats'&&b.title==='貓的品種')b.title='貓';if(b.templateId==='dogs'&&b.title==='狗的品種')b.title='狗';if(b.templateId==='tangyuan'){for(let i of b.items){i.name=({'芝士':'起司','士多啤梨':'草莓','朱古力':'巧克力'})[i.name]||i.name;if(PRESETS[0].items.includes(i.name))i.presetName=i.name}upgradeTangyuanPreset(b)}}data.volume=Math.max(0,Math.min(100,data.volume==null||!Number.isFinite(Number(data.volume))?70:Number(data.volume)));if(data.sound===false)data.volume=0;data.sound=true;data.soundStyle='wood';
let page='explore',box=null,selected=null,undo=[],toastTimer=null,createDraft=null,search='',drag=null,touch=null,frame=0,lastTap=null,ac=null,master=null;const expandedGroups=new Set();let previousReveal=null;
function save(){try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch{toast('儲存空間不足，請匯出或分享結果');return false}}
save();
function toast(msg){const t=$('#toast');t.textContent=msg;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.hidden=true,2400)}
function h(tag,attrs={},...children){let e=document.createElement(tag);for(let [k,v] of Object.entries(attrs)){if(v==null)continue;if(k==='class')e.className=v;else if(k==='text')e.textContent=v;else if(k==='style')Object.assign(e.style,v);else if(k==='dataset')Object.assign(e.dataset,v);else if(k.startsWith('on')&&typeof v==='function')e.addEventListener(k.slice(2),v);else if(k==='checked'||k==='disabled'||k==='hidden')e[k]=!!v;else if(k==='value')e.value=v;else e.setAttribute(k,['aria-label','title','placeholder'].includes(k)?ui(String(v)):String(v))}for(let c of children.flat()){if(c==null)continue;e.append(c instanceof Node?c:document.createTextNode(ui(String(c))))}return e}
const btn=(text,fn,cls='btn',attrs={})=>h('button',{type:'button',class:cls,onclick:fn,...attrs},text);
const caption=text=>h('p',{class:'muted'},text);
const brand=()=>h('div',{class:'brand'},h('div',{class:'logo','aria-hidden':'true'},...[1,2,3,4].map(()=>h('span'))),h('h1',{},'Tier Box'));
function touchBox(){if(box)box.modified=Date.now()}
function blankBox(b){let c=clone(b);c.items.forEach(i=>i.zone='pool');c.drawId=null;return c}
function storeTemplate(b){let copy=blankBox(b),previous=data.boxes.slice();copy.modified=Date.now();let i=data.boxes.findIndex(x=>x.id===copy.id);if(i>=0)data.boxes[i]=copy;else data.boxes.push(copy);if(!save()){data.boxes=previous;return false}return true}

function snapshot(){if(box){undo.push(clone(box));if(undo.length>40)undo.shift()}}
function nav(where){if(/^#(?:play|game|tier)=/.test(location.hash))history.replaceState(null,'',location.pathname+location.search);if(where==='create')createDraft={title:'',description:'',category:'',items:'',palette:'pastel',mode:'tier',levels:baseLevels(),random:false,editing:null};page=where;selected=null;lastTap=null;render();window.scrollTo(0,0)}
function openBox(b){box=blankBox(b);page='rank';selected=null;undo=[];lastTap=null;previousReveal=null;render();window.scrollTo(0,0)}
function navButtons(bottom=false){let entries=[['explore','探索','⌂'],['create','建立','＋'],['mine','我的','▣']];return entries.map(([id,name,icon])=>btn(bottom?h('span',{class:'nav-content'},h('span',{class:'nav-symbol','aria-hidden':'true'},icon),h('span',{class:'nav-label'},name)):name,()=>nav(id),page===id?'active':'',{'aria-current':page===id?'page':null}))}
function icon(kind){let paths=kind==='lang'?'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18"/>':'<path d="M4 9v6h4l5 4V5L8 9H4Z"/>'+(kind==='muted'?'<path d="m16 9 5 6m0-6-5 6"/>':'<path d="M16 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12"/>');let e=h('span',{class:'ui-icon','aria-hidden':'true'});e.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+paths+'</svg>';return e}
function languageDialog(){modal('語言',h('div',{class:'language-options'},...([['zh-Hant','繁體中文'],['yue','廣東話']].map(([id,label])=>btn(label+(data.language===id?' ✓':''),()=>{data.language=id;document.documentElement.lang=id==='yue'?'yue-Hant':'zh-Hant';save();closeModal();render()},'btn'+(data.language===id?' primary':''))))))}
function currentLanguageLabel(){return data.language==='yue'?'廣東話':'繁體中文'}
function soundControlLabel(){return data.volume===0?'音量（已靜音）':'音量 '+data.volume+'%'}
function syncSoundButton(){const node=$('#soundControl');if(!node)return;node.replaceChildren(icon(data.volume===0?'muted':'sound'));node.setAttribute('aria-label',soundControlLabel());node.title=soundControlLabel();node.classList.toggle('is-muted',data.volume===0)}
function iconActions(){return [
  btn(h('span',{class:'language-button-content'},icon('lang'),h('span',{},currentLanguageLabel()),h('span',{class:'language-chevron','aria-hidden':'true'},'⌄')),languageDialog,'btn language-btn',{'aria-label':'切換語言，目前：'+currentLanguageLabel(),title:'切換語言'}),
  btn(icon(data.volume===0?'muted':'sound'),soundDialog,'btn gear-btn sound-btn'+(data.volume===0?' is-muted':''),{id:'soundControl','aria-label':soundControlLabel(),title:soundControlLabel()})
]}
function header(){const head=$('#header');head.replaceChildren();head.className=page==='rank'?'header rank-header':'header';if(page==='rank'){head.append(h('div',{class:'brand'},btn('‹ 返回',()=>nav(data.boxes.some(b=>b.id===box.id)?'mine':'explore'),'btn'),h('h1',{},'Tier Box')),h('div',{class:'actions'},...iconActions()))}else{head.append(brand(),h('nav',{class:'nav','aria-label':'主要導覽'},navButtons()),h('div',{class:'actions'},...iconActions()))}const bottom=$('#bottomNav');bottom.hidden=page==='rank';bottom.replaceChildren(...navButtons(true))}
function render(){header();let app=$('#app');let oldLeft=$('#trayList')?.scrollLeft||0;app.replaceChildren();app.className=page==='rank'?'rank-main':'main';$('#tray').hidden=page!=='rank';$('#quick').hidden=true;
if(page==='explore')renderExplore(app);else if(page==='mine')renderMine(app);else if(page==='create')renderCreate(app);else if(box)renderRank(app,oldLeft)}
function templateCover(t){return h('div',{class:'template-cover emoji-cover',dataset:{preset:t.id},'aria-hidden':'true'},h('span',{},t.emoji||'📦'))}

function rankedCount(b){return b.items.filter(i=>i.zone!=='pool').length}
function choosePrimary(list){return [...list].sort((a,b)=>Number(rankedCount(b)>0)-Number(rankedCount(a)>0)||b.modified-a.modified)[0]}
function presetPublished(id){return PUBLISHED_PRESETS.has(id)}
function presetBox(t,mode='tier'){return makeBox(t.title,t.items,{templateId:t.id,category:t.category||'飲食',mode})}
function openTemplate(t){if(!presetPublished(t.id)){toast('此主題暫未上架');return}openBox(presetBox(t))}

function renderExplore(app){
  const results=h('div',{class:'cards explore-grid'});
  const input=h('input',{class:'search',placeholder:'搜尋排行榜','aria-label':'搜尋排行榜',value:search,oninput:e=>{search=e.target.value;list()}});
  function list(){results.replaceChildren();let presets=PRESETS.filter(t=>presetPublished(t.id)&&(t.title+' '+alias(t.title)+' '+(t.category||'')).toLowerCase().includes(search.trim().toLowerCase()));
    for(let t of presets){let card=btn(h('div',{class:'template-content'},templateCover(t),h('div',{class:'card-title'},h('div',{},h('h3',{},alias(t.title)),caption((t.category||'飲食')+' · '+t.items.length+' 個項目')))),()=>openTemplate(t),'template-card');results.append(card)}
    if(!presets.length)results.append(h('div',{class:'empty'},'沒有符合的排行榜'));
  }
  app.append(h('div',{class:'explore-heading'},h('h2',{},'探索排行榜'),btn('＋ 建立排行榜',()=>nav('create'),'btn primary')),h('div',{class:'explore-search'},input),results);list()
}
function dateLabel(n){try{return new Date(n).toLocaleDateString('zh-Hant',{year:'numeric',month:'numeric',day:'numeric'})}catch{return ''}}
function copyBox(b){let c=clone(b);c.id=uid();c.title=b.title+'（副本）';c.created=c.modified=Date.now();if(storeTemplate(c))openBox(c)}
function deleteBox(b){if(!confirm('確定刪除「'+b.title+'」？此動作無法復原。'))return;data.boxes=data.boxes.filter(x=>x.id!==b.id);save();nav('mine')}
function presetGroupId(b){if(b.templateId)return b.templateId;let names=JSON.stringify(b.items.map(i=>i.name).sort());return PRESETS.find(t=>t.title===b.title.trim().replace(/（副本）$/,'')&&JSON.stringify([...t.items].sort())===names)?.id||null}
function groupKey(b){let p=presetGroupId(b);return p?'template:'+p:'custom:'+JSON.stringify([b.title.trim().replace(/（副本）$/,''),b.items.map(i=>i.name).sort()])}
function signature(b){return JSON.stringify([b.title,b.category||'',b.description||'',b.palette||'pastel',rankingMode(b),b.levels.map(l=>[l.name,l.color]),b.items.map(i=>[i.name,i.color,b.levels.findIndex(l=>l.id===i.zone)])])}
function emptySignature(b){return JSON.stringify([b.title,b.category||'',b.description||'',b.palette||'pastel',rankingMode(b),b.levels.map(l=>[l.name,l.color]),b.items.map(i=>[i.name,i.color,i.photoId||null]).sort((a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b)))])}
function blankDuplicates(list){let seen=new Set(),ids=[];for(let b of [...list].sort((a,b)=>b.modified-a.modified)){if(rankedCount(b))continue;let sig=emptySignature(b);if(seen.has(sig))ids.push(b.id);else seen.add(sig)}return ids}
function resetPersonal(b){if(confirm('將「'+b.title+'」的所有項目移回待排名區？')){b.items.forEach(i=>i.zone='pool');b.drawId=null;b.modified=Date.now();save();render()}}
function boxActions(b){return h('div',{class:'box-actions'},btn('編輯',()=>editBox(b),'btn small'),btn('複製',()=>copyBox(b),'btn small'),btn('分享',()=>{box=b;shareDialog()},'btn small'),btn('刪除',()=>deleteBox(b),'btn small danger'))}
function renderMine(app){const visibleBoxes=data.boxes.filter(b=>!b.templateId||presetPublished(b.templateId));app.append(h('div',{class:'section-head'},h('h2',{},'我的排行榜'),btn('＋ 建立',()=>nav('create'),'btn primary')));let cards=h('div',{class:'cards'});if(!visibleBoxes.length){cards.append(h('div',{class:'empty'},'尚未建立排行榜。',h('div',{style:{marginTop:'12px'}},btn('探索模板',()=>nav('explore')))))}else{let groups=new Map();for(let b of visibleBoxes){let k=groupKey(b);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(b)}
for(let [key,list] of [...groups.entries()].sort((a,b)=>Math.max(...b[1].map(x=>x.modified))-Math.max(...a[1].map(x=>x.modified)))){let b=choosePrimary(list),done=rankedCount(b);let article=h('article',{class:'box-card'},h('div',{class:'card-title'},h('div',{},h('h3',{},boxLabel(b)),caption((b.category?b.category+' · ':'')+b.items.length+' 個項目'+(list.length>1?' · '+list.length+' 個版本':''))),btn('開始',()=>openBox(b),'btn primary small')),boxActions(b));
if(list.length>1){let expanded=expandedGroups.has(key);article.append(btn(expanded?'收起其他版本':'查看其他 '+(list.length-1)+' 個版本',()=>{if(expanded)expandedGroups.delete(key);else expandedGroups.add(key);render()},'btn versions-toggle'));if(expanded){let other=h('div',{class:'versions'});for(let alt of list.filter(x=>x.id!==b.id).sort((a,b)=>b.modified-a.modified)){other.append(h('div',{class:'version-row'},h('strong',{},boxLabel(alt)),caption(alt.items.length+' 個項目'),h('div',{class:'box-actions'},btn('開始',()=>openBox(alt),'btn primary small'),btn('編輯',()=>editBox(alt),'btn small'),btn('刪除',()=>deleteBox(alt),'btn small danger'))))}let dup=blankDuplicates(list);if(dup.length)other.append(btn('清理 '+dup.length+' 個相同的空白副本',()=>{if(confirm('只刪除 '+dup.length+' 個完全相同且從未排名的空白副本，保留其他所有版本？')){data.boxes=data.boxes.filter(x=>!dup.includes(x.id));save();render()}},'btn small danger'));article.append(other)}}cards.append(article)}}
app.append(cards)}
function field(label,control){let id=control.id||'f-'+uid();control.id=id;return h('div',{class:'field'},h('label',{for:id},label),control)}
function levelEditor(levels,changed){const root=h('div');let dragged=null;function draw(){root.replaceChildren();levels.forEach((l,i)=>{let row=h('div',{class:'level-row',draggable:'true',dataset:{level:l.id},ondragstart:e=>{if(e.target.matches('input')){e.preventDefault();return}dragged=i;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',l.id)},ondragover:e=>e.preventDefault(),ondrop:e=>{e.preventDefault();if(dragged==null||dragged===i)return;let [x]=levels.splice(dragged,1);levels.splice(i,0,x);dragged=null;changed?.();draw()}},
h('div',{class:'reorder'},btn('⌃',()=>{if(i>0){[levels[i-1],levels[i]]=[levels[i],levels[i-1]];changed?.();draw()}},'',{disabled:i===0,'aria-label':'向上移動 '+l.name}),btn('⌄',()=>{if(i<levels.length-1){[levels[i+1],levels[i]]=[levels[i],levels[i+1]];changed?.();draw()}},'',{disabled:i===levels.length-1,'aria-label':'向下移動 '+l.name})),
h('input',{type:'color',value:l.color,'aria-label':'級別顏色 '+l.name,oninput:e=>{l.color=e.target.value;changed?.()}}),
h('input',{type:'text',maxlength:16,value:l.name,'aria-label':'級別名稱',oninput:e=>{l.name=e.target.value;changed?.()}}),
btn('×',()=>{if(levels.length>1){levels.splice(i,1);changed?.();draw()}},'icon-btn',{disabled:levels.length===1,'aria-label':'刪除級別 '+l.name}));
root.append(row)});root.append(btn('＋ 新增級別',()=>{levels.push({id:uid(),name:'新級別',color:PALETTES.pastel[levels.length%PALETTES.pastel.length]});changed?.();draw()},'btn',{disabled:levels.length>=12}))}draw();return root}
function editBox(b){createDraft={title:b.title,description:b.description||'',category:b.category||'',items:b.items.map(i=>i.name).join('\n'),palette:b.palette||'pastel',mode:rankingMode(b),levels:clone(b.levels),random:false,editing:b.id,source:clone(b),fromRank:page==='rank'};page='create';selected=null;render();window.scrollTo(0,0)}
function renderCreate(app){let d=createDraft;if(!d){nav('create');return}const name=h('input',{type:'text',required:true,maxlength:40,placeholder:'例如：茶餐廳飲品',value:d.title,oninput:e=>d.title=e.target.value});const itemInput=h('textarea',{required:true,placeholder:'每行輸入一個項目\n凍奶茶\n檸檬茶\n鴛鴦',value:d.items,oninput:e=>{d.items=e.target.value;count.textContent=parseItems(d.items).length+' 個項目（最多 '+LIMIT+'）'}});const count=caption(parseItems(d.items).length+' 個項目（最多 '+LIMIT+'）');
const paletteSelect=h('select',{onchange:e=>d.palette=e.target.value},Object.entries({pastel:'柔和多色',bright:'明亮多色',mono:'奶油單色'}).map(([v,n])=>h('option',{value:v},n)));paletteSelect.value=d.palette;
const advanced=h('details',{},h('summary',{},'進階設定'),h('div',{},h('div',{class:'form-grid'},field('分類',h('input',{type:'text',maxlength:24,value:d.category,placeholder:'例如：飲食',oninput:e=>d.category=e.target.value})),field('方塊配色',paletteSelect)),field('描述（選填）',h('input',{type:'text',maxlength:120,value:d.description,oninput:e=>d.description=e.target.value})),h('div',{class:'level-editor-section'},h('h3',{},'級別管理'),caption('拖曳或使用上下按鈕調整順序；刪除級別後其項目回到待排名區。'),levelEditor(d.levels)),h('label',{class:'check'},h('input',{type:'checkbox',checked:d.random,onchange:e=>d.random=e.target.checked}),'隨機排列待排名項目')));
const form=h('form',{class:'form-panel',onsubmit:e=>{e.preventDefault();submitCreate(d)}},field('排行榜名稱',name),h('div',{class:'field'},h('label',{},'排行榜模式'),rankingModeControl(rankingMode(d),next=>{if(next===rankingMode(d))return;if(!defaultLevels(d)&&!confirm('切換模式會以預設級別取代目前的自訂級別，確定切換？'))return;d.mode=next;d.levels=baseLevels(next);render()})),field('排名項目（每行一項）',itemInput),count,advanced,h('div',{class:'actions'},btn('取消',()=>{if(d.fromRank){page='rank';render()}else nav('mine')}),h('button',{type:'submit',class:'btn primary'},d.editing?'儲存模板並開始':'建立並開始排名')));
app.append(h('div',{class:'form-page'},h('div',{class:'section-head'},h('h2',{},d.editing?'編輯排行榜':'建立排行榜')),form))}
function parseItems(text){return text.split(/\r?\n/).map(s=>clean(s,60)).filter(Boolean)}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}}
function submitCreate(d){let title=clean(d.title,40),names=parseItems(d.items);if(!title||!names.length){toast('請輸入名稱及至少一個項目');return}if(names.length>LIMIT){toast('每份排行榜最多 '+LIMIT+' 個項目');return}let levels=d.levels.map(l=>({...l,name:clean(l.name,16)||'級別'}));let b=d.editing?clone(d.source):null;
if(b){let old=[...b.items],used=new Set();let list=names.map((name,i)=>{let found=old.find(x=>x.name===name&&!used.has(x.id));if(found){used.add(found.id);return {...found,color:b.palette===d.palette?found.color:itemColor(name,i,d.palette),zone:levels.some(l=>l.id===found.zone)?found.zone:'pool'}}return {id:uid(),name,color:itemColor(name,i,d.palette),zone:'pool'}});b.title=title;b.category=clean(d.category,24);b.description=clean(d.description,120);b.palette=d.palette;b.mode=rankingMode(d);b.levels=levels;b.items=list;b.modified=Date.now()}else{b=makeBox(title,names,{category:clean(d.category,24),description:clean(d.description,120),palette:d.palette,mode:rankingMode(d),levels})}
if(d.random){let p=b.items.filter(x=>x.zone==='pool');shuffle(p);b.items=b.items.filter(x=>x.zone!=='pool').concat(p)}if(storeTemplate(b))openBox(b)}
// Ranking
function units(name){let n=0;for(let ch of Array.from(name))n+=/[\u0000-\u007f]/.test(ch)?.55:1;return n}
function tileWidth(name){let n=units(name);return n>12?3:n>6?2:1}
function balancedTileLines(name){let chars=textUnits(name);if(chars.length<4||chars.length>6||!chars.every(ch=>/^\p{Script=Han}$/u.test(ch)))return null;let first=Math.ceil(chars.length/2);return [chars.slice(0,first).join(''),chars.slice(first).join('')]}
function tileText(name){let lines=balancedTileLines(name),short=!lines&&textUnits(name).length<=3;return h('span',{class:'tile-text'+(lines?' balanced':short?' short':''),text:lines?lines.join('\n'):name})}
function tileVisual(item,interactive=false){let photo=photoFor(item),name=itemLabel(item),span=photo?1:tileWidth(name);let node=h(interactive?'button':'span',{type:interactive?'button':null,class:'tile'+(photo?' photo-tile':span===2?' wide':span===3?' extra':'')+(interactive&&selected===item.id?' selected':''),dataset:interactive?{item:item.id}:null,title:photo?null:name,'aria-label':name+(interactive?'，點擊編輯或拖曳排名':'')});node.style.setProperty('--tile-color',item.color);if(photo){let img=h('img',{crossorigin:'anonymous',src:photo.src,alt:name,draggable:'false',onerror:e=>{e.target.remove();node.classList.remove('photo-tile');node.querySelector('.photo-caption')?.remove();node.append(tileText(name))}});node.append(img,h('span',{class:'photo-caption'},name))}else node.append(tileText(name));return node}
function tileNode(item){let node=tileVisual(item,true);
node.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'||e.button!==0)return;e.preventDefault();if(drag)return;unlockAudio();drag={id:item.id,el:node,x:e.clientX,y:e.clientY,originX:e.clientX,originY:e.clientY,active:false,lastZone:item.zone,pointer:e.pointerId};node.setPointerCapture(e.pointerId)});
node.addEventListener('touchstart',e=>{if(e.touches.length!==1||touch||drag)return;let t=e.changedTouches[0];unlockAudio();touch={id:item.id,el:node,x:t.clientX,y:t.clientY,identifier:t.identifier,held:false,lastZone:item.zone,timer:setTimeout(()=>startTouchDrag(),85)}},{passive:true});
node.addEventListener('click',e=>{if(e.detail===0)pick(item.id)});node.addEventListener('contextmenu',e=>e.preventDefault());return node}
function ensureDraw(exclude=null){let pending=box.items.filter(i=>i.zone==='pool');let existing=pending.find(i=>i.id===box.drawId);if(existing&&existing.id!==exclude)return existing;let candidates=pending.filter(i=>i.id!==exclude);let next=candidates.length?candidates[Math.floor(Math.random()*candidates.length)]:(pending[0]||null);if(box.drawId!==(next?.id||null)){box.drawId=next?.id||null}return next}
function revealNext(){let old=box.drawId;ensureDraw(old);selected=null;lastTap=null;sfx('pickup');render()}
function renderRank(app,trayLeft=0){const done=rankedCount(box);let panel=h('section',{class:'rank-panel'},h('div',{class:'summary rank-title-row'},h('h2',{},boxLabel(box)),h('div',{class:'rank-tools'},box.items.some(photoFor)?btn('ⓘ',()=>photoDialog(box),'btn small',{'aria-label':'圖片來源',title:'圖片來源'}):null,caption('點擊方塊可改名'))),h('div',{class:'summary rank-progress'},caption(done+' / '+box.items.length+' 已排名'),h('div',{class:'actions'},btn('↻ 重置',resetRanking,'btn small undo-btn',{disabled:!done,'aria-label':'重置'}),btn('級別管理',levelDialog,'btn small'))));
panel.append(h('div',{class:'rank-mode-row'},rankingModeControl(rankingMode(box),switchRankingMode),btn('分享',shareDialog,'btn primary rank-share',{'aria-label':'分享排行榜'})));let board=h('div',{class:boardClass(box),id:'board'});for(let l of box.levels){let row=h('div',{class:'tier'},btn(l.name,()=>renameLevel(l),'tier-label',{style:{background:l.color},title:'修改 '+l.name+' 級別'}),h('div',{class:'zone',dataset:{zone:l.id}},box.items.filter(i=>i.zone===l.id).map(tileNode)));board.append(row)}panel.append(board);app.append(panel);
let tray=$('#tray'),pending=box.items.filter(i=>i.zone==='pool'),current=ensureDraw(),newReveal=current&&current.id!==previousReveal;previousReveal=current?.id||null;
let draw=current?tileNode(current):btn('+',customTileDialog,'tile custom-add',{'aria-label':'新增自訂方塊',title:'新增自訂方塊',disabled:box.items.length>=LIMIT});if(newReveal)draw.classList.add('reveal');
let revealArea=h('div',{class:'draw-area'+(!current?' empty-draw':''),id:'trayList',dataset:{zone:'pool'},'aria-label':'待排名區'},draw);
tray.replaceChildren(h('div',{class:'draw-body'},revealArea));
renderQuick()}
function renderQuick(){let q=$('#quick');q.hidden=true;q.replaceChildren()}
function pick(id){let item=box.items.find(i=>i.id===id);if(item)itemDialog(item)}
function moveItem(id,zone,before=null,reorder=false){let item=box.items.find(i=>i.id===id);if(!item)return;let same=item.zone===zone;let oldIndex=box.items.indexOf(item);if(before===id)before=null;if(!same||before||reorder){snapshot();box.items=box.items.filter(i=>i.id!==id);item.zone=zone;let idx=before?box.items.findIndex(i=>i.id===before):-1;if(idx<0)idx=box.items.length;box.items.splice(idx,0,item);touchBox()}sfx('drop');selected=null;lastTap=null;render();if(!same&&zone!=='pool'&&box.items.length&&box.items.every(i=>i.zone!=='pool'))sfx('complete')}
function shufflePool(){snapshot();let p=box.items.filter(i=>i.zone==='pool');shuffle(p);box.items=box.items.filter(i=>i.zone!=='pool').concat(p);touchBox();sfx('drop');render()}
function resetRanking(){if(!rankedCount(box)||!confirm(ui('確定重置排名？所有方塊會回到待排名區。')))return;box=blankBox(box);undo=[];previousReveal=null;selected=null;lastTap=null;sfx('undo');render()}
function doUndo(){if(!undo.length)return;let old=undo.pop();Object.assign(box,old);selected=null;touchBox();sfx('undo');render()}
function startTouchDrag(x,y){if(!touch||touch.held)return;clearTimeout(touch.timer);touch.held=true;drag={id:touch.id,el:touch.el,x:x??touch.x,y:y??touch.y,originX:touch.x,originY:touch.y,lastZone:touch.lastZone,active:false};activateDrag()}
function activateDrag(){if(!drag||drag.active)return;drag.active=true;sfx('pickup');drag.ghost=drag.el.cloneNode(true);if(drag.el.classList.contains('photo-tile'))drag.ghost.style.setProperty('--photo-size',getComputedStyle(drag.el).width);drag.ghost.classList.remove('reveal');drag.ghost.classList.add('ghost');drag.el.classList.add('dragging');document.body.append(drag.ghost);lastTap=null;document.body.classList.add('no-scroll');dragTick();drag.ghost.style.left=drag.x+'px';drag.ghost.style.top=drag.y+'px'}
function targetAt(x,y){let e=document.elementFromPoint(x,y);return {zone:e?.closest('[data-zone]')||e?.closest('.tier')?.querySelector('.zone'),item:e?.closest('[data-item]')}}
function dragTick(){if(!drag?.active)return;let d=drag;d.ghost.style.left=d.x+'px';d.ghost.style.top=d.y+'px';let {zone}=targetAt(d.x,d.y);document.querySelectorAll('.over').forEach(x=>x.classList.remove('over'));if(zone)zone.classList.add('over');let z=zone?.dataset.zone||null;if(z!==d.lastZone){d.lastZone=z;if(z&&z!=='pool')sfx('hover')}const bottom=window.visualViewport?.height||innerHeight;if(d.y<65)window.scrollBy(0,-9);else if(d.y>bottom-65&&d.y<=bottom)window.scrollBy(0,9);if(zone?.id==='trayList'){let r=zone.getBoundingClientRect();if(d.x<r.left+35)zone.scrollLeft-=10;else if(d.x>r.right-35)zone.scrollLeft+=10}frame=requestAnimationFrame(dragTick)}
function finishDrag(x,y,cancel=false){if(!drag)return;let d=drag;drag=null;cancelAnimationFrame(frame);d.ghost?.remove();d.el.classList.remove('dragging');document.body.classList.remove('no-scroll');document.querySelectorAll('.over').forEach(x=>x.classList.remove('over'));if(d.active&&!cancel){let t=targetAt(x,y);if(Math.hypot(x-d.originX,y-d.originY)<5&&t.zone?.dataset.zone===d.lastZone)return;if(t.zone){let before=t.item?.dataset.item;if(before===d.id)before=null;moveItem(d.id,t.zone.dataset.zone,before,true)}else sfx('undo')}else if(!d.active&&!cancel)pick(d.id,false)}
document.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!drag||drag.pointer!==e.pointerId)return;drag.x=e.clientX;drag.y=e.clientY;if(!drag.active&&Math.hypot(e.clientX-drag.originX,e.clientY-drag.originY)>6)activateDrag()},{passive:true});
document.addEventListener('pointerup',e=>{if(drag?.pointer===e.pointerId&&e.pointerType!=='touch')finishDrag(e.clientX,e.clientY)});document.addEventListener('pointercancel',e=>{if(drag?.pointer===e.pointerId)finishDrag(0,0,true)});
document.addEventListener('touchmove',e=>{if(!touch)return;let t=Array.from(e.changedTouches).find(x=>x.identifier===touch.identifier);if(!t)return;if(!touch.held&&Math.hypot(t.clientX-touch.x,t.clientY-touch.y)>5)startTouchDrag(t.clientX,t.clientY);if(touch.held&&drag){e.preventDefault();drag.x=t.clientX;drag.y=t.clientY}},{passive:false});
document.addEventListener('touchend',e=>{if(!touch)return;let t=Array.from(e.changedTouches).find(x=>x.identifier===touch.identifier);if(!t)return;let x=touch;touch=null;clearTimeout(x.timer);unlockAudio();if(x.held&&drag){e.preventDefault();finishDrag(t.clientX,t.clientY)}else{e.preventDefault();pick(x.id)}},{passive:false});document.addEventListener('touchcancel',()=>{if(touch){clearTimeout(touch.timer);touch=null}if(drag&&!drag.pointer)finishDrag(0,0,true)});
// Dialogs and settings
function modal(title,content){let m=$('#modal');if(m.open)m.close();m.classList.remove('volume-dialog');m.replaceChildren(h('div',{class:'section-head'},h('h2',{},title),btn('×',()=>m.close(),'icon-btn',{'aria-label':'關閉'})),content);m.showModal();return m}
function closeModal(){$('#modal').close()}
function textUnits(s){return typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s)].map(x=>x.segment):Array.from(s)}
function customTileDialog(){let input=h('input',{type:'text',placeholder:'最多6字',required:true,autocomplete:'off'}),count=h('span',{class:'muted'},'0 / 6');function update(){let chars=textUnits(input.value);if(chars.length>6)input.value=chars.slice(0,6).join('');count.textContent=textUnits(input.value).length+' / 6'}input.addEventListener('input',e=>{if(!e.isComposing)update()});input.addEventListener('compositionend',update);let f=h('form',{class:'custom-form',onsubmit:e=>{e.preventDefault();let name=textUnits(input.value.trim()).slice(0,6).join('');if(!name||box.items.length>=LIMIT)return;snapshot();let i={id:uid(),name,color:itemColor(name,box.items.length,box.palette),zone:'pool',custom:true};box.items.push(i);box.drawId=i.id;touchBox();closeModal();render();sfx('pickup')}},field('文字',input),h('div',{class:'custom-counter'},count),h('div',{class:'actions'},btn('取消',closeModal),h('button',{type:'submit',class:'btn primary'},'新增')));modal('自訂方塊',f);input.focus()}
function itemDialog(item){let name=h('input',{type:'text',required:true,maxlength:60,value:item?itemLabel(item):'',placeholder:'輸入項目名稱'}),color=h('input',{type:'color',value:item?.color||itemColor('',box.items.length,box.palette)});let f=h('form',{onsubmit:e=>{e.preventDefault();let n=item?.custom?textUnits(name.value.trim()).slice(0,6).join(''):clean(name.value,60);if(!n)return;if(!item&&box.items.length>=LIMIT){toast('已達項目上限');return}snapshot();if(item){item.name=n===itemLabel(item)?item.name:n;item.color=validColor(color.value,item.color)}else box.items.push({id:uid(),name:n,color:validColor(color.value),zone:'pool'});selected=null;touchBox();sfx('drop');closeModal();render()}},field('名稱',name),field('方塊顏色',color),h('div',{class:'actions'},item?btn('刪除項目',()=>{if(confirm('刪除「'+item.name+'」？')){snapshot();box.items=box.items.filter(x=>x.id!==item.id);selected=null;closeModal();touchBox();render()}},'btn danger'):null,btn('取消',closeModal),h('button',{class:'btn primary',type:'submit'},'儲存')));modal(item?'編輯項目':'新增項目',f)}
function renameLevel(level){let name=h('input',{type:'text',required:true,maxlength:16,value:level.name}),color=h('input',{type:'color',value:level.color});modal('編輯級別',h('form',{onsubmit:e=>{e.preventDefault();let n=clean(name.value,16);if(!n)return;snapshot();level.name=n;level.color=validColor(color.value,level.color);touchBox();closeModal();render()}},field('級別名稱',name),field('顏色',color),h('div',{class:'actions'},btn('取消',closeModal),h('button',{type:'submit',class:'btn primary'},'儲存'))))}
function levelDialog(){let levels=clone(box.levels);modal('級別管理',h('div',{},caption('可拖曳或使用上下按鈕調整順序。刪除級別不會刪除方塊。'),levelEditor(levels),h('div',{class:'actions'},btn('取消',closeModal),btn('儲存',()=>{snapshot();box.levels=levels.map(l=>({...l,name:clean(l.name,16)||'級別'}));for(let i of box.items)if(i.zone!=='pool'&&!box.levels.some(l=>l.id===i.zone))i.zone='pool';touchBox();selected=null;closeModal();render()},'btn primary'))))}
function rankSettings(){soundDialog()}
function photoDialog(b){let photos=[...new Set(b.items.map(i=>i.photoId).filter(id=>id&&Object.hasOwn(PHOTO_ASSETS,id)))];modal('圖片來源',h('div',{class:'photo-sources'},caption('所有預設照片均由 Wikimedia Commons 提供，標示為 CC0／公有領域。'),...photos.map(id=>{let a=PHOTO_ASSETS[id];return h('a',{href:a.source,target:'_blank',rel:'noopener noreferrer'},alias(a.name)+' · '+a.license)})))}

function soundDialog(){
  let out=h('output',{class:'volume-value'},data.volume+'%');
  let test=btn('試聽音效',()=>{if(!data.volume){toast('音量目前為 0%，請先調高');return}sfx('pickup');const ctx=ac;setTimeout(()=>{if(data.volume&&ctx?.state!=='running')toast('音效尚未啟動，請再試一次或檢查裝置音量')},650)},'btn audio-test');
  let volume=h('input',{class:'settings-volume volume-slider',type:'range',min:0,max:100,step:1,value:data.volume,'aria-label':'音量',oninput:e=>{
    data.volume=Number(e.target.value);out.textContent=data.volume+'%';volume.style.setProperty('--volume',data.volume+'%');
    if(master)master.gain.value=(data.volume/100)*2.15;
    if(!data.volume)audioPending=null;else unlockAudio(e);
    syncSoundButton();save();
  },onchange:()=>sfx('pickup')});
  volume.style.setProperty('--volume',data.volume+'%');
  let m=modal('設定',h('div',{class:'volume-panel'},h('div',{class:'volume-head'},h('strong',{},'音量'),out),volume,h('div',{class:'volume-ends','aria-hidden':'true'},h('span',{},'0'),h('span',{},'100')),test));
  m.classList.add('volume-dialog');m.addEventListener('close',()=>m.classList.remove('volume-dialog'),{once:true})
}
let audioPending=null,lastResumeAttempt=-Infinity;
function flushAudio(ctx){
  if(ctx!==ac||ctx.state!=='running')return;
  const pending=audioPending;audioPending=null;
  if(pending&&pending.ctx===ctx&&performance.now()-pending.time<=500&&data.sound&&data.volume)playSound(pending.kind);
}
function unlockAudio(event){
  if(!data.sound||!data.volume)return false;
  try{
    if(!ac||ac.state==='closed'){
      const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
      const ctx=new C(),gain=ctx.createGain(),limiter=ctx.createDynamicsCompressor();
      limiter.threshold.value=-8;limiter.knee.value=12;limiter.ratio.value=8;limiter.attack.value=.002;limiter.release.value=.12;
      gain.connect(limiter);limiter.connect(ctx.destination);
      ac=ctx;master=gain;noiseBuffer=null;audioPending=null;lastResumeAttempt=-Infinity;
      ctx.addEventListener('statechange',()=>flushAudio(ctx));
    }
    master.gain.value=(data.volume/100)*2.15;
    if(ac.state==='running'){flushAudio(ac);return true}
    // Gestures retry even if an earlier resume() never settled (e.g. mobile Safari).
    const trusted=event?.isTrusted===true;
    const now=performance.now();
    if(trusted||now-lastResumeAttempt>=150){
      lastResumeAttempt=now;const ctx=ac;
      ctx.resume().then(()=>flushAudio(ctx)).catch(()=>{});
    }
    return true;
  }catch{return false}
}
function voice(type,from,to,duration,amp,offset=0){let o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+offset;o.type=type;o.frequency.setValueAtTime(from,n);o.frequency.exponentialRampToValueAtTime(to,n+duration*.8);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(amp,n+.008);g.gain.exponentialRampToValueAtTime(.0001,n+duration);o.connect(g);g.connect(master);o.start(n);o.stop(n+duration+.015);o.onended=()=>{o.disconnect();g.disconnect()}}
let noiseBuffer=null;
function noiseTap(freq,duration,amp,q=1,offset=0){if(!noiseBuffer){noiseBuffer=ac.createBuffer(1,Math.ceil(ac.sampleRate*.3),ac.sampleRate);let samples=noiseBuffer.getChannelData(0);for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1}let n=ac.currentTime+offset,b=ac.createBufferSource(),filter=ac.createBiquadFilter(),g=ac.createGain();b.buffer=noiseBuffer;filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=q;g.gain.setValueAtTime(.0001,n);g.gain.linearRampToValueAtTime(amp,n+.003);g.gain.exponentialRampToValueAtTime(.0001,n+duration);b.connect(filter);filter.connect(g);g.connect(master);b.start(n);b.stop(n+duration+.005);b.onended=()=>{b.disconnect();filter.disconnect();g.disconnect()}}
let lastHover=-Infinity;
function playSound(kind){
  if(!ac||ac.state!=='running'||!data.sound||!data.volume)return;
  try{
    if(kind==='hover'){noiseTap(3000,.017,.13,1.6);voice('sine',1450,1450,.018,.045);return}
    let k=kind==='pickup'?0:kind==='drop'?1:2;let f=[510,345,430][k];noiseTap([1400,1100,1250][k],[.065,.10,.07][k],.65,1.2);voice('sine',f,f,[.058,.092,.070][k],.32);voice('sine',f*1.74,f*1.74,.045,.12)
  }catch{}
}
function sfx(kind='drop'){
  if(!unlockAudio())return;
  if(kind==='hover'){let now=performance.now();if(now-lastHover<65)return;lastHover=now}
  if(ac.state==='running'){playSound(kind);return}
  // Only keep the latest meaningful effect; never replay a burst of stale drag sounds.
  if(kind!=='hover')audioPending={kind,ctx:ac,time:performance.now()};
}
for(const type of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(type,unlockAudio,{passive:true,capture:true});
function recoverAudio(){if(ac&&data.volume&&document.visibilityState==='visible')unlockAudio()}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')audioPending=null;else recoverAudio()});
window.addEventListener('pageshow',recoverAudio);window.addEventListener('focus',recoverAudio);
// Exported links use a URL fragment, so the static host receives no template payload.
function encode(obj){let bytes=new TextEncoder().encode(JSON.stringify(obj)),bin='';for(let i=0;i<bytes.length;i++)bin+=String.fromCharCode(bytes[i]);return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function decode(s){let bin=atob(s.replace(/-/g,'+').replace(/_/g,'/'));let bytes=Uint8Array.from(bin,c=>c.charCodeAt(0));return JSON.parse(new TextDecoder().decode(bytes))}
function sharePayload(b){return {v:1,type:'template',templateId:b.templateId,title:b.title,category:b.category||'',description:b.description||'',palette:b.palette,mode:rankingMode(b),levels:b.levels.map(l=>({name:l.name,color:l.color})),items:b.items.map(i=>({name:i.name,presetName:i.presetName,photoId:i.photoId,color:i.color}))}}
function toBase64Url(bytes){let bin='';for(const byte of bytes)bin+=String.fromCharCode(byte);return btoa(bin).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function fromBase64Url(s){return Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))}
async function packShare(raw){
  const bytes=new TextEncoder().encode(JSON.stringify(raw));
  let plain='j'+toBase64Url(bytes);
  if(typeof CompressionStream!=='function')return plain;
  try{let stream=new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'));let compressed='z'+toBase64Url(new Uint8Array(await new Response(stream).arrayBuffer()));return compressed.length<plain.length?compressed:plain}catch{return plain}
}
async function unpackShare(s){
  if(s[0]==='j')return JSON.parse(new TextDecoder().decode(fromBase64Url(s.slice(1))));
  if(s[0]!=='z'||typeof DecompressionStream!=='function')throw Error('Unsupported link');
  const reader=new Blob([fromBase64Url(s.slice(1))]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
  let parts=[],total=0;try{while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>150000){await reader.cancel();throw Error('Link too large')}parts.push(value)}}finally{reader.releaseLock()}
  return JSON.parse(await new Blob(parts).text());
}
async function makeShareUrl(b){
  const base=location.origin+location.pathname;
  const preset=PRESETS.find(t=>t.id===b.templateId&&presetPublished(t.id));
  if(preset&&emptySignature(b)===emptySignature(presetBox(preset,rankingMode(b))))return base+'#play='+encodeURIComponent(preset.id)+(rankingMode(b)==='hang'?'&mode=hang':'');
  const url=base+'#game='+await packShare(sharePayload(b));if(url.length>MAX_SHARE)throw Error('Link too long');return url
}
function shareDialog(){let b=box;const option=(icon,title,desc,fn)=>btn(h('span',{class:'share-option-content'},h('span',{class:'share-option-icon','aria-hidden':'true'},icon),h('span',{class:'share-option-copy'},h('strong',{},title),h('small',{},desc))),fn,'share-option');
let ui=h('div',{},option('↗','分享網址','複製網址或傳給朋友。',()=>shareLink(b)),option('▧','匯出圖片','下載目前排版的 PNG。',()=>{closeModal();exportPNG(b)}));modal('分享「'+b.title+'」',ui)}
async function shareLink(b){let url;try{url=await makeShareUrl(b)}catch{toast('排行榜太大，分享連結過長。請縮短項目或匯出圖片。');return}const input=h('input',{type:'text',readonly:'readonly',value:url,'aria-label':'分享連結'});let content=h('div',{},caption('朋友開啟網址後可直接開始排名，不會看到你的結果。'),field('分享網址',input),h('div',{class:'actions'},btn('複製連結',async()=>{try{await navigator.clipboard.writeText(url);toast('已複製連結')}catch{input.select();toast('請長按或選取連結複製')}},'btn primary'),navigator.share?btn('分享',async()=>{try{await navigator.share({title:'Tier Box · '+b.title,url})}catch{}}):null,btn('返回',shareDialog)));modal('分享網址',content)}
function validatePayload(raw){if(!raw||raw.v!==1||!['result','template'].includes(raw.type)||!Array.isArray(raw.levels)||raw.levels.length<1||raw.levels.length>12||!Array.isArray(raw.items)||raw.items.length>LIMIT)throw new Error('Invalid template');let title=clean(raw.title,40);if(!title)throw new Error('Invalid title');let levels=raw.levels.map((l,i)=>({id:uid(),name:clean(l.name,16)||'級別',color:validColor(l.color,BASE_COLORS[i%7])}));let b=makeBox(title,[],{templateId:PRESETS.some(t=>t.id===raw.templateId)?raw.templateId:null,levels,mode:rankingMode(raw),category:clean(raw.category,24),description:clean(raw.description,120),palette:Object.hasOwn(PALETTES,raw.palette)?raw.palette:'pastel'});b.items=raw.items.map((i,k)=>{let name=clean(i.name,60);if(!name)throw new Error('Invalid item');return{id:uid(),name,presetName:i.presetName===name?name:undefined,photoId:Object.hasOwn(PHOTO_ASSETS,i.photoId)?i.photoId:undefined,color:validColor(i.color,itemColor(name,k,b.palette)),zone:raw.type==='result'&&Number.isInteger(i.rank)&&levels[i.rank]?levels[i.rank].id:'pool'}});return upgradeTangyuanPreset(b)}
let sharedOpenToken=0;
async function previewShared(){
  const token=++sharedOpenToken,hash=location.hash;
  if(!/^#(?:play|game|tier)=/.test(hash)){if(!$('#app').childElementCount)render();return}
  try{
    if(hash.length>MAX_SHARE)throw Error('Link too long');
    let b;
    if(hash.startsWith('#play=')){
      const params=new URLSearchParams(hash.slice(1)),id=params.get('play'),preset=PRESETS.find(t=>t.id===id);
      if(!preset||!presetPublished(id))throw Error('Unavailable theme');
      b=presetBox(preset,params.get('mode')==='hang'?'hang':'tier');
    }else{
      const raw=hash.startsWith('#game=')?await unpackShare(hash.slice(6)):decode(hash.slice(6));
      b=validatePayload(raw);
      if(b.templateId&&!presetPublished(b.templateId))throw Error('Unavailable theme');
    }
    if(token!==sharedOpenToken||hash!==location.hash)return;
    closeModal();openBox(b);
  }catch{
    if(token!==sharedOpenToken||hash!==location.hash)return;
    history.replaceState(null,'',location.pathname+location.search);page='explore';render();toast('此分享連結無法讀取，或主題暫未上架');
  }
}
// Responsive export: measure a duplicate using exactly the same responsive board CSS.
function createExportBoard(b){
  let stage=h('div',{class:'rank-main export-stage','aria-hidden':'true',style:{position:'fixed',left:'-10000px',top:'0',width:document.documentElement.clientWidth+'px',visibility:'hidden',pointerEvents:'none',margin:'0',paddingBottom:'0'}});
  let board=h('div',{class:boardClass(b)}),panel=h('section',{class:'rank-panel'},board);
  for(let l of b.levels){let label=h('button',{class:'tier-label',type:'button',style:{background:l.color}},l.name);
    let zone=h('div',{class:'zone'},b.items.filter(item=>item.zone===l.id).map(item=>tileVisual(item)));
    board.append(h('div',{class:'tier'},label,zone));
  }
  stage.append(panel);document.body.append(stage);return {stage,board};
}
function exportBounds(el,origin){let r=el.getBoundingClientRect();return {x:r.left-origin.left,y:r.top-origin.top,w:r.width,h:r.height}}
function canvasFont(style){return style.fontWeight+' '+style.fontSize+' '+style.fontFamily}
function drawBox(c,r,fill,border=null,radius=0,lineWidth=1){
  c.beginPath();
  if(radius>0&&c.roundRect)c.roundRect(r.x,r.y,r.w,r.h,Math.min(radius,r.w/2,r.h/2));else c.rect(r.x,r.y,r.w,r.h);
  c.fillStyle=fill;c.fill();
  if(border&&lineWidth>0){c.strokeStyle=border;c.lineWidth=lineWidth;c.stroke()}
}
// Read the browser's actual line breaks and font metrics instead of inventing a desktop grid.
function paintDOMText(c,el,origin){
  let style=getComputedStyle(el),rect=exportBounds(el,origin),lines=[];
  let walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),node;
  while((node=walker.nextNode())){
    let offset=0;
    for(let ch of textUnits(node.textContent)){
      let next=offset+ch.length;
      if(!/^[\r\n]+$/.test(ch)){
        let range=document.createRange();range.setStart(node,offset);range.setEnd(node,next);
        let r=range.getBoundingClientRect();
        if(r.width>0&&r.height>0){
          let line=lines.find(l=>Math.abs(l.y-(r.top-origin.top))<1);
          if(!line){line={text:'',y:r.top-origin.top,h:r.height,x:r.left-origin.left,right:r.right-origin.left};lines.push(line)}
          line.text+=ch;line.x=Math.min(line.x,r.left-origin.left);line.right=Math.max(line.right,r.right-origin.left);
        }
      }
      offset=next;
    }
  }
  c.save();c.beginPath();c.rect(rect.x,rect.y,rect.w,rect.h);c.clip();
  c.font=canvasFont(style);c.fillStyle=style.color;c.textAlign='center';c.textBaseline='middle';
  for(let line of lines)c.fillText(line.text,(line.x+line.right)/2,line.y+line.h/2);
  c.restore();
}
function exportResolution(width,height,mobile){
  const scale=Math.min(mobile?3:2,8192/Math.max(width,height),Math.sqrt(15000000/(width*height)));
  return {scale,width:Math.max(1,Math.floor(width*scale)),height:Math.max(1,Math.floor(height*scale))};
}
function wrapExportTitle(c,title,maxWidth){
  const lines=[];let line='';
  for(const ch of textUnits(String(title))){
    if(ch==='\n'){if(line)lines.push(line);line='';continue}
    if(line&&c.measureText(line+ch).width>maxWidth){lines.push(line.trimEnd());line=ch.trimStart()}
    else line+=ch;
  }
  if(line)lines.push(line.trimEnd());
  return lines.length?lines:['Tier Box'];
}
async function exportPNG(b){
  let stage=null;
  try{
    const built=createExportBoard(b);stage=built.stage;let board=built.board;
    if(document.fonts?.ready)await document.fonts.ready;
    await Promise.all([...board.querySelectorAll('img')].map(img=>new Promise(resolve=>{
      if(img.complete){resolve();return}
      let timer=setTimeout(resolve,4000);
      let done=()=>{clearTimeout(timer);resolve()};
      img.addEventListener('load',done,{once:true});img.addEventListener('error',done,{once:true});
    })));
    const rect=board.getBoundingClientRect(),mobile=matchMedia('(max-width:700px)').matches;
    if(!rect.width||!rect.height)throw Error('Empty board');
    const margin=mobile?14:28,footer=mobile?20:30,framePad=mobile?5:9;
    const width=Math.ceil(rect.width+2*margin),cv=document.createElement('canvas');
    let c=cv.getContext('2d');if(!c)throw Error('Canvas unavailable');
    const family=getComputedStyle(document.body).fontFamily,ink='#22283e';
    const titleSize=mobile?29:42,titleLine=Math.ceil(titleSize*1.25),titleTop=mobile?49:65;
    const titleFont='800 '+titleSize+'px '+family;
    c.font=titleFont;
    const lines=wrapExportTitle(c,boxLabel(b),width-2*margin-2*framePad);
    const header=Math.ceil(titleTop+lines.length*titleLine+(mobile?15:23));
    const height=Math.ceil(header+rect.height+footer);
    const size=exportResolution(width,height,mobile);
    cv.width=size.width;cv.height=size.height;
    c.scale(cv.width/width,cv.height/height);
    c.fillStyle='#fff9ec';c.fillRect(0,0,width,height);
    c.strokeStyle='#8c9bc11a';c.lineWidth=.6;
    c.beginPath();for(let x=0;x<width;x+=24){c.moveTo(x,0);c.lineTo(x,height)}for(let y=0;y<height;y+=24){c.moveTo(0,y);c.lineTo(width,y)}c.stroke();
    const logoX=margin,logoY=mobile?14:20,chip=mobile?9:12,gap=3;
    const colors=['#f59bab','#f7d96f','#a8b8e5','#d8c5ef'];
    drawBox(c,{x:logoX-3,y:logoY-3,w:chip*2+gap+6,h:chip*2+gap+6},'#fffefd',ink,5,1);
    colors.forEach((color,n)=>drawBox(c,{x:logoX+(n%2)*(chip+gap),y:logoY+Math.floor(n/2)*(chip+gap),w:chip,h:chip},color,ink,2,.65));
    c.fillStyle=ink;c.textAlign='left';c.textBaseline='middle';c.font='800 '+(mobile?17:23)+'px '+family;
    c.fillText('Tier Box',logoX+chip*2+gap+12,logoY+chip+gap/2);
    const deco=mobile?13:18;
    colors.forEach((color,n)=>{c.save();c.translate(width-margin-deco/2-(3-n)*(deco+5),logoY+chip+gap/2);c.rotate((n%2===0?-1:1)*Math.PI/10);drawBox(c,{x:-deco/2,y:-deco/2,w:deco,h:deco},color,ink,3,1);c.restore()});
    c.font=titleFont;c.textBaseline='top';c.fillStyle=ink;
    lines.forEach((line,n)=>c.fillText(line,margin,titleTop+n*titleLine));
    const frame={x:margin-framePad,y:header-framePad,w:rect.width+2*framePad,h:rect.height+2*framePad};
    drawBox(c,{...frame,y:frame.y+(mobile?3:5)},ink,null,9);
    drawBox(c,frame,'#fffefd',ink,9,1.5);
    c.save();c.translate(margin,header);
    drawBox(c,{x:0,y:0,w:rect.width,h:rect.height},getComputedStyle(board).backgroundColor);
    for(let row of board.querySelectorAll('.tier')){
      const label=row.querySelector('.tier-label'),lr=exportBounds(label,rect),ls=getComputedStyle(label);
      drawBox(c,lr,ls.backgroundColor);
      paintDOMText(c,label,rect);
      let rr=exportBounds(row,rect);c.fillStyle='#080808';c.fillRect(rr.x,rr.y+rr.h-1,rr.w,1);c.fillRect(lr.x+lr.w-1,lr.y,1,lr.h);
      for(let tile of row.querySelectorAll('.tile')){
        let tr=exportBounds(tile,rect),ts=getComputedStyle(tile),img=tile.querySelector('img');
        if(img&&img.complete&&img.naturalWidth&&img.naturalHeight){
          let ir=exportBounds(img,rect),scale=Math.max(ir.w/img.naturalWidth,ir.h/img.naturalHeight),sw=ir.w/scale,sh=ir.h/scale;
          c.drawImage(img,(img.naturalWidth-sw)/2,(img.naturalHeight-sh)/2,sw,sh,ir.x,ir.y,ir.w,ir.h);
          const label=tile.querySelector('.photo-caption');if(label)paintDOMText(c,label,rect);
        }else{
          let fill=ts.backgroundColor==='rgba(0, 0, 0, 0)'?(tile.style.getPropertyValue('--tile-color')||'#D3D8E5'):ts.backgroundColor;
          drawBox(c,tr,fill,ts.borderTopColor,parseFloat(ts.borderTopLeftRadius),parseFloat(ts.borderTopWidth));
          let label=tile.querySelector('.tile-text');if(label)paintDOMText(c,label,rect);
          
        }
      }
    }
    c.strokeStyle='#080808';c.lineWidth=1;c.strokeRect(.5,.5,rect.width-1,rect.height-1);c.restore();

    const blob=await new Promise(resolve=>cv.toBlob(resolve,'image/png'));if(!blob)throw Error('PNG unavailable');
    let url=URL.createObjectURL(blob),link=h('a',{href:url,download:'Tier Box - '+b.title+'.png'});document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);sfx('drop');toast('圖片已製作');
  }catch(e){toast('圖片匯出失敗，請重試')}finally{stage?.remove()}
}
document.documentElement.lang=data.language==='yue'?'yue-Hant':'zh-Hant';previewShared();window.addEventListener('hashchange',previewShared);

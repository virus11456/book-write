'use strict';
const $ = id => document.getElementById(id);
const shapes = {
 eraser:'m3 14 10-11a2 2 0 0 1 3 0l5 5a2 2 0 0 1 0 3l-9 10H9l-6-5a2 2 0 0 1 0-2z M7 10l9 8 M11 21h10',
 pair:'M5 2h14v20H5z M5 12h14',
 zoom:'M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
 hand:'M7 12V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7c0 4-2 7-6 7-3 0-4-1-6-4l-4-5c-1-2 1-3 2-2l2 2z',
 brush:'M15 4l5-2-2 5-7 8-3-3z M9 14c-5-1-3 5-7 6 6 2 10-1 9-5',
 book:'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1z M12 6v14',
 archive:'M3 8h18v12H3z M2 4h20v4H2z M9 12h6',
 plus:'M12 5v14M5 12h14',paper:'M5 3h10l4 4v14H5z M14 3v5h5 M8 12h8 M8 16h6',
 expand:'M3 9V3h6 M15 3h6v6 M21 15v6h-6 M9 21H3v-6',
 undo:'M8 5 3 10l5 5 M3 10h10a6 6 0 0 1 6 6v2',redo:'m16 5 5 5-5 5 M21 10H11a6 6 0 0 0-6 6v2',
 trash:'M3 6h18 M9 6V3h6v3 M6 7l1 14h10l1-14 M10 10v7 M14 10v7',
 save:'M4 3h13l3 3v15H4z M8 3v6h8V3 M8 21v-8h8v8',chevron:'m9 5 7 7-7 7',
 layers:'m12 3 10 5-10 5L2 8z M3 12l9 5 9-5 M3 16l9 5 9-5'
};
document.querySelectorAll('[data-icon]').forEach(i=>{i.outerHTML='<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><path d="'+shapes[i.dataset.icon]+'"/></svg>'});
const baseModels = [
 {id:'chiling',name:'赤靈符式',kind:'符籙',detail:'《遵生八牋》',src:'references/chiling-trace.png',page:'references/red-symbol-1810.jpg',region:[0.425, 0.30556, 0.32333, 0.59722],source:'https://wellcomecollection.org/works/j9845nm5'},
 {id:'biwen',name:'辟瘟符式',kind:'符籙',detail:'《遵生八牋》',src:'references/biwen-trace.png',page:'references/biywen-1810.jpg',region:[0.4425, 0.36944, 0.2775, 0.56722],source:'https://wellcomecollection.org/works/cn9uag9y'},
 ...additionalModels,
 {id:'cloud',name:'雲氣紋',kind:'習線',detail:'原創習線圖',src:'assets/cloud.png'},
 {id:'wing',name:'水波紋',kind:'習線',detail:'原創習線圖',src:'assets/wing.png'}
];
const brushes=[['柔毫','M3 15C12 15 18 7 29 5 43 2 49 3 61 1 49 6 45 10 31 12 16 15 12 18 3 15Z'],['硬毫','M3 15C19 14 26 6 41 5L61 2C52 5 46 8 34 10 17 14 13 17 3 15Z'],['細毫','M2 16C21 14 29 6 45 4L62 2C49 5 41 6 31 9S12 17 2 16Z']];
const inks=[['墨黑','#272820'],['朱砂','#a64431'],['靛青','#475961'],['赭石','#896941']];
const paperStock = [
 {id:'antique',name:'仿古宣',image:'assets/paper.jpg',frame:'#ab8b6c'},
 {id:'xuan',name:'白宣紙',image:'assets/xuan.jpg',frame:'#b9a893'},
 {id:'couplet',name:'春聯紅紙',image:'assets/couplet.jpg',frame:'#daac71'},
 {id:'talisman',name:'黃色符紙',image:'assets/talisman.jpg',frame:'#b18d48'},
 {id:'plain',name:'素白紙',frame:'#d7d7d7'}
];
let paperChoices={}, glyphIndex=-1, paired=false;
function draftKey(){
 const sheet=glyphIndex<0?current:current+':glyph:'+glyphIndex;
 return paired?sheet+':pair':sheet;
}
function currentPaper(){
 const selected=paperChoices[draftKey()]||(paired?'plain':paperChoices[current]);
 return paperStock.find(p=>p.id===selected)||paperStock[0];
}
function sheetRatio(isPair){return isPair ? 0.5 : 0.83}
function paperImage(paper){return paper.image?'url("'+paper.image+'")':'none'}
function applyPaper(){
 const paper=currentPaper();
 $('paper').dataset.stock=paper.id;
 $('mat').classList.toggle('whiteDesk',paired&&paper.id==='plain');
 $('paper').dataset.paired=String(paired);
 $('pair').setAttribute('aria-pressed',String(paired));
 $('pairReference').hidden=!paired;
 $('model').hidden=paired&&$('showReference').getAttribute('aria-checked')==='false';
 document.querySelector('[data-panel=paperSettings]').title='紙面 · '+paper.name;
 $('paper').style.setProperty('--stock-image',paperImage(paper));
 $('paper').style.setProperty('--frame-color',paper.frame);
 for(const button of $('papers').children)button.setAttribute('aria-pressed',button.dataset.stock===paper.id);
}
for(const paper of paperStock){
 const button=node('button','paperChoice',paper.name), sample=node('span','paperSample');
 button.dataset.stock=paper.id;sample.style.backgroundImage=paperImage(paper);if(!paper.image)sample.style.backgroundColor='#fff';button.prepend(sample);
 button.onclick=()=>{paperChoices[draftKey()]=paper.id;applyPaper();saveDraft()};
 $('papers').append(button);
}
let db, models=baseModels.slice(), works=[], drafts={}, current='chiling', brush=0, color=inks[0][1], strokes=[], past=[], future=[], active=null, pendingImage, tab='studio',filter='全部';
// iPadOS can identify as macOS when Safari requests the desktop site.
let pencilOnly=/iPad/.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
const canvas=$('ink'),ctx=canvas.getContext('2d'),wet=$('wetInk'),wetCtx=wet.getContext('2d'),scratch=document.createElement('canvas');
function openDB(){return new Promise((ok,no)=>{const req=indexedDB.open('xuanmo-studio',1);req.onupgradeneeded=()=>req.result.createObjectStore('studio');req.onsuccess=()=>ok(req.result);req.onerror=()=>no(req.error)})}
function read(key){return new Promise((ok,no)=>{const q=db.transaction('studio').objectStore('studio').get(key);q.onsuccess=()=>ok(q.result);q.onerror=()=>no(q.error)})}
function put(key,value){return new Promise((ok,no)=>{if(!db){no(new Error('儲存空間無法使用'));return}const tx=db.transaction('studio','readwrite');tx.objectStore('studio').put(value,key);tx.oncomplete=ok;tx.onerror=()=>no(tx.error);tx.onabort=()=>no(tx.error)})}
function message(t){$('toast').textContent=t;$('toast').classList.add('show');clearTimeout(message.timer);message.timer=setTimeout(()=>$('toast').classList.remove('show'),2600)}
function saveDraft(){drafts[draftKey()]=strokes;put('draft',{current,glyphIndex,paired,pencilOnly,showReference:$('showReference').getAttribute('aria-checked')==='true',paperChoices,drafts,brush,color,width:$('width').value,opacity:$('opacity').value,density:+$('density').value,sensitivity:+$('sensitivity').value,grid:$('grid').getAttribute('aria-checked')==='true'}).then(()=>$('saveStatus').textContent='草稿已儲存').catch(()=>$('saveStatus').textContent='草稿僅暫存於本頁')}
function node(tag,cls,text){const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el}
function getModel(){return models.find(m=>m.id===current)||models[0]}
function setModel(id,index=-1){
 if(active)finish({pointerId:active.id});
 stopComparison();
 setEraser(false);
 current=id;
 const model=getModel(), glyphs=model.glyphs||[];
 glyphIndex=Number.isInteger(index)&&index>=0&&index<glyphs.length?index:-1;
 const glyph=glyphs[glyphIndex],src=glyph?.src||model.src;
 strokes=drafts[draftKey()]||[];past=strokes.map(stroke=>({stroke}));future=[];
 $('model').src=$('thumb').src=src;
 $('paper').dataset.stencil=Boolean(src.startsWith('references/glyphs/')||src.startsWith('references/dao')||src.endsWith('-trace.png'));
 $('model').alt=(glyph?.name||model.name)+'描摹範本';
 $('modelTitle').textContent=model.name;
 $('paperName').textContent=glyph?model.name+' · '+glyph.name:model.name;
 $('modelDesc').textContent=model.detail;
 $('paperKind').textContent=(model.lineage||model.kind)+'範本';
 const page=model.page||(glyphs.length?model.src:'');
 $('pageLink').hidden=!page;$('pageLink').href=page||'#';
 $('collectionLink').hidden=!model.source;$('collectionLink').href=model.source||'#';
 $('inscription').textContent=model.id.startsWith('import-')?'':glyph?.name||model.name;
 $('glyphControls').hidden=!glyphs.length;
 $('glyphNote').textContent=[glyph?.position,model.glyphNote].filter(Boolean).join('。');
 if(glyphs.length){
   const select=$('glyphSelect');
   select.replaceChildren(new Option('整件臨摹','-1'),...glyphs.map((item,i)=>new Option((i+1)+' / '+glyphs.length+'　'+item.name,String(i))));
   select.value=String(glyphIndex);
   $('prevGlyph').disabled=glyphIndex===-1;$('nextGlyph').disabled=glyphIndex===glyphs.length-1;
 }
 updatePracticeTools(model,glyph);
 applyPaper();redraw();buttons();
}
$('pair').onclick=()=>{
 if(active)finish({pointerId:active.id});
 drafts[draftKey()]=strokes;
 paired=!paired;
 setModel(current,glyphIndex);
 sizePaper();resetPaperPosition();
 saveDraft();
};
$('showReference').onclick=()=>{
 const button=$('showReference');
 button.setAttribute('aria-checked',button.getAttribute('aria-checked')!=='true');
 applyPaper();saveDraft();
};
function selectGlyph(index){setModel(current,index);saveDraft()}
$('glyphSelect').onchange=e=>selectGlyph(Number(e.target.value));
$('prevGlyph').onclick=()=>selectGlyph(glyphIndex-1);
$('nextGlyph').onclick=()=>selectGlyph(glyphIndex+1);
$('pickGlyph').onclick=()=>{
 const model=getModel();
 $('glyphDialogTitle').textContent=model.name+' · 選擇單字';
 const tiles=$('glyphTiles');tiles.replaceChildren();
 for(const [index,glyph] of model.glyphs.entries()){
   const button=node('button','glyphTile'),image=node('img');
   image.src=glyph.src;image.alt='';image.loading='lazy';
   button.append(image,node('span','',glyph.name));
   if(glyph.position){button.title=glyph.position;button.setAttribute('aria-label',glyph.name+'，'+glyph.position)}
   button.setAttribute('aria-pressed',index===glyphIndex);
   button.onclick=()=>{$('glyphDialog').close();$('settingsSheet').close();selectGlyph(index)};
   tiles.append(button);
 }
 $('glyphDialog').showModal();
};
$('closeGlyph').onclick=()=>$('glyphDialog').close();
function buttons(){$('undo').disabled=!past.length;$('clear').disabled=!strokes.length;$('redo').disabled=!future.length}
const toolbarRanges=[
 {slider:$('quickWidth'),setting:$('width'),output:$('quickValue'),unit:''},
 {slider:$('quickDensity'),setting:$('density'),output:$('quickDensityValue'),unit:'%'}
];
function updateSettings(){
 document.querySelectorAll('.brushes button').forEach((b,i)=>{b.classList.toggle('selected',i===brush);b.setAttribute('aria-pressed',i===brush)});
 document.querySelectorAll('#colors .swatch').forEach((b,i)=>{b.classList.toggle('selected',color===inks[i][1]);b.setAttribute('aria-pressed',color===inks[i][1])});
 for(const id of ['width','opacity','density','sensitivity']){const el=$(id);el.style.setProperty('--fill',((el.value-el.min)/(el.max-el.min)*100)+'%');$(id+'Value').value=el.value+(id==='width'?' px':'%')}
 for(const {slider,setting,output,unit} of toolbarRanges){
   slider.value=setting.value;
   output.value=setting.value+unit;
   slider.setAttribute('aria-valuetext',setting.value+(unit||' px'));
   slider.style.setProperty('--fill',setting.style.getPropertyValue('--fill'));
 }
 for(const button of $('quickColors').children)button.setAttribute('aria-pressed',button.dataset.ink===color);
 const brushTool=document.querySelector('[data-panel=brushSettings]');
 brushTool.style.setProperty('--ink-preview',color);
 brushTool.title=brushes[brush][0]+' · '+$('width').value+' px';
 $('customColor').value=color;document.querySelector('.colorPicker').classList.toggle('selected',!inks.some(ink=>ink[1]===color));
 $('model').style.opacity=$('opacity').value/100;$('guides').hidden=$('grid').getAttribute('aria-checked')!=='true'
}
brushes.forEach(([name,path],i)=>{const b=node('button');b.innerHTML='<svg viewBox="0 0 65 19" aria-hidden="true"><path d="'+path+'"/></svg>';b.append(name);b.onclick=()=>{setEraser(false);brush=i;updateSettings();saveDraft()};$('brushes').append(b)});
inks.forEach(([name,value])=>{const b=node('button','swatch');b.style.setProperty('--c',value);b.title=name;b.setAttribute('aria-label',name);b.onclick=()=>{setEraser(false);color=value;updateSettings();saveDraft()};$('colors').append(b)});
for(const [name,value] of inks.slice(0,2)){
 const button=node('button','quickSwatch');
 button.dataset.ink=value;button.style.setProperty('--c',value);
 button.title=name;button.setAttribute('aria-label',name);
 button.onclick=()=>{setEraser(false);color=value;updateSettings();saveDraft()};
 $('quickColors').append(button);
}
for(const {slider,setting} of toolbarRanges){
 slider.oninput=()=>{setting.value=slider.value;updateSettings()};
 slider.onchange=saveDraft;
}
for(const id of ['width','opacity','density','sensitivity']){$(id).oninput=updateSettings;$(id).onchange=saveDraft}
$('grid').onclick=()=>{$('grid').setAttribute('aria-checked',$('grid').getAttribute('aria-checked')!=='true');updateSettings();saveDraft()};
$('customColor').oninput=e=>{setEraser(false);color=e.target.value;updateSettings()};$('customColor').onchange=saveDraft;
function navigate(view){stopComparison();if(!['studio','library','works'].includes(view))view='studio';tab=view;
 if($('settingsSheet').open)$('settingsSheet').close();
 document.body.classList.toggle('studio-view',view==='studio');
 setFocus(false);
 (view==='studio'?$('modelSettings'):document.querySelector('main')).append(document.querySelector('.offlineBar'));
 for(const v of ['studio','library','works'])$(v).hidden=v!==view;
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===view));if(view==='library')showModels();if(view==='works')showWorks();if(view==='studio')requestAnimationFrame(()=>{sizePaper();resize()});if(location.hash!=='#'+view)history.replaceState(null,'','#'+view);window.scrollTo(0,0)}
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>navigate(b.dataset.view));
window.addEventListener('hashchange',()=>navigate(location.hash.slice(1)));$('choose').onclick=()=>navigate('library');
const settingsSheet=$('settingsSheet');
for(const button of document.querySelectorAll('[data-panel]')){
 button.onclick=()=>{
   const panel=$(button.dataset.panel);
   for(const item of settingsSheet.querySelectorAll('.panel'))item.hidden=item!==panel;
   $('sheetHeading').textContent=panel.querySelector('h2').textContent;
   settingsSheet.showModal();
 };
}
$('closeSheet').onclick=()=>settingsSheet.close();
settingsSheet.addEventListener('click',e=>{
 if(e.target!==settingsSheet)return;
 const r=settingsSheet.getBoundingClientRect();
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)settingsSheet.close();
});
function setFocus(on){
 document.body.classList.toggle('focus',on);
 const button=$('expand');
 button.setAttribute('aria-pressed',String(on));
 button.title=on?'退出專注書寫':'專注書寫';
 button.setAttribute('aria-label',button.title);
 sizePaper();
}
$('expand').onclick=()=>setFocus(!document.body.classList.contains('focus'));
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!document.querySelector('dialog[open]'))setFocus(false);
});
function showModels(){const area=$('models');area.replaceChildren();$('filters').replaceChildren();
 for(const f of ['全部','符籙','上清','靈寶','正一','鳥篆','習線']){const b=node('button',f===filter?'active':'',f);b.onclick=()=>{filter=f;showModels()};$('filters').append(b)}
 for(const m of models.filter(m=>filter==='全部'||m.kind===filter||m.lineage===filter)){const b=node('button','card'),p=node('span','artPaper'),img=node('img');img.src=m.src;img.alt='';p.append(img);b.append(p,node('strong','',m.name),node('small','',(m.lineage||m.kind)+' · '+m.detail));b.onclick=()=>{setModel(m.id);navigate('studio');saveDraft()};area.append(b)}
 if(!area.childElementCount){const block=node('div','empty','匯入第一張'+filter+'範本，即可開始描摹。'),b=node('button','secondary','選擇圖片');b.onclick=()=>$('file').click();block.append(b);area.append(block)}
}
$('importBtn').onclick=()=>$('file').click();
function loadImage(src){return new Promise((ok,no)=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=src})}
$('file').onchange=async e=>{const f=e.target.files[0];if(!f)return;e.target.value='';const url=URL.createObjectURL(f);
 try{const im=await loadImage(url),scale=Math.min(1,1800/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,im.width*scale);c.height=Math.max(1,im.height*scale);c.getContext('2d').drawImage(im,0,0,c.width,c.height);pendingImage=c.toDataURL('image/png');$('importName').value=f.name.replace(/\.[^.]+$/,'').slice(0,36);$('category').value=filter==='鳥篆'?'鳥篆':'符籙';$('importDialog').showModal()}catch{message('無法讀取圖片，請選擇 PNG 或 JPEG 圖檔。')}finally{URL.revokeObjectURL(url)}};
$('cancelImport').onclick=()=>$('importDialog').close();
$('importForm').onsubmit=async e=>{e.preventDefault();const name=$('importName').value.trim();if(!name||!pendingImage)return;const m={id:'import-'+Date.now(),name,kind:$('category').value,detail:'自訂範本',src:pendingImage},btn=e.submitter;btn.disabled=true;try{const all=[...models.filter(m=>m.id.startsWith('import-')),m];await put('imports',all);models.push(m);pendingImage=null;$('importDialog').close();setModel(m.id);navigate('studio');saveDraft();message('範本已加入書案')}catch{message('儲存空間不足或無法使用，匯入失敗。')}finally{btn.disabled=false}};
const mat=$('mat');
let panDrag=null;
const fingers=new Map();
let fingerPan=null;
function resetPaperPosition(){
 if(pencilOnly){
   mat.scrollLeft=(mat.scrollWidth-mat.clientWidth)/2;
   mat.scrollTop=(mat.scrollHeight-mat.clientHeight)/2;
 }else{
   mat.scrollLeft=0;mat.scrollTop=0;
 }
}
function applyInputMode(){
 fingers.clear();fingerPan=null;panDrag=null;
 setPan(false);
 mat.classList.toggle('pencilOnly',pencilOnly);
 $('pencilOnly').setAttribute('aria-checked',String(pencilOnly));
 $('pan').hidden=pencilOnly||$('zoomLevel').value==='1';
 sizePaper();resetPaperPosition();
}
$('pencilOnly').onclick=()=>{
 if(active)finish({pointerId:active.id});
 pencilOnly=!pencilOnly;applyInputMode();saveDraft();
};
function setEraser(on){
 const button=$('eraser');
 button.setAttribute('aria-pressed',String(on));
 button.title=on?'返回毛筆':'橡皮擦（點一下擦除整筆）';
 canvas.classList.toggle('erasing',on);
}
$('eraser').onclick=()=>{
 if(active)finish({pointerId:active.id});
 const on=$('eraser').getAttribute('aria-pressed')!=='true';
 if(on)setPan(false);
 setEraser(on);
 if(on)message('點一下要擦掉的筆畫');
};
function setPan(on){
 if(on)setEraser(false);
 mat.classList.toggle('panning',on);
 $('pan').setAttribute('aria-pressed',String(on));
 $('pan').title=on?'結束移紙，恢復書寫':'移紙';
 $('pan').setAttribute('aria-label',$('pan').title);
}
let matWidth=0,matHeight=0;
function sizePaper(){
 if(tab!=='studio'||!mat.clientWidth||!mat.clientHeight)return;
 const zoom=Number($('zoomLevel').value), space=16;
 const ratio=sheetRatio(paired);
 const height=Math.min(mat.clientHeight-space,(mat.clientWidth-space)/ratio)*zoom;
 $('paper').style.width=(height*ratio)+'px';
 $('paper').style.height=height+'px';
 if(matWidth!==mat.clientWidth||matHeight!==mat.clientHeight){
   matWidth=mat.clientWidth;matHeight=mat.clientHeight;
   mat.style.setProperty('--travel-x',Math.max(0,matWidth/2-24)+'px');
   mat.style.setProperty('--travel-y',Math.max(0,matHeight/2-24)+'px');
   if(pencilOnly){resetPaperPosition();anchorFingerPan()}
 }
}
$('zoomLevel').onchange=()=>{
 const before=$('paper').getBoundingClientRect(), area=mat.getBoundingClientRect();
 const centerX=area.left+mat.clientWidth/2,centerY=area.top+mat.clientHeight/2;
 const fx=(centerX-before.left)/before.width,fy=(centerY-before.top)/before.height;
 sizePaper();
 const after=$('paper').getBoundingClientRect();
 mat.scrollLeft+=after.left+after.width*fx-centerX;
 mat.scrollTop+=after.top+after.height*fy-centerY;
 $('pan').hidden=pencilOnly||$('zoomLevel').value==='1';
 if($('pan').hidden)setPan(false);
};
$('pan').onclick=()=>setPan(!mat.classList.contains('panning'));
function anchorFingerPan(){
 fingerPan=null;
 if(fingers.size!==2)return;
 const [a,b]=fingers.values();
 fingerPan={x:(a.x+b.x)/2,y:(a.y+b.y)/2,left:mat.scrollLeft,top:mat.scrollTop};
}
function releaseFinger(e){
 if(fingers.delete(e.pointerId))anchorFingerPan();
}
for(const type of ['pointerup','pointercancel','lostpointercapture'])mat.addEventListener(type,releaseFinger);
mat.addEventListener('pointerdown',e=>{
 if(pencilOnly){
   if(e.pointerType==='pen'){
     // Contacts already resting on the paper must lift before they can start a new pan.
     fingers.clear();fingerPan=null;
     return;
   }
   e.preventDefault();e.stopPropagation();
   if(e.pointerType==='touch'&&!active){
     mat.setPointerCapture(e.pointerId);
     fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});anchorFingerPan();
   }
   return;
 }
 if(!mat.classList.contains('panning'))return;
 e.preventDefault();e.stopPropagation();
 if(panDrag||e.button!==0)return;
 mat.setPointerCapture(e.pointerId);
 panDrag={id:e.pointerId,x:e.clientX,y:e.clientY,left:mat.scrollLeft,top:mat.scrollTop};
},true);
mat.addEventListener('pointermove',e=>{
 if(fingers.has(e.pointerId)){
   fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(fingerPan){
     const [a,b]=fingers.values();
     mat.scrollLeft=fingerPan.left+fingerPan.x-(a.x+b.x)/2;
     mat.scrollTop=fingerPan.top+fingerPan.y-(a.y+b.y)/2;
   }
   return;
 }
 if(panDrag?.id!==e.pointerId)return;
 mat.scrollLeft=panDrag.left+panDrag.x-e.clientX;
 mat.scrollTop=panDrag.top+panDrag.y-e.clientY;
});
mat.addEventListener('lostpointercapture',e=>{if(e.pointerId===panDrag?.id)panDrag=null});
new ResizeObserver(sizePaper).observe(mat);
function resize(){
 if(tab!=='studio')return;
 const rect=canvas.getBoundingClientRect();if(!rect.width||!rect.height)return;
 const pixelBudget=4*1024*1024;
 const ratio=Math.min(3,window.devicePixelRatio||1,4096/Math.max(rect.width,rect.height),Math.sqrt(pixelBudget/(rect.width*rect.height)));
 wet.width=canvas.width=Math.round(rect.width*ratio);wet.height=canvas.height=Math.round(rect.height*ratio);
 redraw();
}
function redraw(){
 ctx.clearRect(0,0,canvas.width,canvas.height);
 for(const s of strokes)BrushInk.paint(ctx,canvas.width,canvas.height,s,scratch);
 wetCtx.clearRect(0,0,wet.width,wet.height);
 if(active)BrushInk.shape(wetCtx,wet.width,wet.height,active.stroke,false);
}
function point(e,s){
 s.points.push(BrushInk.sample(e,s,active,canvas.getBoundingClientRect(),active.sensitivity));
 BrushInk.segment(wetCtx,wet.width,wet.height,s,s.points.length-1);
}
canvas.onpointerdown=e=>{
 if(active||e.button!==0||!e.isPrimary)return;
 e.preventDefault();
 if(canvas.classList.contains('erasing')){
   const r=canvas.getBoundingClientRect();
   const index=BrushInk.strokeAt(strokes,r.width,r.height,e.clientX-r.left,e.clientY-r.top);
   if(index>=0){
     const [stroke]=strokes.splice(index,1);
     past.push({stroke,index});future=[];refreshInk();
   }
   return;
 }
 canvas.setPointerCapture(e.pointerId);
 const s={nib:1,brush,color,width:+$('width').value,density:+$('density').value/100,points:[]};
 wet.style.opacity=s.density;active={id:e.pointerId,stroke:s,sensitivity:+$('sensitivity').value};
 point(e,s);
};
canvas.onpointermove=e=>{if(active?.id!==e.pointerId)return;e.preventDefault();const events=e.getCoalescedEvents?.();for(const sample of events?.length?events:[e])point(sample,active.stroke)};
function finish(e){if(active?.id!==e.pointerId)return;const s=active.stroke;wetCtx.clearRect(0,0,wet.width,wet.height);BrushInk.paint(ctx,canvas.width,canvas.height,s,scratch);strokes.push(s);past.push({stroke:s});active=null;future=[];buttons();saveDraft()}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=finish;
function refreshInk(){redraw();buttons();saveDraft()}
$('undo').onclick=()=>{
 const action=past.pop();if(!action)return;
 if(action.cleared)strokes=action.cleared;
 else if(action.index!==undefined)strokes.splice(action.index,0,action.stroke);
 else strokes.pop();
 future.push(action);refreshInk();
};
$('redo').onclick=()=>{
 const action=future.pop();if(!action)return;
 if(action.cleared)strokes=[];
 else if(action.index!==undefined)strokes.splice(action.index,1);
 else strokes.push(action.stroke);
 past.push(action);refreshInk();
};
$('clear').onclick=()=>{$('settingsSheet').close();$('confirmDialog').showModal()};$('cancelClear').onclick=()=>$('confirmDialog').close();
$('doClear').onclick=()=>{past.push({cleared:strokes});strokes=[];future=[];refreshInk();$('confirmDialog').close()};
async function snapshot(paper,inkStrokes,isPair,showGuides){
 const out=document.createElement('canvas');
 out.width=800;out.height=Math.round(out.width/sheetRatio(isPair));
 const c=out.getContext('2d'),w=out.width,h=out.height;
 c.fillStyle='#fff';c.fillRect(0,0,w,h);
 if(paper.image){
   const texture=await loadImage(paper.image),tile=w*.82;
   for(let y=0;y<h;y+=tile)for(let x=0;x<w;x+=tile)c.drawImage(texture,x,y,tile,tile);
 }
 c.strokeStyle=paper.frame;
 if(isPair){
   c.lineWidth=2;c.strokeRect(1,1,w-2,h-2);
   c.beginPath();c.moveTo(0,w);c.lineTo(w,w);c.stroke();
   if(showGuides){
     c.globalAlpha=.4;c.beginPath();
     for(const center of [w*.5,w*1.5]){
       c.moveTo(w*.25,center);c.lineTo(w*.75,center);
       c.moveTo(w*.5,center-w*.25);c.lineTo(w*.5,center+w*.25);
     }
     c.stroke();c.globalAlpha=1;
   }
 }else c.strokeRect(w*.065,h*.055,w*.87,h*.89);
 for(const s of inkStrokes)BrushInk.paint(c,w,h,s,scratch);
 return out.toDataURL('image/png');
}
$('save').onclick=async()=>{if(!strokes.length){message('請先在紙上寫一筆，再儲存習作。');return}const btn=$('save');btn.disabled=true;const m=getModel();try{const w={name:$('paperName').textContent+(paired?' · 雙格':''),kind:m.kind,src:await snapshot(currentPaper(),strokes.slice(),paired,!$('guides').hidden),date:Date.now()};const next=[w,...works];await put('works',next);works=next;message('已儲存至「我的習作」')}catch{message('習作無法儲存，請確認瀏覽器儲存空間。')}finally{btn.disabled=false}};
function showWorks(){const a=$('savedWorks');a.replaceChildren();if(!works.length){const empty=node('div','empty','這裡會收藏你的臨摹習作。');const b=node('button','secondary','返回書案');b.onclick=()=>navigate('studio');empty.append(b);a.append(empty);return}for(const w of works){const card=node('article','card'),p=node('div','artPaper'),img=node('img'),link=node('a','','下載 PNG');img.src=w.src;img.alt=w.name+'習作';p.append(img);link.href=w.src;link.download=w.name+'-習作.png';card.append(p,node('strong','',w.name),node('small','',new Date(w.date).toLocaleString('zh-TW')),link);a.append(card)}}
async function init(){try{db=await openDB();const [imports,saved,d]=await Promise.all([read('imports'),read('works'),read('draft')]);models.push(...imports||[]);works=saved||[];if(d){pencilOnly=d.pencilOnly??pencilOnly;paired=d.paired===true;$('showReference').setAttribute('aria-checked',d.showReference!==false);drafts=d.drafts||{};paperChoices=d.paperChoices||{};glyphIndex=d.glyphIndex??-1;brush=d.brush;color=d.color;$('width').value=d.width;$('opacity').value=d.opacity;$('density').value=d.density??100;$('sensitivity').value=d.sensitivity??50;$('grid').setAttribute('aria-checked',d.grid);current=models.some(m=>m.id===d.current)?d.current:'chiling';$('saveStatus').textContent='草稿已儲存'}}catch{$('saveStatus').textContent='草稿僅暫存於本頁'}applyInputMode();setModel(current,glyphIndex);updateSettings();navigate(location.hash.slice(1));new ResizeObserver(resize).observe($('paper'))}
initPracticeTools();
init();

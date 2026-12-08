'use strict';

function stopComparison(){
 $('comparison').hidden=true;
 $('holdCompare').setAttribute('aria-pressed','false');
}
function updatePracticeTools(model,glyph){
 const count=model.glyphs?.length||0;
 const image=model.page||(count?model.src:null);
 $('practiceStrip').hidden=!paired&&!count;
 $('holdCompare').hidden=!paired;
 $('comparison').src=glyph?.src||model.src;
 $('quickGlyphs').hidden=!count;
 $('glyphProgress').textContent=glyph?(glyphIndex+1)+' / '+count+' · '+glyph.name:'整件';
 $('glyphBack').disabled=glyphIndex<=0;
 $('glyphForward').disabled=glyphIndex>=count-1;
 $('glyphForward').title=glyphIndex<0?'從第一字開始':'下一字';
 $('locateSource').hidden=!image;
 $('quickSource').hidden=!image;
 if(image)$('sourceThumb').src=glyph?.src||model.src;
}
function openSource(){
 const model=getModel(),glyph=model.glyphs?.[glyphIndex];
 const url=model.page||model.src;
 const title=model.name+(glyph?' · '+glyph.name:'');
 const region=glyph?.region||model.region;
 $('sourceTitle').textContent=title;
 $('sourceImage').alt=title+'的完整圖版';
 $('sourceImage').src=url;
 $('fullPlate').href=url;
 $('sourceRegion').hidden=!region;
 if(region){
   for(const [i,key] of ['left','top','width','height'].entries())$('sourceRegion').style[key]=(region[i]*100)+'%';
 }
 const caption=[region?'框線標出練習位置。':'整件圖版。',model.detail,glyph?.position];
 if(model.credit)caption.push('練習圖已水平翻成鈐印方向。',model.credit);
 $('sourceCaption').textContent=caption.filter(Boolean).join(' ');
 $('sourceViewer').showModal();
}

function initPracticeTools(){
 $('glyphBack').onclick=()=>selectGlyph(glyphIndex-1);
 $('glyphForward').onclick=()=>selectGlyph(glyphIndex+1);
 $('quickSource').onclick=$('locateSource').onclick=openSource;
 $('closeSource').onclick=()=>$('sourceViewer').close();
 const hold=$('holdCompare');
 function compare(){
   if(!paired)return;
   $('comparison').hidden=false;hold.setAttribute('aria-pressed','true');
 }
 hold.onpointerdown=e=>{
   if(e.button!==0)return;
   hold.setPointerCapture(e.pointerId);compare();
 };
 hold.onpointerup=hold.onpointercancel=hold.onlostpointercapture=hold.onblur=stopComparison;
 hold.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();compare()}};
 hold.onkeyup=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();stopComparison()}};
 hold.oncontextmenu=e=>e.preventDefault();
 // Screen reader activation can produce a click without pointer or keyboard events.
 hold.onclick=e=>{if(e.detail===0)($('comparison').hidden?compare:stopComparison)()};
 window.addEventListener('blur',stopComparison);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stopComparison()});
 initTrialInk();
}

function initTrialInk(){
 const pad=$('trialInk'),context=pad.getContext('2d'),layer=document.createElement('canvas');
 let samples=[],settings=null,pointer=null;
 function draw(){
   if(!settings||!pad.clientWidth||!$('testBrush').open)return;
   const w=pad.clientWidth,h=pad.clientHeight,dpr=Math.min(devicePixelRatio||1,3);
   if(pad.width!==Math.round(w*dpr))pad.width=Math.round(w*dpr);
   if(pad.height!==Math.round(h*dpr))pad.height=Math.round(h*dpr);
   context.clearRect(0,0,pad.width,pad.height);
   const stroke={...settings,points:[]},state={};
   for(const raw of samples){
     const event={...raw,clientX:raw.x*w,clientY:raw.y*h};
     stroke.points.push(BrushInk.sample(event,stroke,state,{left:0,top:0,width:w,height:h},+$('sensitivity').value));
   }
   BrushInk.paint(context,pad.width,pad.height,stroke,layer);
 }
 let frame=0;
 function queueDraw(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw()})}
 function sample(e){
   const r=pad.getBoundingClientRect();
   samples.push({x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,
     timeStamp:e.timeStamp,pointerType:e.pointerType,pressure:e.pressure,tiltX:e.tiltX,tiltY:e.tiltY});
 }
 pad.onpointerdown=e=>{
   if(pointer!==null||e.button!==0||!e.isPrimary||(pencilOnly&&e.pointerType!=='pen'))return;
   e.preventDefault();pad.setPointerCapture(e.pointerId);pointer=e.pointerId;samples=[];
   settings={nib:1,brush,color,width:+$('width').value,density:+$('density').value/100};
   sample(e);queueDraw();
 };
 pad.onpointermove=e=>{
   if(pointer!==e.pointerId)return;
   const events=e.getCoalescedEvents?.();
   for(const event of events?.length?events:[e])sample(event);
   queueDraw();
 };
 pad.onpointerup=pad.onpointercancel=pad.onlostpointercapture=e=>{if(pointer===e.pointerId)pointer=null};
 $('sensitivity').addEventListener('input',queueDraw);
 new ResizeObserver(queueDraw).observe(pad);
}

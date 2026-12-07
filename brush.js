// A stroke owns its colour, density and pressure samples. Legacy strokes use their original round tip.
const BrushInk = (() => {
  const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
  function sample(event, stroke, state, rect, sensitivity) {
    const prev = stroke.points.at(-1);
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const distance = prev ? Math.hypot((x-prev[0])*380, (y-prev[1])*380*rect.height/rect.width) : 0;
    const dt = clamp(event.timeStamp - (state.time ?? event.timeStamp), 1, 120);
    const measured = distance / dt;
    const blend = 1 - Math.exp(-dt/19);
    state.speed = prev ? state.speed + (measured-state.speed)*blend : 0;
    const hasForce = event.pointerType === 'pen' || (event.pointerType === 'touch' && event.pressure > 0 && event.pressure !== 0.5);
    const input = hasForce ? event.pressure : (prev ? 0.18 + 0.72/(1 + state.speed*1.55) : 0.38);
    const exponent = Math.pow(2, (50-sensitivity)/60);
    const force = Math.pow(clamp(input,0,1), exponent);
    const angle = event.tiltX || event.tiltY ? Math.atan2(event.tiltY,event.tiltX) : -0.78;
    const tilt = clamp(Math.hypot(event.tiltX || 0,event.tiltY || 0)/85,0,1);
    state.time = event.timeStamp;
    return [x,y,prev ? prev[2]+(force-prev[2])*Math.max(0.25,blend) : force,clamp(state.speed/2.6,0,1),angle,tilt,(prev?.[6] || 0)+distance];
  }

  function segment(c,w,h,s,i,finished=false) {
    const a=s.points[Math.max(0,i-1)], b=s.points[i];
    const x0=a[0]*w, y0=a[1]*h, dx=b[0]*w-x0, dy=b[1]*h-y0;
    const scale=w/380, size=s.width*scale*[1,.77,.4][s.brush];
    if (!s.nib) {
      const diameter=p=>Math.max(.45,s.width*scale*[1,.78,.36][s.brush]*(.16+.92*p[2]));
      c.strokeStyle=c.fillStyle=s.color;c.lineCap='round';c.lineWidth=(diameter(a)+diameter(b))/2;
      c.beginPath();c.moveTo(x0,y0);c.lineTo(x0+dx,y0+dy);c.stroke();
      c.beginPath();c.arc(x0+dx,y0+dy,diameter(b)/2,0,Math.PI*2);c.fill();
      return;
    }
    const length = Math.hypot(dx,dy);
    const direction = length > .001 ? Math.atan2(dy,dx) : b[4];
    // Closely spaced elliptical impressions retain the edge on turns and blend into a continuous stroke.
    const steps = Math.max(1,Math.ceil(length/Math.max(.55, size*.11)));
    const total=s.points.at(-1)[6],last=s.points.at(-1);
    const taperLength=Math.min(total*.36,s.width*(.48+last[3]*1.4));
    c.fillStyle=s.color;
    for (let k=i?1:0;k<=steps;k++) {
      const t=k/steps, force=a[2]+(b[2]-a[2])*t, speed=a[3]+(b[3]-a[3])*t;
      const travel=a[6]+(b[6]-a[6])*t;
      const entry=.4+.6*Math.min(1,travel/Math.max(1,s.width*.55));
      let taper=1;
      if (finished && total>1.5 && taperLength>0) {
        const end=Math.min(1,Math.max(0,(total-travel)/taperLength));
        taper=.1+.9*Math.sqrt(end);
      }
      const tilt=a[5]+(b[5]-a[5])*t, angle=b[4];
      const radius=Math.max(.32*scale,size*(.10+.85*force)*entry*taper);
      const short=radius*(.77-.22*tilt-.08*s.brush);
      const x=x0+dx*t, y=y0+dy*t;
      c.beginPath();c.ellipse(x,y,radius*(1+.24*tilt),short,angle,0,Math.PI*2);c.fill();
      // A light, fast sweep separates the outer hairs, leaving a narrow paper gap.
      if (speed>.28 && force<.75 && radius>2*scale) {
        const cross=direction+Math.PI/2, norm=Math.hypot(radius*Math.cos(cross-angle),short*Math.sin(cross-angle));
        const offset=norm+radius*(.09+.13*speed), strand=Math.max(.28*scale,radius*.065);
        c.beginPath();c.ellipse(x+Math.cos(cross)*offset,y+Math.sin(cross)*offset,strand*2.4,strand,direction,0,Math.PI*2);c.fill();
      }
    }
  }
  function shape(c,w,h,s,finished=true){for(let i=0;i<s.points.length;i++)segment(c,w,h,s,i,finished)}
  function composite(c,layer,stroke){
    c.save();c.globalAlpha=stroke.density ?? 1;c.drawImage(layer,0,0);c.restore();
  }
  function paint(c,w,h,s,layer){
    if ((s.density ?? 1)===1){shape(c,w,h,s);return}
    if (layer.width!==w || layer.height!==h){layer.width=w;layer.height=h}
    const tmp=layer.getContext('2d');tmp.clearRect(0,0,w,h);
    shape(tmp,w,h,s);composite(c,layer,s);
  }
  // Test only the small area under the nib, using the same marks as the visible ink.
  const hitCanvas=document.createElement('canvas');
  const hitRadius=4;
  hitCanvas.width=hitCanvas.height=hitRadius*2+1;
  const hit=hitCanvas.getContext('2d',{willReadFrequently:true});
  function strokeAt(strokes,w,h,x,y){
    let nearest=-1,best=hitRadius*hitRadius+1;
    for(let index=strokes.length-1;index>=0;index--){
      const s=strokes[index];
      const reach=hitRadius+2+s.width*w/380*1.6;
      let tested=false;
      for(let i=0;i<s.points.length;i++){
        const a=s.points[Math.max(0,i-1)],b=s.points[i];
        if(x<Math.min(a[0],b[0])*w-reach || x>Math.max(a[0],b[0])*w+reach ||
           y<Math.min(a[1],b[1])*h-reach || y>Math.max(a[1],b[1])*h+reach)continue;
        if(!tested){
          hit.resetTransform();hit.clearRect(0,0,hitCanvas.width,hitCanvas.height);
          hit.translate(hitRadius+.5-x,hitRadius+.5-y);tested=true;
        }
        segment(hit,w,h,s,i,true);
      }
      if(!tested)continue;
      const pixels=hit.getImageData(0,0,hitCanvas.width,hitCanvas.height).data;
      for(let i=3;i<pixels.length;i+=4){
        if(!pixels[i])continue;
        const pixel=(i-3)/4;
        const dx=pixel%hitCanvas.width-hitRadius,dy=Math.floor(pixel/hitCanvas.width)-hitRadius;
        const distance=dx*dx+dy*dy;
        if(distance===0)return index;
        if(distance<best){best=distance;nearest=index}
      }
    }
    return nearest;
  }
  return {sample,segment,shape,composite,paint,strokeAt};
})();

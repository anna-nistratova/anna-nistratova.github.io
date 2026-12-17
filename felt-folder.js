// Stationary plush pile and a loose, fluffy silhouette on each menu sticker.
for (const art of document.querySelectorAll('.sticker-art')) {
  const base=art.querySelector('path[fill]');
  if(!base)continue;
  const kind=art.closest('button').dataset.panel;
  const palette={projects:['#fff0f6','#efc4d7','#bc7f9c'],education:['#f3fcff','#d7ecf2','#8fb6c3'],contacts:['#fff5b9','#ffe58c','#c89f38']}[kind];
  const ns='http://www.w3.org/2000/svg';
  let seed=327;
  const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const group=(name,clip)=>{const g=document.createElementNS(ns,'g');g.setAttribute('class',name);g.setAttribute('fill','none');g.setAttribute('stroke-linecap','round');g.setAttribute('pointer-events','none');if(clip)g.setAttribute('clip-path',`url(#paper-cut-${kind})`);return g;};
  // Batch thousands of hairs into a few shared paths rather than DOM nodes.
  const batches=new Map();
  const fibre=(g,d,color,width,opacity)=>{
    const w=(Math.round(width*5)/5).toFixed(1),o=(Math.round(opacity*5)/5).toFixed(1);
    if(!batches.has(g))batches.set(g,new Map());
    const key=[color,w,o].join('|'),map=batches.get(g);
    map.set(key,(map.get(key)||'')+d.replace(/-?\d+\.\d+/g,n=>Number(n).toFixed(2)));
  };
  const flush=g=>{for(const [key,d] of batches.get(g)||[]){
    const [color,w,o]=key.split('|'),path=document.createElementNS(ns,'path');
    path.setAttribute('d',d);path.setAttribute('stroke',color);path.setAttribute('stroke-width',w);path.setAttribute('opacity',o);g.append(path);
  }art.append(g);};
  const fringe=group('felt-fringe',false),total=base.getTotalLength();
  const rim=base.getAttribute('stroke');
  for(let t=0;t<total;t+=.28){
    const p=base.getPointAtLength(t),a=base.getPointAtLength(Math.max(0,t-.2)),b=base.getPointAtLength(Math.min(total,t+.2));
    const dx=b.x-a.x,dy=b.y-a.y,mag=Math.hypot(dx,dy)||1;
    let nx=-dy/mag,ny=dx/mag;
    if(nx*(p.x-120)+ny*(p.y-104)<0){nx=-nx;ny=-ny;}
    const length=3+random()*8,sway=(random()-.5)*6;
    const x=p.x+nx*2,y=p.y+ny*2;
    fibre(fringe,`M${x} ${y}q${nx*length*.7-dy/mag*sway} ${ny*length*.7+dx/mag*sway} ${nx*length-dy/mag*sway*.5} ${ny*length+dx/mag*sway*.5}`,random()>.28?rim:palette[0],.25+random()*.55,.4+random()*.4);
  }
  flush(fringe);
  const nap=group('felt-nap',true);
  for(let i=0;i<7200;i++){
    const x=5+random()*230,y=5+random()*190;
    if(!base.isPointInFill(new DOMPoint(x,y)))continue;
    const length=2.5+random()*6,angle=-1.05+(random()-.5)*2.5;
    const dx=Math.cos(angle)*length,dy=Math.sin(angle)*length;
    fibre(nap,`M${x} ${y}q${dx*.35-.5} ${dy*.6} ${dx} ${dy}`,palette[random()>.28?0:2],.2+random()*.38,.22+random()*.32);
  }
  flush(nap);
}

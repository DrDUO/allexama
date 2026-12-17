/* Isometric box helper: real CSS 3D boxes (top + front + left faces), with flat labels projected over the top face. */
function shade(hex,f){const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;r=Math.round(r*f);g=Math.round(g*f);b=Math.round(b*f);return `rgb(${r},${g},${b})`}
function box(parent,o){
  const b=document.createElement('div');b.className='box';
  b.style.cssText=`left:${o.x}px;top:${o.y}px;width:${o.w}px;height:${o.d}px;transform:translateZ(${o.z||0}px)`;
  const c=o.color,op=o.opacity==null?1:o.opacity;
  const top=document.createElement('div');top.className='top';
  top.style.cssText=`inset:0;transform:translateZ(${o.h}px);background:linear-gradient(135deg,${shade(c,1.18)},${shade(c,.95)});border-radius:${o.r||0}px;opacity:${op};${o.topExtra||''}`;
  const fr=document.createElement('div');
  fr.style.cssText=`left:0;top:${o.d}px;width:${o.w}px;height:${o.h}px;transform-origin:0 0;transform:translateZ(${o.h}px) rotateX(-90deg);background:linear-gradient(${shade(c,.62)},${shade(c,.42)});opacity:${op}`;
  const lf=document.createElement('div');
  lf.style.cssText=`left:${-o.h}px;top:0;width:${o.h}px;height:${o.d}px;transform-origin:100% 0;transform:translateZ(${o.h}px) rotateY(-90deg);background:linear-gradient(90deg,${shade(c,.5)},${shade(c,.7)});opacity:${op}`;
  b.append(lf,fr,top);parent.appendChild(b);
  b._top=top;if(o.label){b._label=o.label;b._sub=o.sub||'';}
  return b;
}
/* put crisp flat labels at the centre of each box's projected top face */
function labels(layer,boxes,extra){
  boxes.forEach(b=>{if(!b._label)return;const r=b._top.getBoundingClientRect();
    const l=document.createElement('div');l.className='lbl';l.style.left=(r.left+r.width/2)+'px';l.style.top=(r.top+r.height/2)+'px';
    l.innerHTML=b._label+(b._sub?`<small>${b._sub}</small>`:'');if(extra)extra(l,b);layer.appendChild(l);});
}
function center(el){const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}

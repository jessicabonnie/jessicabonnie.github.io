/* Educational fixed-point grid; explicit offset/phase rather than chromosome hashing. */
(function () {
  "use strict";
  const M = 1n << 48n;
  function floorDiv(a, b) { const q = a / b; return a < 0n && a % b !== 0n ? q - 1n : q; }
  function grid(rate, offset, phasePercent, length) {
    const inverse = 100 / rate;
    const s0 = Math.floor(inverse), s1 = Math.ceil(inverse);
    const F = BigInt(Math.round((inverse - s0) * Number(M)));
    const P = M * BigInt(phasePercent) / 100n;
    const S = BigInt(F >= M ? s1 : s0);
    const f = F >= M ? 0n : F;
    const points = [];
    // All gaps >= 1, offset < ceil(1/r); this bound covers negative grid indices as well.
    for (let k = -Math.ceil(inverse)-2; k <= length; k++) {
      const x = BigInt(offset) + BigInt(k) * S + floorDiv(P + BigInt(k) * f, M);
      if (x >= BigInt(length)) break;
      if (x >= 0n) points.push(Number(x));
    }
    return points;
  }
  function jaccard(a,b) {
    const union = new Set([...a,...b]);
    return union.size ? [...a].filter(x=>b.has(x)).length / union.size : null;
  }
  if (typeof module !== "undefined" && module.exports) module.exports = {grid,jaccard};
  if (typeof document === "undefined") return;
  const el = id => document.getElementById(id);
  if (!el("stride-demo")) return;
  const rate=el("stride-rate"), offset=el("stride-offset"), phase=el("stride-phase");
  const length=120;
  const A=[[6,37],[48,84],[94,112]], B=[[20,57],[67,99]];
  const member=(x,intervals)=>intervals.some(([start,end])=>x>=start&&x<end);
  const all=Array.from({length},(_,i)=>i);
  const fullA=new Set(all.filter(x=>member(x,A))), fullB=new Set(all.filter(x=>member(x,B)));
  const format=x=>x===null?"Undefined":x.toFixed(3);
  function render() {
    const r=Number(rate.value), inv=100/r;
    offset.max=String(Math.ceil(inv)-1);
    offset.value=String(Math.min(Number(offset.value),Number(offset.max)));
    phase.disabled=Number.isInteger(inv);
    const retained=grid(r,Number(offset.value),Number(phase.value),length), selected=new Set(retained);
    const sa=new Set(retained.filter(x=>fullA.has(x))), sb=new Set(retained.filter(x=>fullB.has(x)));
    el("stride-rate-value").textContent=r+"%";
    el("stride-offset-value").textContent=offset.value;
    el("stride-phase-value").textContent=phase.disabled?"Not used for integral strides":(Number(phase.value)/100).toFixed(2);
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("viewBox","0 0 640 225"); svg.setAttribute("role","img");
    svg.setAttribute("aria-label","Grid of 120 positions in three rows. Retained positions are marked above both interval sets; filled colored cells indicate retained interval positions.");
    const add=(tag,attrs,txt)=>{const e=document.createElementNS(svg.namespaceURI,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,String(v)));if(txt!==undefined)e.textContent=txt;svg.append(e);};
    for(let row=0;row<3;row++){
      const y=12+row*71;
      for(const [label,dy] of [["Grid",12],["A",30],["B",48]]) add("text",{x:0,y:y+dy,fill:"currentColor","font-size":12},label);
      for(let i=0;i<40;i++){
        const x=row*40+i, px=46+i*14.6, keep=selected.has(x);
        if(i%10===0)add("text",{x:px,y:y-2,fill:"currentColor","font-size":10},x);
        add("rect",{x:px,y:y+2,width:11,height:11,rx:2,fill:keep?"currentColor":"#a4a4a4",opacity:keep?1:.18});
        for(const [set,dy,color] of [[fullA,20,"#0072B2"],[fullB,38,"#B86D00"]]){
          if(set.has(x))add("rect",{x:px,y:y+dy,width:11,height:12,rx:1,fill:keep?color:"none",stroke:color,"stroke-width":1.1,opacity:keep?1:.55});
        }
      }
    }
    el("stride-plot").replaceChildren(svg);
    const stats=[["Mean stride",inv.toFixed(2)],["Grid retained",retained.length+"/"+length],["Exact Jaccard",format(jaccard(fullA,fullB))],["Sampled Jaccard",format(jaccard(sa,sb))],["A retained",sa.size+"/"+fullA.size],["B retained",sb.size+"/"+fullB.size]];
    el("stride-stats").replaceChildren(...stats.map(([label,value])=>{const box=document.createElement("div"),l=document.createElement("span"),v=document.createElement("strong");l.textContent=label;v.textContent=value;box.append(l,v);return box;}));
    const gaps={};retained.slice(1).forEach((x,i)=>{const g=x-retained[i];gaps[g]=(gaps[g]||0)+1;});
    el("stride-gaps").textContent="Observed grid gaps: "+(Object.entries(gaps).map(([g,n])=>g+" bp × "+n).join("; ")||"none")+" · Outlined cells = covered but not retained.";
  }
  [rate,offset,phase].forEach(input=>input.addEventListener("input",render));
  el("stride-reset").addEventListener("click",()=>{rate.value=37;offset.value=0;phase.value=25;render();});
  render();
}());

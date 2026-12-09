/* Exact educational delta calculation; no sketches, no cross-sequence k-mers. */
(function(){
"use strict";
const complements={A:"T",T:"A",C:"G",G:"C"};
function rc(s){return [...s].reverse().map(c=>complements[c]).join("");}
function parse(s){
  const seqs=s.trim().split(/\r?\n/).map(v=>v.trim().toUpperCase()).filter(Boolean);
  if(!seqs.length||seqs.length>8||seqs.some(v=>v.length>200||!/^[ACGT]+$/.test(v)))throw new Error("Enter 1–8 nonempty DNA sequences, each 1–200 letters using only A, C, G and T.");
  return seqs;
}
function kmers(s,k,canonical=true){
  const out=new Set();
  for(let i=0;i+k<=s.length;i++){const word=s.slice(i,i+k);if(canonical){const other=rc(word);out.add(word<other?word:other);}else out.add(word);}
  return out;
}
function maximum(counts){
  let bestN=0,bestK=1,ties=[];
  for(let i=0;i<counts.length;i++){
    const k=i+1,n=counts[i],cmp=n*bestK-bestN*k;
    if(cmp>0){bestN=n;bestK=k;ties=[k];}
    else if(cmp===0)ties.push(k);
  }
  return {delta:bestN/bestK,ks:ties};
}
function analyze(seqs,canonical=true,inspect=3){
  const maxK=Math.max(...seqs.map(s=>s.length));
  const unions=Array.from({length:maxK},()=>new Set()),growth=[];
  for(const seq of seqs){
    for(let k=1;k<=seq.length;k++)for(const word of kmers(seq,k,canonical))unions[k-1].add(word);
    const counts=unions.map(s=>s.size),prev=growth.at(-1)?.delta??0;
    const m=maximum(counts);
    growth.push({...m,newDelta:m.delta-prev,count:counts[inspect-1]||0});
  }
  const counts=unions.map(s=>s.size);
  return {counts,growth,...maximum(counts),words:[...(unions[inspect-1]||[])].sort()};
}
if(typeof module!=="undefined"&&module.exports)module.exports={parse,kmers,maximum,analyze};
if(typeof document==="undefined")return;
const el=id=>document.getElementById(id);
if(!el("delta-demo"))return;
const input=el("delta-sequences"),canonical=el("delta-canonical"),slider=el("delta-k");
const presets={related:"ACGTACGTACGTACGT\nACGTACGTTCGTACGT\nACGTACGTACGTACGT\nTTGCAACTGGCATGCA",repeats:"AAAAAAAAAAAAAAAA\nAAAAAAAAAAAAAAAA\nATATATATATATATAT\nACACACACACACACAC",different:"ACGCTATGGCTAGTCA\nTTAGCCGATATCCGGA\nGATCCTAGACGGTTAC\nCGGTACATGGCATCTA"};
const fmt=n=>Number(n).toFixed(3).replace(/\.?0+$/,"");
const node=(tag,txt)=>{const e=document.createElement(tag);if(txt!==undefined)e.textContent=txt;return e;};
function table(id,headers,rows){
  const t=node("table"),head=node("thead"),tr=node("tr");
  headers.forEach(v=>{const th=node("th",v);th.scope="col";tr.append(th);});head.append(tr);t.append(head);
  const body=node("tbody");rows.forEach(row=>{const r=node("tr");row.forEach(v=>r.append(node("td",String(v))));body.append(r);});t.append(body);el(id).replaceChildren(t);
}
function chart(id,values,xLabel,yLabel,selected,best){
  const ns="http://www.w3.org/2000/svg",svg=document.createElementNS(ns,"svg"),W=600,H=240,L=49,R=20,T=18,B=43;
  svg.setAttribute("viewBox","0 0 600 240");svg.setAttribute("role","img");svg.setAttribute("aria-label",yLabel+" versus "+xLabel+"; exact values in the accompanying table.");
  const add=(tag,attrs,txt)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(txt!==undefined)e.textContent=txt;svg.append(e);return e;};
  const max=Math.max(1,...values),x=i=>L+(values.length===1?(W-L-R)/2:i*(W-L-R)/(values.length-1)),y=v=>H-B-(H-T-B)*v/max;
  for(let i=0;i<=4;i++){const v=max*i/4,yy=y(v);add("line",{x1:L,x2:W-R,y1:yy,y2:yy,stroke:"currentColor",opacity:.15});add("text",{x:L-6,y:yy+4,"text-anchor":"end","font-size":11,fill:"currentColor"},fmt(v));}
  const ticks=[...new Set(Array.from({length:Math.min(6,values.length)},(_,i)=>Math.round(i*(values.length-1)/Math.max(1,Math.min(6,values.length)-1))))];
  ticks.forEach(i=>add("text",{x:x(i),y:H-B+17,"text-anchor":"middle","font-size":11,fill:"currentColor"},i+1));
  add("text",{x:(L+W-R)/2,y:H-7,"text-anchor":"middle","font-size":12,fill:"currentColor"},xLabel);
  if(selected!==null)add("line",{x1:x(selected),x2:x(selected),y1:T,y2:H-B,stroke:"currentColor","stroke-dasharray":"4 4",opacity:.7});
  add("polyline",{points:values.map((v,i)=>x(i)+","+y(v)).join(" "),fill:"none",stroke:"#0072B2","stroke-width":2.5,"stroke-linejoin":"round"});
  if(values.length<=24)values.forEach((v,i)=>add("circle",{cx:x(i),cy:y(v),r:3,fill:"#0072B2"}));
  if(best!==null)add("circle",{cx:x(best),cy:y(values[best]),r:5,fill:"#B86D00",stroke:"currentColor","stroke-width":1});
  el(id).replaceChildren(svg);
}
function render(){
  let seqs;
  try{seqs=parse(input.value);el("delta-error").textContent="";}catch(e){
    el("delta-error").textContent=e.message;["delta-stats","delta-curve","delta-counts","delta-growth","delta-growth-table","delta-words"].forEach(id=>el(id).replaceChildren());return;
  }
  const max=Math.max(...seqs.map(s=>s.length));slider.max=max;slider.value=Math.min(Number(slider.value),max);const k=Number(slider.value);el("delta-k-value").textContent=k;
  const result=analyze(seqs,canonical.checked,k),count=result.counts[k-1],stats=[["Distinct "+k+"-mers",count],["Dₖ / k",fmt(count/k)],["δ (maximum)",fmt(result.delta)],["Maximizing k",result.ks.join(", ")]];
  el("delta-stats").replaceChildren(...stats.map(([l,v])=>{const d=node("div");d.append(node("span",l),node("strong",String(v)));return d;}));
  chart("delta-curve",result.counts.map((n,i)=>n/(i+1)),"k-mer length","Distinct k-mers / k",k-1,result.ks[0]-1);
  table("delta-counts",["k","Distinct k-mers","Dₖ / k"],result.counts.map((n,i)=>[i+1,n,fmt(n/(i+1))]));
  chart("delta-growth",result.growth.map(g=>g.delta),"Sequences in collection","Cumulative δ",null,null);
  table("delta-growth-table",["Added sequence","Cumulative δ","Δδ","Maximizing k","Distinct "+k+"-mers"],result.growth.map((g,i)=>[i+1,fmt(g.delta),fmt(g.newDelta),g.ks.join(", "),g.count]));
  el("delta-words").textContent=result.words.join(" · ")||"No k-mers.";
}
let timer;input.addEventListener("input",()=>{clearTimeout(timer);timer=setTimeout(render,160);});canonical.addEventListener("change",render);slider.addEventListener("input",render);
document.querySelectorAll("[data-preset]").forEach(b=>b.addEventListener("click",()=>{input.value=presets[b.dataset.preset];render();}));
render();
}());

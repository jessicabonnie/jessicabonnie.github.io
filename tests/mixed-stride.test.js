const assert = require("node:assert/strict");
const {grid,jaccard}=require("../assets/js/mixed-stride.js");
for(let r=5;r<=100;r++){
  for(let o=0;o<Math.ceil(100/r);o++){
    for(const p of [0,25,99]){
      const pts=grid(r,o,p,120);
      assert(pts.every(x=>x>=0&&x<120));
      assert(Math.abs(pts.length-120*r/100)<=1.0000001);
      assert(pts.slice(1).every((x,i)=>[Math.floor(100/r),Math.ceil(100/r)].includes(x-pts[i])));
      if(Number.isInteger(100/r)) assert(pts.every(x=>x%(100/r)===o));
    }
  }
}
assert.deepEqual(grid(100,0,25,5),[0,1,2,3,4]);
assert.deepEqual(grid(50,1,99,8),[1,3,5,7]);
assert.equal(jaccard(new Set([1,2]),new Set([2,3])),1/3);
assert.equal(jaccard(new Set(),new Set()),null);
console.log("Fixed-point grid and Jaccard checks passed.");

const assert=require("node:assert/strict");
const {parse,kmers,maximum,analyze}=require("../assets/js/delta-demo.js");
assert.deepEqual(parse("acgt\n\nTT"),["ACGT","TT"]);
assert.throws(()=>parse("ACNG"));assert.throws(()=>parse("A".repeat(201)));assert.throws(()=>parse(""));
assert.deepEqual([...kmers("ACGT",2,false)],["AC","CG","GT"]);
assert.deepEqual([...kmers("ACGT",2,true)],["AC","CG"]);
assert.deepEqual(analyze(["AAAA"],false,2).counts,[1,1,1,1]);
assert.deepEqual(analyze(["A","C"],false,2).counts,[2]);
assert.deepEqual(analyze(["AC","GT"],true,2).counts,[2,1]);
assert.equal(analyze(["ACGT","ACGT"],true,2).growth[1].newDelta,0);
assert.deepEqual(maximum([1,2,3]).ks,[1,2,3]);
assert.equal(maximum([2,6,3]).delta,3);
for(const canonical of [true,false]){
  const seqs=["ACGTACGT","TTTTGGCC","ACGTACGT","AACCTTGG"];
  const a=analyze(seqs,canonical,3);
  assert(a.growth.every(g=>g.newDelta>=-1e-12));
  assert.equal(a.growth[2].newDelta,0);
  assert.equal(a.delta,analyze([...seqs].reverse(),canonical,3).delta);
  assert.equal(a.delta,Math.max(...a.counts.map((n,i)=>n/(i+1))));
  assert.equal(a.words.length,a.counts[2]);
}
console.log("Exact k-mer, canonicalization, delta and cumulative growth checks passed.");

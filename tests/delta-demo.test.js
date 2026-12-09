const assert=require("node:assert/strict");
const {parse,kmers,maximum,analyze,comparePair}=require("../assets/js/delta-demo.js");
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

for(const canonical of [true,false]){
  const identical=comparePair("ACGTACGT","ACGTACGT",canonical);
  assert.equal(identical.kij,1);assert(identical.rows.every(r=>r.j===1));
  const disjoint=comparePair("AAAA","CCCC",canonical);
  assert.equal(disjoint.kij,0);assert(disjoint.rows.every(r=>r.j===0));
  const p=comparePair("ACGTACGT","ACGTT",canonical);
  assert.equal(p.kij,comparePair("ACGTT","ACGTACGT",canonical).kij);
  assert.equal(p.rows.at(-1).j,0);
  assert(p.rows.every(r=>r.intersection===r.a+r.b-r.union));
  assert(p.kij>=-1e-12&&p.kij<=1+1e-12);
  assert.equal(p.dA.delta,analyze(["ACGTACGT"],canonical).delta);
  assert.equal(p.dU.delta,analyze(["ACGTACGT","ACGTT"],canonical).delta);
}
assert.equal(comparePair("AC","GT",true).kij,1);
console.log("KIJ equation, canonicalization, identity, symmetry and unequal-length checks passed.");

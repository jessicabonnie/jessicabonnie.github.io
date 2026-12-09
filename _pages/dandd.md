---
title: "DandD: sequence diversity and growth"
permalink: /research/dandd/
description: "Explore distinct k-mers, the delta sequence complexity measure, and cumulative sequence growth."
author_profile: true
---

[All research projects](/#research) · [Interactive Methods](/methods/)

When we add a genome to a collection, how much sequence diversity is genuinely new? Counting the distinct subsequences of length k (k-mers) gives one perspective, but the result can depend strongly on the choice of k.

DandD uses the sequence complexity measure δ (delta), defined as the maximum of the distinct k-mer count divided by k across k-mer lengths. It uses genomic sketches to estimate counts efficiently at genomic scale and also supports exact counting with KMC. The progressive analysis measures δ as genomes are added to a collection, allowing us to investigate sequence growth.

[Publication (iScience, 2024)](https://doi.org/10.1016/j.isci.2024.109054) · [DandD source code](https://github.com/jessicabonnie/dandd)

## Explore sequence complexity and growth

<link rel="stylesheet" href="{{ '/assets/css/delta-demo.css' | relative_url }}">
<section id="delta-demo" class="project-card delta-demo" aria-labelledby="delta-demo-title">
  <h3 id="delta-demo-title">From k-mers to δ</h3>
  <p class="delta-note">Edit the short synthetic DNA sequences below, one sequence per line. Add or reorder sequences to explore how the cumulative union changes. No biological samples or genome assemblies are used.</p>
  <label for="delta-sequences">Sequences (A, C, G, T; up to 8 lines, 200 bases each)</label>
  <textarea id="delta-sequences" rows="5" maxlength="1608" spellcheck="false">ACGTACGTACGTACGT
ACGTACGTTCGTACGT
ACGTACGTACGTACGT
TTGCAACTGGCATGCA</textarea>
  <div class="delta-presets">
    <button type="button" data-preset="related">Related sequences</button>
    <button type="button" data-preset="repeats">Repetitive sequences</button>
    <button type="button" data-preset="different">Distinct sequences</button>
  </div>
  <label class="delta-check"><input id="delta-canonical" type="checkbox" checked> Canonical k-mers (reverse complements count as one)</label>
  <label for="delta-k">Inspect k-mer length: <output id="delta-k-value">3</output></label>
  <input id="delta-k" type="range" min="1" max="16" value="3" step="1">
  <p id="delta-error" role="status"></p>
  <div id="delta-stats" class="delta-stats" aria-live="polite"></div>
  <h4>Distinct k-mers divided by k</h4>
  <p class="delta-note">The maximum across all possible lengths gives δ. The dashed guide marks the k selected above; the filled marker identifies one maximizing k.</p>
  <div id="delta-curve"></div>
  <details><summary>Exact k-mer counts by length</summary><div id="delta-counts" class="delta-table"></div></details>
  <h4>How the collection grows</h4>
  <p class="delta-note">Each step adds one whole sequence, in input order. δ is recalculated across all lengths for each cumulative union.</p>
  <div id="delta-growth"></div>
  <div id="delta-growth-table" class="delta-table"></div>
  <details><summary>Distinct k-mers at the selected length</summary><p id="delta-words" class="delta-words"></p></details>
  <noscript><p>Enable JavaScript to run the explorer. The definition and research links remain available below.</p></noscript>
</section>
<script defer src="{{ '/assets/js/delta-demo.js' | relative_url }}"></script>

## What is being calculated?

Let D<sub>k</sub> be the number of distinct k-mers in the collection, counting each k-mer only once. The measure is

**δ = max<sub>k ≥ 1</sub> D<sub>k</sub> / k.**

The demo computes exact sets of k-mers separately within each input sequence, then unions them. It never creates k-mers spanning sequence boundaries. The maximum is taken over all feasible k, not just the k chosen for inspection. Ties are possible; the display reports all maximizing lengths.

Canonicalization is enabled by default, consistent with the DandD software's default: a k-mer and its reverse complement are represented by the same canonical string. Turn it off to compare orientation-sensitive counts.

Adding an identical sequence cannot change the distinct k-mer sets or δ. Adding a different sequence may introduce new k-mers, but the increase in δ is not itself a count of new bases or variants. The maximizing k may change as the collection grows.

This is an educational exact-count implementation of the statistic, not DandD running in the browser. DandD uses Dashing for estimated counts and KMC for its optional exact mode; the toy explorer performs neither sketching nor DandD's search procedure.

## k-independent Jaccard (KIJ)

A conventional k-mer Jaccard similarity requires a fixed k. DandD proposes an alternative that uses δ for each sequence and their union, without requiring the same maximizing k for all three. Compare the two measures below.

<section id="kij-demo" class="project-card delta-demo" aria-labelledby="kij-demo-title">
  <h3 id="kij-demo-title">Sequence similarity across k</h3>
  <p class="delta-note">Edit two synthetic DNA sequences (1–200 bases each). The default pair differs at one position.</p>
  <label for="kij-a">Sequence A</label>
  <textarea id="kij-a" rows="2" maxlength="200" spellcheck="false">ACGCTATGGCTAGTCAACGTACGT</textarea>
  <label for="kij-b">Sequence B</label>
  <textarea id="kij-b" rows="2" maxlength="200" spellcheck="false">ACGCTATGGATAGTCAACGTACGT</textarea>
  <div class="delta-presets">
    <button type="button" id="kij-identical">Make identical</button>
    <button type="button" id="kij-mutation">One substitution</button>
    <button type="button" id="kij-disjoint">Different sequences</button>
  </div>
  <label class="delta-check"><input id="kij-canonical" type="checkbox" checked> Canonical k-mers</label>
  <label for="kij-k">Inspect fixed k: <output id="kij-k-value">5</output></label>
  <input id="kij-k" type="range" min="1" max="24" value="5" step="1">
  <p id="kij-error" role="status"></p>
  <div id="kij-stats" class="delta-stats" aria-live="polite"></div>
  <h4>Fixed-k Jaccard versus KIJ</h4>
  <p class="delta-note">Blue: ordinary Jaccard as k varies. Orange dashed line: KIJ, independent of the inspection slider. The vertical guide marks the selected k.</p>
  <div id="kij-curve"></div>
  <h4>Three independent δ calculations</h4>
  <div id="kij-deltas" class="delta-table"></div>
  <p id="kij-formula" class="delta-note"></p>
  <details><summary>Exact k-mer set counts by length</summary><div id="kij-counts" class="delta-table"></div></details>
  <noscript><p>Enable JavaScript to explore the similarity calculation.</p></noscript>
</section>

For fixed k, Jaccard is the size of the intersection of the distinct k-mer sets divided by the size of their union. KIJ replaces the three cardinalities in the inclusion–exclusion expression with δ:

**KIJ(A,B) = [δ(A) + δ(B) − δ(A ∪ B)] / δ(A ∪ B).**

This is Equation 5 in the [published paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC10867639/). It is not the maximum or average of the fixed-k Jaccards, and the numerator is not a literal count of shared k-mers. The demo computes exact δ values, potentially at different maximizing lengths. It does not run Dashing, KMC, or the production search algorithm.

## Source and reproducibility

- Bonnie, J. K., Ahmed, O. Y., and Langmead, B. (2024). [DandD: efficient measurement of sequence growth and similarity](https://doi.org/10.1016/j.isci.2024.109054). *iScience*, 27(3), 109054.
- [DandD documentation](https://github.com/jessicabonnie/dandd/blob/9355fa0d4a5971dc6003b1d4f6528e9d17c2f4a8/README.md)
- [DandD count normalization implementation](https://github.com/jessicabonnie/dandd/blob/9355fa0d4a5971dc6003b1d4f6528e9d17c2f4a8/dandd/sketch_classes.py)

The browser explorer was developed as an AI-assisted educational addition to this portfolio. Inputs are processed locally, with no server-side computation or upload.

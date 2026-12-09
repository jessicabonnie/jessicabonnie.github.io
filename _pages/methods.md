---
title: "Interactive Methods"
permalink: /methods/
description: "Explore computational genomics methods through interactive, reproducible browser demonstrations."
author_profile: true
---

Explore the computational ideas behind my research. These small educational demonstrations run entirely in your browser, using synthetic examples rather than donor data. They complement the research software, rather than replace it.

<section class="project-card" aria-labelledby="method-delta">
  <h3 id="method-delta">Sequence complexity and growth: δ</h3>
  <p>Change DNA sequences and k-mer lengths, explore distinct k-mer counts, and see how the δ measure changes as sequences are added.</p>
  <ul class="project-card__tags" aria-label="Methods"><li>k-mers</li><li>Sequence diversity</li><li>Pangenome growth</li></ul>
  <div class="project-card__links"><a href="{{ '/research/dandd/#delta-demo' | relative_url }}">Explore δ</a></div>
</section>

<section class="project-card" aria-labelledby="method-kij">
  <h3 id="method-kij">k-independent Jaccard (KIJ)</h3>
  <p>Compare fixed-k sequence similarity with a δ-based alternative. Explore how the three maximizing lengths can differ and why KIJ does not depend on a preselected k.</p>
  <ul class="project-card__tags" aria-label="Methods"><li>Sequence similarity</li><li>Jaccard</li><li>δ</li></ul>
  <div class="project-card__links"><a href="{{ '/research/dandd/#kij-demo' | relative_url }}">Explore KIJ</a></div>
</section>

<section class="project-card" aria-labelledby="method-stride">
  <h3 id="method-stride">Mixed-stride genomic subsampling</h3>
  <p>Adjust a chromosome-anchored sampling grid and compare exact and sampled interval overlap for two synthetic datasets.</p>
  <ul class="project-card__tags" aria-label="Methods"><li>Fixed-point arithmetic</li><li>BED intervals</li><li>Jaccard similarity</li></ul>
  <div class="project-card__links"><a href="{{ '/research/hammock/#stride-demo' | relative_url }}">Explore mixed-stride sampling</a></div>
</section>

Each demonstration explains its assumptions and links to the original research implementation. More methods will be added as the collection grows.

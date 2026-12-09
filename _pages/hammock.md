---
title: "hammock: genomic interval similarity"
permalink: /research/hammock/
description: "Explore mixed-stride subsampling for genomic intervals with an interactive browser-based demonstration."
author_profile: true
---

[← All research projects](/#research)

Genomic interval datasets describe regions of a genome, such as regions of open chromatin or protein binding. Comparing them across large collections can be expensive if every covered position must be processed.

[hammock](https://github.com/jessicabonnie/hammock) uses compact sketches to compare genomic intervals and sequences. For position-based interval sketching, subsampling reduces the number of positions that need to be hashed. A chromosome-anchored grid ensures that the same coordinate is retained consistently across datasets.

## Explore mixed-stride subsampling

When the desired sampling rate is not the reciprocal of an integer, mixed-stride v2 alternates between two adjacent integer gap lengths to approximate the desired mean stride. Change the sampling rate, grid offset, or phase below. Both synthetic datasets use the **same grid**, so their overlapping positions are treated consistently.

<link rel="stylesheet" href="{{ '/assets/css/mixed-stride.css' | relative_url }}">
<section id="stride-demo" class="project-card stride-demo" aria-labelledby="stride-demo-title">
  <h3 id="stride-demo-title">One chromosome, two interval sets</h3>
  <p class="stride-note">Synthetic coordinates 0–119; BED-style half-open intervals. Blue indicates set A, orange indicates set B, and filled cells are retained positions.</p>
  <div class="stride-controls">
    <label for="stride-rate">Requested sampling rate: <output id="stride-rate-value">37%</output></label>
    <input id="stride-rate" type="range" min="5" max="100" value="37" step="1">
    <label for="stride-offset">Grid offset: <output id="stride-offset-value">0</output></label>
    <input id="stride-offset" type="range" min="0" max="2" value="0" step="1">
    <label for="stride-phase">Fractional phase: <output id="stride-phase-value">0.25</output></label>
    <input id="stride-phase" type="range" min="0" max="99" value="25" step="1">
    <button id="stride-reset" type="button">Reset controls</button>
  </div>
  <div id="stride-plot"></div>
  <div id="stride-stats" class="stride-stats" aria-live="polite"></div>
  <p id="stride-gaps" class="stride-note"></p>
  <noscript><p>Enable JavaScript to run the demonstration. The algorithm description and source code remain available below.</p></noscript>
</section>
<script defer src="{{ '/assets/js/mixed-stride.js' | relative_url }}"></script>

## What the example computes

For a sampling rate r, the mean stride is 1/r. For a nonintegral reciprocal, the grid uses the floor and ceiling of the mean stride as its possible gaps. The fractional increment is quantized on a 2^48 fixed-point scale; an integer accumulator determines the retained coordinates. The same grid is applied to both interval sets rather than restarting at each interval boundary.

At integral reciprocal rates the production implementation preserves its original regular grid. In this demonstration, the user controls the offset and fractional phase rather than deriving them from chromosome hashes. The demo uses the fixed-point coordinate rule on a small synthetic chromosome; it does not execute hammock itself or estimate HyperLogLog cardinalities. The sampled Jaccard shown above is computed directly from retained coordinates, and can differ from the exact full-coordinate Jaccard. A zero-sized sampled union has undefined Jaccard.

## Code and reproducibility

- [hammock source code and usage](https://github.com/jessicabonnie/hammock)
- [Mixed-stride C++ implementation](https://github.com/jessicabonnie/hammock/blob/6f9c25044c4958b32742a7d0167f619d972bf757/cpp/src/stride.cpp)

This demonstration runs locally in your browser, uses no uploaded data, and requires no server-side computation.

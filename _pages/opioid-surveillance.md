---
layout: single
title: "Opioid surveillance and public health analytics"
permalink: /projects/opioid-surveillance/
author_profile: true
description: "An exploratory public-health decision-support prototype developed at the 2017 Virginia Governor's Opioid Addiction Crisis Datathon."
---

**2017 Virginia Governor’s Opioid Addiction Crisis Datathon · Booz Allen Hamilton**

I led a six-person team developing a prototype for exploring how Virginia communities experienced the opioid epidemic and how their socioeconomic characteristics differed. The two-day project brought together public health, census, and criminal justice data to inform local decision-making.

[Source code and reproducible example](https://github.com/jessicabonnie/va-datathon-2017) · [Published conference abstract and original dashboard illustrations](https://pmc.ncbi.nlm.nih.gov/articles/PMC6088084/)

## Approach

We integrated data at the county level using FIPS codes and created two complementary tools: an interactive geographic strategy map and exploratory dashboards. The strategy map used standardized, user-selected features and Ward-linkage agglomerative clustering to group similar communities. Python and Flask provided the clustering backend, R Shiny and Leaflet provided the map interface, and Elasticsearch and Kibana supported exploration of other public health and criminal justice indicators.

The 2018 conference abstract describes greater socioeconomic heterogeneity among eastern Virginia localities than western ones under one five-cluster configuration. The prototype was designed for exploration, not as a validated predictive risk model or a deployed surveillance system.

## My contribution and original deliverables

I led the six-person team and contributed to the strategy-map software, including [interface controls](https://github.com/engineerchange/va-datathon-2017/commit/f8698a6a28b2ff3e65dade6aa8006a1bad138b55) and [feature-selection refinements](https://github.com/engineerchange/va-datathon-2017/commit/46b5331c4ed9d38b695287af19aa04145f13cfb8). The published abstract acknowledges my leadership. The work was a collaboration with Catherine Ordun, Jung Byun, Daewoo Chong, Richard Latham, and Joshua Wei.

[View the original strategy-map and Kibana dashboard illustrations in our 2018 conference abstract](https://pmc.ncbi.nlm.nih.gov/articles/PMC6088084/). The original source code and historical implementation are preserved in the [team repository](https://github.com/engineerchange/va-datathon-2017).

Locality-level data cannot establish individual behavior. The original prototype should not be treated as a validated basis for allocating treatment resources or directing law enforcement; reporting, healthcare access, population size, and uncertainty all matter.

## Retrospective exploration — December 2026

An AI coding agent generated the following reimplementation, exploratory analysis, and visualization under my direction. They are distinct from our original team deliverables and published results. The code has passed computational regression checks and desktop/mobile browser tests. The default clustering agrees with scikit-learn, while some single-feature configurations are sensitive to ties. These checks do not establish scientific or policy validity; my independent review of the new analysis remains pending.

**[Open the exploratory socioeconomic strategy map]({{ '/projects/opioid-strategy-map/' | relative_url }})** — change the socioeconomic indicators and number of groups. The map bundles 2017 Census boundaries for all 133 localities and can be used without external network requests after the page loads. A locality list and cluster summaries are available if geometry rendering fails.

![Five illustrative clusters of Virginia localities showing counts and mean poverty, household disability, and SNAP participation.]({{ '/images/opioid-socioeconomic-clusters.svg' | relative_url }})

The example uses 133 archived Virginia localities, grouped by standardized socioeconomic features. The default three variables and five clusters are illustrative, not optimized. Correlations and feature selection influence the partitions. Means are unweighted across localities; cluster colors are not risk categories.

A retrospective data audit identified a probable mislabeled poverty variable and duplicate socioeconomic columns. The demonstration uses explicitly selected fields and does not include the problematic aliases. The archived emergency department opioid overdose values match 2015 source records, but outcome comparisons have been removed from the demo pending confirmation of the exact export definitions.

[Data and methods audit, including feature sensitivity and provenance](https://github.com/jessicabonnie/va-datathon-2017/blob/master/portfolio/AUDIT.md) · [Reproducible figure script](https://github.com/jessicabonnie/va-datathon-2017/blob/master/portfolio/reproduce_clusters.py)

## Publication

Ordun, C., **Bonnie, J.**, Byun, J., Chong, D., Latham, R., and Wei, J. (2018). [Developing a Prototype Opioid Surveillance System at a 2-Day Virginia Hackathon](https://pmc.ncbi.nlm.nih.gov/articles/PMC6088084/). *Online Journal of Public Health Informatics*, 10(1), e6. Conference abstract.

[Return to homepage]({{ '/' | relative_url }})

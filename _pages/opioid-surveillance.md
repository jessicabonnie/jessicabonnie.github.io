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

## Exploring the archived data

**[Launch the interactive strategy map]({{ '/projects/opioid-strategy-map/' | relative_url }})** — select socioeconomic features, change the number of clusters, and explore individual Virginia localities. The demonstration performs clustering in your browser. Geographic boundaries come from the 2017 U.S. Census cartographic dataset via U.S. Atlas; a network connection is needed for the map, but the locality list and cluster summaries work without it.

![Five clusters of Virginia localities, showing counts, mean poverty, disability, SNAP participation, and a separate emergency department opioid overdose measure.]({{ '/images/opioid-socioeconomic-clusters.svg' | relative_url }})

This AI-assisted retrospective example, prepared in December 2026, uses the archived datathon dataset. It groups 133 Virginia counties and independent cities by three socioeconomic indicators: poverty, household disability, and SNAP participation. The emergency department opioid overdose measure is shown separately and was not used to form the clusters. Values are unweighted locality averages, and the overdose measure remains in historical source units.

The example illustrates how communities with different socioeconomic profiles can be compared. It does not reproduce the exact published configuration, establish causality, or describe present-day Virginia. The overdose measure's denominator has not been independently verified.

[Analysis script](https://github.com/jessicabonnie/va-datathon-2017/blob/master/portfolio/reproduce_clusters.py) · [Original clustering implementation](https://github.com/engineerchange/va-datathon-2017/blob/main/shiny/python/cluster.py)

## My contribution and team

I led the team and contributed to the strategy-map software, including feature selection and interface refinements. The original publication acknowledges my leadership. The work was a collaboration with Catherine Ordun, Jung Byun, Daewoo Chong, Richard Latham, and Joshua Wei.

## Publication

Ordun, C., **Bonnie, J.**, Byun, J., Chong, D., Latham, R., and Wei, J. (2018). [Developing a Prototype Opioid Surveillance System at a 2-Day Virginia Hackathon](https://pmc.ncbi.nlm.nih.gov/articles/PMC6088084/). *Online Journal of Public Health Informatics*, 10(1), e6. Conference abstract.

[Return to homepage]({{ '/' | relative_url }})

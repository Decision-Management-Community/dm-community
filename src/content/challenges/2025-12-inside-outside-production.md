---
title: Inside/Outside Production
date: 2025-12-01
tags: [optimization, business-rules]
solutions:
  - title: OPL/CPLEX
    author: Alex Fleischer
    affiliation: IBM
    url: "/resources/articles/2025-12-01-inside-outside-production-opl-cplex/"
  - title: cDMN
    author: Simon Vandevelde
    affiliation: KU Leuven
    url: https://cdmn.readthedocs.io/en/latest/Examples/inside_outside_problem.html
  - title: OpenRules Decision Playground
    author: Jacob Feldman
    affiliation: OpenRules
    url: https://openrulesdecisionmanager.com/decision-playground-inside-outside-production/
  - title: OpenRules AI Agent
    author: Jacob Feldman
    affiliation: OpenRules
    url: https://openrulesdecisionmanager.com/ai-agent-inside-outside-production/
---

Help a manufacturer decide, for each demanded product, how much to produce internally versus source from outside suppliers. Both options carry their own cost, and each unit made internally consumes a given amount of limited internal resource capacity. The goal is to minimize total production cost while meeting demand exactly, or within a given tolerance.

The manufacturer also wants to weigh production decisions against longer-term resource availability and uncertain future demand, rather than optimizing purely for the current period.

Here is an example of input data with products, resources, and capacity requirements:

![Product demand and inside and outside costs, resource capacities, and required capacity by product and resource](/images/inside-outside-production-input-data.png)

Send your solutions to [DecisionManagementCommunity@gmail.com](mailto:DecisionManagementCommunity@gmail.com), or [open a pull request](https://github.com/Decision-Management-Community/dm-community/blob/main/CONTRIBUTING.md) to add yours here.

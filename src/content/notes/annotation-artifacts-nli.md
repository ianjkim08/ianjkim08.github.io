---
title: Annotation Artifacts in Natural Language Inference Data
authors: Gururangan, Swayamdipta, Levy, Schwartz, Bowman, Smith
year: 2018
venue: NAACL 2018
url: https://arxiv.org/abs/1803.02324
tags: [nlp, benchmarks]
summary: "a classifier that never even sees the premise can still get a lot of nli right, bc the people writing hypotheses left patterns"
---

**context:** nli = does the hypothesis follow from the premise? SNLI and MultiNLI were made by giving crowdworkers a premise and asking them to write one entailed, one contradicting, one neutral hypothesis. question is whether that process leaves clues you can exploit without doing any actual inference

**answer: yes, a lot**
- a simple classifier that sees *only the hypothesis* gets ~67% on SNLI and ~53% on MultiNLI (chance is 33%)

**the clues (kind of funny once you see them):**
- negation words ("nobody", "never") → contradiction
- vague general words ("animal", "outdoors") → entailment, bc people made entailed ones by generalizing the premise
- added purpose clauses / extra details → neutral

**hard vs easy split:**
- "easy" = examples the hypothesis-only model gets right, "hard" = ones it gets wrong
- strong nli models at the time did way worse on the hard split

**thoughts:**
- so a high benchmark score could mean the model learned the task... or just the dataset
- this is probably the cleanest early example of that, and a big reason i don't trust single benchmark numbers that much
- hypothesis-only baseline is a standard sanity check now

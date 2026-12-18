---
title: Annotation Artifacts in Natural Language Inference Data
authors: Gururangan, Swayamdipta, Levy, Schwartz, Bowman, Smith
year: 2018
venue: NAACL 2018
url: https://arxiv.org/abs/1803.02324
tags: [nlp, benchmarks]
summary: A classifier that never sees the premise can still solve a large share of NLI examples, because the people who wrote the hypotheses left patterns behind.
---

## The question

Natural language inference asks whether a hypothesis follows from a premise. The big
datasets, SNLI and MultiNLI, were built by showing crowdworkers a premise and asking them to
write one hypothesis that is entailed, one that contradicts it, and one that is neutral. Does
that process leave clues a model can exploit without doing any inference?

## What they found

Yes. A simple text classifier that sees **only the hypothesis** gets about 67% of SNLI and
53% of MultiNLI right, far above the 33% you'd expect by chance.

The clues are easy to spot once you look:

- Negation words like "nobody" and "never" strongly signal contradiction.
- Vague, general words like "animal" or "outdoors" signal entailment, since writers made
  entailed hypotheses by generalizing the premise.
- Added purpose clauses and extra detail signal neutral.

They split the test sets into "easy" examples, which the hypothesis-only model gets right,
and "hard" ones it gets wrong. Strong NLI models of the time did much worse on the hard
split.

## Why it matters

A high score on a benchmark can mean the model learned the task, or that it learned the
dataset. This paper is the clearest early example of the second case, and it's why I take
any single benchmark number with some suspicion. Running a hypothesis-only baseline is now a
standard sanity check.

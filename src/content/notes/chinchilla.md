---
title: Training Compute-Optimal Large Language Models
authors: Hoffmann, Borgeaud, Mensch, Buchatskaya, Cai, Rutherford, et al.
year: 2022
venue: NeurIPS 2022
url: https://arxiv.org/abs/2203.15556
tags: [scaling, nlp]
summary: Large language models were too big for how little data they saw. A 70B model trained on four times more data beat a 280B one using the same compute.
---

## The question

Earlier scaling work suggested that with more compute, you should mostly grow the model and
not the dataset. Is that right?

## The method

They trained over 400 language models, ranging from 70 million to over 16 billion
parameters on 5 to 500 billion tokens. Then they asked which model size and token count gave
the lowest loss for each compute budget, using three different estimation approaches.

## Results

- All three approaches agree: model size and training tokens should grow in roughly equal
  proportion. Most large models at the time were significantly undertrained.
- To test it, they trained **Chinchilla**: 70B parameters on 1.4 trillion tokens, using the
  same compute as their earlier 280B model Gopher.
- Chinchilla beat Gopher, GPT-3 and other much larger models on nearly every evaluation,
  reaching 67.5% on MMLU, more than 7 points above Gopher.

## Why it matters

It corrected the [Kaplan scaling laws](/notes/scaling-laws/) on the question that mattered
most for practice. A smaller model is also cheaper to run after it's trained, so the result
changed how models were built almost immediately.

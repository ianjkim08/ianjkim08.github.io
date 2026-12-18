---
title: Scaling Laws for Neural Language Models
authors: Kaplan, McCandlish, Henighan, Brown, Chess, Child, Gray, Radford, Wu, Amodei
year: 2020
url: https://arxiv.org/abs/2001.08361
tags: [scaling, nlp]
summary: Language model loss falls as a smooth power law in model size, data and compute, which makes the payoff of scaling something you can predict in advance.
---

## The question

How does a language model's performance depend on how big it is, how much data it sees
and how much compute goes into training it? And given a fixed budget, how should you
split it between those?

## What they found

Test loss follows a power law in each of the three, as long as the other two aren't the
bottleneck. For model size $N$ (excluding embeddings):

$$
L(N) \approx \left(\frac{N_c}{N}\right)^{\alpha_N}, \qquad \alpha_N \approx 0.076
$$

with similar forms for dataset size and compute. The trends hold over more than seven
orders of magnitude.

A few other results:

- Shape matters much less than size. Depth versus width makes little difference within
  a wide range.
- Larger models are more sample-efficient: they reach the same loss with fewer tokens.
- For a fixed compute budget, the best use was a very large model trained well short of
  convergence.

## What I took from it

The useful part is that it turns scaling into a forecast. You can fit the curve on small
runs and estimate what a much larger one will get before paying for it.

The allocation advice didn't hold up, though. Hoffmann et al. (2022, the "Chinchilla"
paper) found that model size and training tokens should grow at roughly the same rate,
and that many large models had been undertrained. Worth reading the two together.

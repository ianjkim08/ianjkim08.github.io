---
title: Scaling Laws for Neural Language Models
authors: Kaplan, McCandlish, Henighan, Brown, Chess, Child, Gray, Radford, Wu, Amodei
year: 2020
url: https://arxiv.org/abs/2001.08361
tags: [scaling, nlp]
summary: "loss goes down as a smooth power law in model size, data and compute, so you can predict scaling before paying for it"
---

**question:** how does performance depend on model size, data, and compute? and if you have a fixed budget how should you split it?

**main finding:** test loss is a power law in each one (as long as the other two aren't the bottleneck). for model size $N$ (not counting embeddings):

$$
L(N) \approx \left(\frac{N_c}{N}\right)^{\alpha_N}, \qquad \alpha_N \approx 0.076
$$

- similar forms for data and compute
- holds over 7+ orders of magnitude (!!)

**other stuff:**
- shape barely matters. depth vs width doesn't change much within a wide range
- bigger models are more sample efficient (same loss with fewer tokens)
- their advice for fixed compute: train a really big model and stop way before convergence

**thoughts:**
- the useful part is it turns scaling into a forecast. fit the curve on small runs, extrapolate
- BUT the allocation advice didn't hold up. chinchilla (hoffmann et al. 2022) found params and tokens should grow at about the same rate and lots of big models were undertrained. read them together → [chinchilla notes](/notes/chinchilla/)

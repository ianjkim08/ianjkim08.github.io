---
title: Attention Is All You Need
authors: Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, Polosukhin
year: 2017
venue: NeurIPS 2017
url: https://arxiv.org/abs/1706.03762
tags: [architecture, nlp]
summary: "the transformer paper. no recurrence, no convolutions, just attention (and it trains way faster)"
---

**what they're asking:** rnns read one token at a time, which is slow to train and bad at linking words that are far apart. can attention do the whole thing by itself?

**the setup:**
- every token makes a query, a key and a value
- output = weighted avg of the values, weighted by how well the query matches each key

$$
\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right) V
$$

- why divide by $\sqrt{d_k}$? dot products get big as dimension grows, which pushes the softmax into flat regions where gradients are tiny
- multi-head = several of these in parallel so different heads can look for different relationships
- nothing here knows about word order, so they add sinusoidal position encodings
- base model: 6 encoder + 6 decoder layers, $d_\text{model} = 512$, 8 heads

**numbers:**
- 28.4 BLEU on WMT14 en→de, 41.8 on en→fr (beat previous best incl. ensembles)
- big model trained in 3.5 days on 8 P100s, so way cheaper than what it beat

**thoughts:**
- honestly the parallelism seems like the bigger deal than the BLEU scores. no recurrence = whole sequence goes through at once = it scales with hardware
- the downside is attention is quadratic in sequence length (still the thing everyone is trying to get around?)

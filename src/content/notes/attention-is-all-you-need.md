---
title: Attention Is All You Need
authors: Vaswani, Shazeer, Parmar, Uszkoreit, Jones, Gomez, Kaiser, Polosukhin
year: 2017
venue: NeurIPS 2017
url: https://arxiv.org/abs/1706.03762
tags: [architecture, nlp]
summary: Drops recurrence and convolution entirely and builds a translation model out of attention alone. The result is the Transformer.
---

## The question

Sequence models at the time were mostly RNNs, sometimes with attention bolted on.
Recurrence forces you to process tokens one after another, which makes training slow
and makes it hard to connect tokens that are far apart. Can attention do the whole job
by itself?

## The idea

Every token produces a query, a key and a value. Each output is a weighted average of
the values, weighted by how well that token's query matches every key:

$$
\text{Attention}(Q, K, V) = \text{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right) V
$$

The $\sqrt{d_k}$ keeps the dot products from growing with dimension and pushing the
softmax into regions with tiny gradients. Running several of these in parallel
(multi-head attention) lets the model look for different kinds of relationships at once.
Since nothing in this is order-aware, position is added back in with sinusoidal
encodings.

The base model is six encoder layers and six decoder layers, $d_\text{model} = 512$,
eight heads.

## Results

- 28.4 BLEU on WMT 2014 English–German and 41.8 on English–French, better than the
  previous best including ensembles.
- The big model trained in 3.5 days on eight P100 GPUs, a fraction of the cost of the
  systems it beat.

## What I took from it

The thing that made it win was less the accuracy than the parallelism. With no
recurrence, a whole sequence goes through the layer at once, so the model scales with
hardware in a way RNNs never did. Most of what came after is this architecture made
bigger.

The cost is that attention is quadratic in sequence length, which is still the main
thing people are trying to get around.

---
title: Training Compute-Optimal Large Language Models
authors: Hoffmann, Borgeaud, Mensch, Buchatskaya, Cai, Rutherford, et al.
year: 2022
venue: NeurIPS 2022
url: https://arxiv.org/abs/2203.15556
tags: [scaling, nlp]
summary: "big language models were too big for how little data they saw. a 70B model with 4x the data beat a 280B one on the same compute"
---

**question:** earlier scaling work ([kaplan et al.](/notes/scaling-laws/)) said with more compute you should mostly grow the model, not the data. is that right?

**how:**
- trained 400+ models, from 70M to 16B+ params, on 5 to 500B tokens
- for each compute budget, which size + token count gives the lowest loss? (3 different ways of estimating it)

**results:**
- all 3 agree: params and tokens should grow in roughly equal proportion. most big models back then were really undertrained
- to test it they trained **chinchilla**: 70B params, 1.4T tokens, same compute as their 280B model Gopher
- chinchilla beat Gopher, GPT-3 and other much bigger models on nearly everything. 67.5% on MMLU (7+ points over Gopher)

**thoughts:**
- fixed the kaplan result on the part that actually mattered in practice
- smaller model is also cheaper to *run* after training, so this changed how models got built pretty much right away

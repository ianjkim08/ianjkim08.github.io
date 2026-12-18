---
title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding"
authors: Devlin, Chang, Lee, Toutanova
year: 2018
venue: NAACL 2019
url: https://arxiv.org/abs/1810.04805
tags: [nlp, architecture]
summary: "pretrain a transformer encoder by hiding words and making it guess them, then fine-tune per task. sota on 11 benchmarks at once"
---

**question:** language models before this were mostly left to right, so each word only sees what came before it. but for stuff like qa or inference you want context from both sides. can you pretrain something bidirectional?

**how:**
- problem: if it's bidirectional you can't just predict the next word (each word could see itself)
- so they mask 15% of tokens and make the model fill them in (masked language modeling)
- 2nd objective: does sentence B actually follow sentence A? (next sentence prediction)
- then fine-tune the same network on each task with just one extra output layer
- BERT-base = 110M params, BERT-large = 340M

**numbers:**
- GLUE 80.5 (+7.7 absolute)
- MultiNLI 86.7% (+4.6)
- SQuAD v1.1 F1 93.2, v2.0 F1 83.1

**thoughts:**
- this basically made "pretrain once, fine-tune everywhere" the default in nlp. most nli work after this starts from an encoder like this
- later work (roberta) found next sentence prediction wasn't really helping, so not every part of a winning recipe is actually doing something

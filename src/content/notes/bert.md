---
title: "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding"
authors: Devlin, Chang, Lee, Toutanova
year: 2018
venue: NAACL 2019
url: https://arxiv.org/abs/1810.04805
tags: [nlp, architecture]
summary: Pre-train a Transformer encoder by hiding words and making it fill them in, then fine-tune it for each task. It set a new state of the art on eleven NLP benchmarks at once.
---

## The question

Language models before BERT were mostly trained left to right, so each word could only see
the words before it. For tasks like question answering or inference, context from both sides
matters. Can you pre-train a model that uses both directions at once?

## The idea

You can't simply train a bidirectional model to predict the next word, because each word
would be able to see itself. BERT instead masks out 15% of the input tokens and trains the
model to recover them (a *masked language model*). A second objective asks whether one
sentence actually follows another.

After pre-training, the same network is fine-tuned on each downstream task with just one
extra output layer. BERT-Base has 110M parameters and BERT-Large has 340M.

## Results

- GLUE score of 80.5, a 7.7-point absolute improvement.
- 86.7% accuracy on MultiNLI, up 4.6 points.
- SQuAD v1.1 F1 of 93.2 and SQuAD v2.0 F1 of 83.1.

## Why it matters

It made "pre-train once, fine-tune everywhere" the default recipe in NLP. Most NLI work
since then starts from a pre-trained encoder like this one.
Later work also found that the next-sentence objective wasn't doing much, which is a good
reminder that not every part of a winning recipe is pulling its weight.

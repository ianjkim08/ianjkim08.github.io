---
title: "Towards Monosemanticity: Decomposing Language Models With Dictionary Learning"
authors: Bricken, Templeton, Batson, Chen, Jermyn, Conerly, et al.
year: 2023
venue: Transformer Circuits Thread
url: https://transformer-circuits.pub/2023/monosemantic-features/index.html
tags: [interpretability, nlp]
summary: Individual neurons mix many unrelated concepts. A sparse autoencoder can pull them apart into thousands of features, each of which means one thing.
---

## The question

If a neuron fires for both academic citations and Korean text, it's hard to say what that
neuron "means". The leading explanation is *superposition*: a model represents more concepts
than it has neurons by spreading each concept across many neurons. If that's true, can we
recover the underlying concepts?

## The method

They take the activations of the MLP layer in a small one-layer transformer (512 neurons)
and train a **sparse autoencoder** on them. It rewrites each activation as a combination of
a much larger set of directions, called features, while being pushed to use only a few
features at a time. Dictionary sizes ranged from 512 up to 131,072 features.

## Results

- Many features are cleanly interpretable: one fires on DNA sequences, another on Arabic
  script, another on base64 strings.
- The features are causal. Turning one on steers the model's output in the expected way.
- As the dictionary grows, features *split*: one broad feature becomes several more specific
  ones. That suggests there isn't one true list of features, only finer and coarser ways of
  slicing the same space.

## Why it matters

This is the strongest evidence that polysemanticity can be undone, and the method was later
scaled up to production-size models. It also supports the idea that partial understanding can be
enough: you don't need every feature, just reliable access to the ones that matter.

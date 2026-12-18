---
title: "Towards Monosemanticity: Decomposing Language Models With Dictionary Learning"
authors: Bricken, Templeton, Batson, Chen, Jermyn, Conerly, et al.
year: 2023
venue: Transformer Circuits Thread
url: https://transformer-circuits.pub/2023/monosemantic-features/index.html
tags: [interpretability, nlp]
summary: "single neurons mix lots of unrelated concepts. a sparse autoencoder can split them into thousands of features that each mean one thing"
---

**question:** if a neuron fires for both academic citations and korean text, what does that neuron even "mean"? main explanation is *superposition*: the model stores more concepts than it has neurons by spreading each concept across many neurons. if so, can we pull the concepts back out?

**how:**
- take MLP activations from a tiny one-layer transformer (512 neurons)
- train a **sparse autoencoder** on them: rewrite each activation as a combo of a much bigger set of directions (features), but only use a few at a time
- dictionary sizes went from 512 all the way to 131,072 features

**results:**
- lots of features are super clean: one fires on DNA sequences, one on arabic script, one on base64
- they're causal too, turn a feature on and it steers the output the way you'd expect
- features *split* as the dictionary gets bigger, one broad feature turns into several more specific ones. so maybe there isn't one "true" list of features, just coarser/finer ways of slicing the same space?

**thoughts:**
- strongest evidence so far that polysemanticity can actually be undone, and it later got scaled up to production-size models
- also kind of supports the idea that you don't need to understand every feature, just reliably get at the ones that matter

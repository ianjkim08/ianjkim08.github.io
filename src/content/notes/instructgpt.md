---
title: Training Language Models to Follow Instructions with Human Feedback
authors: Ouyang, Wu, Jiang, Almeida, Wainwright, Mishkin, et al.
year: 2022
venue: NeurIPS 2022
url: https://arxiv.org/abs/2203.02155
tags: [safety, nlp]
summary: Fine-tuning GPT-3 on human preferences produced a 1.3B-parameter model that people preferred over the original 175B one. This is the recipe behind modern chat assistants.
---

## The question

A language model trained to predict internet text isn't trained to do what the user asks.
It will happily make things up, ignore instructions, or produce toxic text, because all of
that appears in its training data. How do you get it to be helpful and honest instead?

## The method

Three steps, all driven by human labelers:

1. **Supervised fine-tuning.** Labelers write good responses to prompts, and the model is
   fine-tuned on them.
2. **Reward model.** Labelers rank several model outputs for the same prompt. A separate
   model is trained to predict those rankings.
3. **Reinforcement learning.** The language model is optimized against the reward model with
   PPO.

Fine-tuning this way made the model slightly worse on some standard NLP benchmarks. They
reduced that cost by mixing in updates from the original pre-training objective.

## Results

- Labelers preferred outputs from the 1.3B InstructGPT model over those from 175B GPT-3,
  despite it having over 100 times fewer parameters.
- It made things up less often and produced less toxic output. It did not improve much on
  bias.

## Why it matters

It showed that a lot of what people experience as a model's quality comes from post-training,
not size. The catch is in step 2. The model is optimized to please a learned imitation of
human raters, which is not the same as being correct. That gap is the core of my take on
RLHF.

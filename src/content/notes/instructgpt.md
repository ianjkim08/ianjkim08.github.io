---
title: Training Language Models to Follow Instructions with Human Feedback
authors: Ouyang, Wu, Jiang, Almeida, Wainwright, Mishkin, et al.
year: 2022
venue: NeurIPS 2022
url: https://arxiv.org/abs/2203.02155
tags: [safety, nlp]
summary: "fine-tuned gpt-3 on human preferences and people liked the 1.3B version better than the original 175B one. basically the recipe behind chat assistants"
---

**problem:** a model trained to predict internet text isn't trained to do what you ask. it'll make stuff up, ignore instructions, be toxic, bc all of that is in the data. how do you get it to actually be helpful?

**the 3 steps (all driven by human labelers):**
1. supervised fine-tuning: labelers write good responses, fine-tune on those
2. reward model: labelers rank multiple outputs for the same prompt, train a separate model to predict the rankings
3. rl: optimize the language model against the reward model with PPO

- side effect: got slightly worse on some standard nlp benchmarks (they call this the "alignment tax"). they reduced it by mixing in updates from the original pretraining objective

**numbers:**
- labelers preferred the 1.3B InstructGPT over 175B GPT-3 (100x+ fewer params!!)
- made stuff up less, less toxic. didn't really help with bias though

**thoughts:**
- shows a lot of what people think of as "model quality" comes from post-training, not size
- the catch is step 2. the model is optimized to please a learned imitation of raters, which isn't the same as being right (this is basically my take on rlhf)

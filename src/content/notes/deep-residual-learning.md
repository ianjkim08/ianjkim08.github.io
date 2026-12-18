---
title: Deep Residual Learning for Image Recognition
authors: He, Zhang, Ren, Sun
year: 2015
venue: CVPR 2016
url: https://arxiv.org/abs/1512.03385
tags: [architecture, vision]
summary: Deeper networks were getting worse, even on training data. Adding the input back to each block's output fixed it and made 152-layer networks trainable.
---

## The question

If you keep stacking layers on a plain convolutional network, accuracy eventually gets
*worse*, and not because of overfitting: the training error goes up too. A deeper
network should be able to do at least as well as a shallow one by learning identity
mappings in the extra layers, so why can't the optimiser find that solution?

## The idea

Instead of asking a block to learn the mapping $H(x)$ directly, let it learn the
difference and add the input back:

$$
y = F(x) + x
$$

If the best thing a block can do is nothing, it only has to push $F$ towards zero,
which turns out to be much easier than learning an identity map from scratch. The
shortcut adds no parameters and almost no compute.

## Results

- A 152-layer network on ImageNet, eight times deeper than VGG and still cheaper to run.
- An ensemble reached 3.57% top-5 error and won the ILSVRC 2015 classification task.
- On CIFAR-10 they trained a 1202-layer network. It still worked, though it did slightly
  worse than the 110-layer one, which they put down to overfitting.

## What I took from it

It is one of those ideas that looks obvious afterwards. The paper is also a good
example of a clean experiment: plain and residual networks with the same depth and
parameter count, compared side by side, so the shortcut is the only thing that changes.

Residual connections are now in nearly everything, Transformers included.

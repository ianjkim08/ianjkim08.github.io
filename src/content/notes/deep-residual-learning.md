---
title: Deep Residual Learning for Image Recognition
authors: He, Zhang, Ren, Sun
year: 2015
venue: CVPR 2016
url: https://arxiv.org/abs/1512.03385
tags: [architecture, vision]
summary: "deeper nets were getting worse even on training data. fix: add the input back to each block's output (resnets)"
---

**the weird problem:** stack more layers on a plain cnn and accuracy eventually goes *down*. not overfitting either, training error goes up too. which is strange bc a deeper net could just learn identity in the extra layers and be at least as good. so why can't the optimizer find that?

**the fix:** don't learn $H(x)$ directly, learn the difference and add $x$ back

$$
y = F(x) + x
$$

- if a block should do nothing, it just has to push $F$ toward 0 (way easier than learning identity from scratch)
- shortcut adds no params and basically no compute

**numbers:**
- 152 layers on imagenet (8x deeper than vgg, still cheaper to run)
- ensemble got 3.57% top-5 error, won ILSVRC 2015
- they even trained a 1202-layer net on cifar-10. it worked but did a bit worse than the 110-layer one (they think overfitting)

**thoughts:**
- one of those ideas that seems obvious after you see it lol
- nice clean experiment design too: plain vs residual, same depth, same param count, so the shortcut is the only thing that changes
- residual connections are in basically everything now (transformers too)

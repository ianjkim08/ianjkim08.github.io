---
title: "Zoom In: An Introduction to Circuits"
authors: Olah, Cammarata, Schubert, Goh, Petrov, Carter
year: 2020
venue: Distill
url: https://distill.pub/2020/circuits/zoom-in/
tags: [interpretability, vision]
summary: Treats a neural network like an organism to be studied under a microscope. It argues we can understand individual features and the circuits connecting them by reading the weights.
---

## The question

Neural networks are usually treated as black boxes. Is it possible to understand one the way
a biologist understands a cell, by looking closely at its parts and how they connect?

## Three claims

The article makes three explicitly speculative claims, studied mostly in the image model
InceptionV1:

1. **Features** are the basic units of a network, and they can be understood. Some neurons
   reliably detect curves, edges or dog heads.
2. **Circuits** are features connected by weights, and you can read off how a feature is
   computed. For example, a car detector is built from window detectors at the top and wheel
   detectors at the bottom.
3. **Universality.** Similar features and circuits show up across different networks trained
   on similar tasks.

It also points out a complication: some neurons are *polysemantic*, responding to unrelated
things such as cat faces and the fronts of cars.

## Why it matters

This is the founding document of mechanistic interpretability. Polysemanticity turned out to
be the central obstacle, and much of the later work, including the monosemanticity paper, is
an attempt to get around it.

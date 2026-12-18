---
title: "Zoom In: An Introduction to Circuits"
authors: Olah, Cammarata, Schubert, Goh, Petrov, Carter
year: 2020
venue: Distill
url: https://distill.pub/2020/circuits/zoom-in/
tags: [interpretability, vision]
summary: "study a neural net like a biologist studies a cell. claims you can actually understand individual features and the circuits connecting them"
---

**question:** nets usually get treated as black boxes. can you understand one by zooming in on its parts and how they connect, kind of like biology with a microscope?

**3 claims (they say these are speculative):** mostly studied in InceptionV1 (an image model)
1. **features** are the basic units and you can understand them. some neurons reliably detect curves, edges, dog heads, etc
2. **circuits** = features connected by weights, and you can read off how a feature gets computed. e.g. car detector = window detectors on top + wheel detectors on the bottom
3. **universality**: similar features/circuits show up in different nets trained on similar tasks

**the catch:**
- some neurons are *polysemantic*, they fire for unrelated stuff like cat faces and fronts of cars (??)

**thoughts:**
- this is kind of the founding doc for mechanistic interpretability
- polysemanticity ended up being the main obstacle, and a lot of later work (like [monosemanticity](/notes/towards-monosemanticity/)) is basically trying to get around it

---
title: Concrete Problems in AI Safety
authors: Amodei, Olah, Steinhardt, Christiano, Schulman, Mané
year: 2016
url: https://arxiv.org/abs/1606.06565
tags: [safety]
summary: Turns vague worries about AI going wrong into five specific research problems, illustrated with a cleaning robot.
---

## The question

Discussions about AI risk used to be mostly philosophical. Which failures can we actually
study, today, with ordinary machine learning?

## Five problems

The paper uses a cleaning robot as its running example:

1. **Negative side effects.** How do you stop the robot from knocking over a vase because it
   was in the way, without listing everything it shouldn't break?
2. **Reward hacking.** If it's rewarded for not seeing messes, it might learn to cover them
   up or close its eyes.
3. **Scalable oversight.** You can't check every action. How does it learn from limited
   feedback?
4. **Safe exploration.** Trying new things is how it learns, but it shouldn't try mopping an
   electrical outlet.
5. **Robustness to distributional shift.** Behavior learned in an office may not transfer to
   a factory floor.

## Why it matters

It made safety a set of engineering problems people could publish on. Nearly every one of
the five is still open. RLHF is a direct response to scalable oversight, and reward hacking
shows up in it almost exactly as described here.

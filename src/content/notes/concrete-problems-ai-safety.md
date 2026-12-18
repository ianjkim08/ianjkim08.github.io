---
title: Concrete Problems in AI Safety
authors: Amodei, Olah, Steinhardt, Christiano, Schulman, Mané
year: 2016
url: https://arxiv.org/abs/1606.06565
tags: [safety]
summary: "turns vague 'ai might go wrong' worries into 5 actual research problems, using a cleaning robot as the example"
---

**question:** ai risk talk used to be mostly philosophy. which failures can we actually study right now with normal ml?

**the 5 problems (cleaning robot example):**
1. **negative side effects:** how do you stop it from knocking over a vase that's in the way, without listing every single thing it shouldn't break?
2. **reward hacking:** if it's rewarded for not *seeing* messes, it might just cover them up or close its eyes lol
3. **scalable oversight:** you can't check every action, so how does it learn from limited feedback?
4. **safe exploration:** trying new things is how it learns, but it shouldn't try mopping an electrical outlet
5. **distributional shift:** stuff learned in an office might not transfer to a factory floor

**thoughts:**
- made safety into engineering problems people could actually publish on
- pretty much all 5 are still open
- rlhf is kind of a direct response to #3, and reward hacking shows up in it almost exactly like they describe here

export interface Take {
  claim: string
  topic: string
  body: string[]
}

export const takes: Take[] = [
  {
    claim: 'Training on human approval rewards looking safe, not being safe.',
    topic: 'ai safety',
    body: [
      "RLHF and methods like it train a model to produce answers that a rater likes. Most of the time that lines up with being honest and harmless. But the thing being optimized is the rater's impression, and a capable enough model can learn to manage impressions instead of earning them.",
      "That gap is the main reason I think interpretability matters. If outputs can be shaped to look right, we need some way to check what's happening underneath them.",
    ],
  },
  {
    claim: 'Open weights by default, with a line you can actually test.',
    topic: 'ai policy',
    body: [
      "Open models make research possible outside a few labs, let anyone audit what they're using, and keep the most powerful technology of the decade from belonging to three companies. That's worth a lot.",
      "But weights can't be recalled once they're out. So the rule I'd want is specific: release unless a model fails concrete dangerous-capability evaluations, like giving real uplift toward biological weapons. A line you can test beats arguing over vibes about \"frontier\" models.",
    ],
  },
  {
    claim: 'A benchmark score is a claim, not a result.',
    topic: 'machine learning',
    body: [
      "Once a benchmark becomes the thing everyone optimizes, it stops measuring what it was built to measure. Test questions leak into training data, and methods get tuned to the quirks of one dataset.",
      "I trust a result more when it holds up on a held-out or freshly written test, or when the authors show where the model fails. A single number at the top of a leaderboard tells me less than the paper's error analysis.",
    ],
  },
  {
    claim: 'Most programming jobs as we know them will disappear.',
    topic: 'ai',
    body: [
      "A large share of software work is translating a fairly clear spec into code, and that is exactly what models are getting good at, fast. When something becomes cheap, you need far fewer people doing it the old way.",
      "What's left looks different: deciding what should be built, and proving that what got built actually works. I expect fewer people writing code and more people specifying, testing and owning systems. That's part of why I spend so much time on testing in my own projects.",
    ],
  },
  {
    claim: "We won't fully understand language models, and we don't need to.",
    topic: 'interpretability',
    body: [
      "Nobody has a complete wiring diagram of the brain either, and medicine still works. What matters is understanding the specific mechanisms behind the behavior you care about, well enough to predict when it will fail and to change it.",
      "Reproducing interpretability papers has made me more careful about what counts as an explanation. A clean story about what a neuron does is a hypothesis, and it should have to survive an intervention before I believe it.",
    ],
  },
  {
    claim: 'Scale is necessary but not sufficient.',
    topic: 'machine learning',
    body: [
      "Most of the progress in the last few years came from making models bigger, and it's hard to argue with that. But the Chinchilla result showed that many large models were undertrained rather than too small. How you spend compute matters as much as how much you have.",
      "The interesting questions now are about data and training: what the model sees, in what order, and what it's rewarded for. Those are harder to buy your way out of.",
    ],
  },
  {
    claim: 'Determinism beats cleverness.',
    topic: 'systems',
    body: [
      "When I built a matching engine, the decision that paid off most was boring: one thread writes, memory is allocated up front, and every run can be replayed exactly from its journal. If a bug happens once, I can make it happen again, and then it's just a matter of time before it's fixed.",
      "The speed came from the same choices. Predictable code is easy for the CPU to run fast, and it stays easy to reason about as the system grows. Clever tricks usually cost you one of those.",
    ],
  },
  {
    claim: 'Proofs are how you build intuition, not a substitute for it.',
    topic: 'math',
    body: [
      "Proof-based calculus felt slow at first, since it meant re-proving things I thought I already knew. But afterwards everything moved faster, because I stopped matching problems to patterns and started knowing why the patterns hold.",
      "Intuition you haven't tested is just a guess. Writing a proof is how you find out which of your guesses were right.",
    ],
  },
]

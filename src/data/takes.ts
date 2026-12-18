export interface Take {
  claim: string
  topic: string
  body: string[]
}

export const takes: Take[] = [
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

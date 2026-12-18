export interface Take {
  claim: string
  topic: string
  body: string[]
}

export const takes: Take[] = [
  {
    claim: 'a model that refuses too much is a safety failure, not a safe model',
    topic: 'ai safety (hot take)',
    body: [
      "the default assumption is that when a model refuses, that's the \"safe\" outcome. i don't think so. every unnecessary refusal teaches people the model is useless for anything slightly sensitive (medical questions, security research, writing about dark topics), so they go to worse tools with no safeguards at all",
      "it also hides what the model can actually do, which makes it harder to evaluate. a refusal isn't a measurement of safety, it's just a measurement of caution",
      "to be clear i'm not saying refuse nothing. some stuff (like real bioweapon uplift) should always be off the table. but safety should be judged by harm actually prevented, and over-refusal prevents almost none while costing a lot of trust",
    ],
  },
  {
    claim: 'training on human approval rewards looking safe, not being safe',
    topic: 'ai safety',
    body: [
      "rlhf (and stuff like it) trains a model to give answers a rater likes. most of the time that lines up with being honest and harmless, fine. but what's actually being optimized is the rater's impression, and a smart enough model could learn to manage impressions instead of earning them",
      "that gap is basically the whole reason i think interpretability matters. if outputs can be shaped to look right, we need some way to check what's going on underneath",
    ],
  },
  {
    claim: 'open weights by default, but with a line you can actually test',
    topic: 'ai policy',
    body: [
      "open models let people do research outside like 3 labs, let anyone audit what they're using, and keep the most powerful tech of the decade from belonging to a few companies. that's worth a lot",
      "but you can't un-release weights. so the rule i'd want is specific: release unless the model fails concrete dangerous-capability evals (like actually helping someone make a bioweapon). a testable line > arguing about vibes and what counts as \"frontier\"",
    ],
  },
  {
    claim: 'a benchmark score is a claim, not a result',
    topic: 'machine learning',
    body: [
      "once everyone optimizes for a benchmark it stops measuring what it was built for (goodhart's law). test questions leak into training data, methods get tuned to one dataset's quirks, etc",
      "i trust results way more when they hold up on a held-out or freshly written test, or when the authors actually show where the model fails. one number at the top of a leaderboard tells me less than the error analysis does",
    ],
  },
  {
    claim: 'most programming jobs as we know them are going away',
    topic: 'ai',
    body: [
      "a big chunk of software work is turning a pretty clear spec into code, and that's exactly what models are getting good at, fast. when something gets cheap you need way fewer people doing it the old way",
      "what's left looks different: deciding what should get built, and proving it actually works. so i think fewer people writing code and more people specifying, testing, and owning systems (part of why i put so much time into testing in my own projects)",
    ],
  },
  {
    claim: "we won't fully understand language models, and we don't need to",
    topic: 'interpretability',
    body: [
      "nobody has a full wiring diagram of the brain either and medicine still works. what matters is understanding the specific mechanisms behind the behavior you care about, well enough to predict when it breaks and to change it",
      "also a clean story about what a neuron does is a hypothesis, not an explanation. it should have to survive an intervention before i believe it",
    ],
  },
  {
    claim: 'scale is necessary but not sufficient',
    topic: 'machine learning',
    body: [
      "most of the progress in the last few years came from making models bigger, hard to argue with that. but chinchilla showed a lot of big models were undertrained, not too small. how you spend compute matters as much as how much you have",
      "the interesting questions now are about data and training: what the model sees, in what order, and what it gets rewarded for. harder to just buy your way out of those",
    ],
  },
  {
    claim: 'determinism beats cleverness',
    topic: 'systems',
    body: [
      "when i built my matching engine the choices that paid off most were the boring ones: one thread writes, memory is allocated up front, and every run can be replayed exactly from the journal. if a bug happens once i can make it happen again, and then it's just a matter of time",
      "the speed came from the same choices tbh. predictable code is easy for the cpu to run fast and stays easy to reason about as things grow. clever tricks usually cost you one of those",
    ],
  },
  {
    claim: "proofs are how you build intuition, not a replacement for it",
    topic: 'math',
    body: [
      "proof-based calc felt slow at first (re-proving stuff i thought i already knew??) but after that everything moved faster, bc i stopped matching problems to patterns and started knowing why the patterns hold",
      "intuition you haven't tested is just a guess. writing the proof is how you find out which guesses were right",
    ],
  },
]

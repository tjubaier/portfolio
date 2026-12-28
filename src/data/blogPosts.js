export const blogPosts = [
  {
    slug: 'good-code-review-for-ai-generated-code',
    title: 'Good code review starts with a better question',
    category: 'Applied AI',
    date: 'December 28, 2026',
    readTime: '4 min read',
    excerpt: 'When a coding assistant gives a confident answer, the useful question is not “does this look right?” It is “what would make this fail?”',
    sections: [
      { heading: 'A plausible answer is only a starting point', paragraphs: [
        'A code sample can be tidy, well explained, and still miss the requirement. The gap often lives at the edges: an empty input, a duplicate value, a boundary index, or a case where the input is much larger than the example.',
        'My work evaluating generated code has reinforced a simple habit: turn each requirement into something observable. If a function should handle repeated values, write a case with repeated values. If it should stay within a limit, check the limit and the values just beyond it.'
      ] },
      { heading: 'Make the requirement testable', paragraphs: [
        'Before judging an implementation, I try to state what it must do in plain language. Then I look for a small set of tests that would distinguish a correct solution from one that only handles the obvious path.',
        'This is useful whether the code came from a person or a model. Clear tests reduce guesswork, expose hidden assumptions, and make review less dependent on how convincing the explanation sounds.'
      ] },
      { heading: 'Use tools to widen coverage, not replace judgment', paragraphs: [
        'Tests are evidence, not proof that every possible input is safe. Reading the code still matters: does the approach match the constraints, and is there a reason it should work beyond the examples?',
        'A productive review loop is small and repeatable: clarify the contract, probe the boundaries, inspect the approach, and revise. That loop makes AI assistance more useful because it gives the assistant a concrete standard to meet.'
      ] }
    ]
  },
  {
    slug: 'from-algorithmic-thinking-to-product-engineering',
    title: 'What algorithmic problem solving brings to product work',
    category: 'Engineering',
    date: 'December 28, 2026',
    readTime: '4 min read',
    excerpt: 'Competitive programming teaches precision under constraints. Product engineering asks you to find the constraints that matter to people.',
    sections: [
      { heading: 'Start by naming the constraints', paragraphs: [
        'Algorithmic problems usually make the rules explicit: input size, allowed operations, expected output. Product work is less tidy. A feature request can sound clear while leaving the important limits unstated.',
        'I find the same problem-solving discipline useful in both settings. Make the goal concrete, identify the constraints, and separate what is known from what still needs a decision.'
      ] },
      { heading: 'The best solution depends on the real bottleneck', paragraphs: [
        'In a timed programming problem, a slow approach may fail as the input grows. In a product, the bottleneck might instead be confusing interaction, unreliable data, or a workflow that asks too much of the user.',
        'The engineering move is similar: understand where the current approach breaks before reaching for a more complicated one. A simpler design that addresses the actual bottleneck is often easier to explain, test, and maintain.'
      ] },
      { heading: 'Keep the feedback loop short', paragraphs: [
        'A polished plan cannot answer every question about how a feature will behave in practice. Build a small slice, check it against the goal, and use what you learn to choose the next step.',
        'That does not make careful design less valuable. It gives design a reality check early, while changes are still inexpensive. Precision is still the point; the product context tells us what to be precise about.'
      ] }
    ]
  },
  {
    slug: 'building-useful-software-one-decision-at-a-time',
    title: 'Building useful software, one decision at a time',
    category: 'Product Building',
    date: 'December 28, 2026',
    readTime: '3 min read',
    excerpt: 'A project gets easier to move when its next decision is small enough to make, explain, and revisit.',
    sections: [
      { heading: 'A feature is a chain of decisions', paragraphs: [
        'When a project feels too large to start, I try to find the decision hiding inside the task. Who is this for? What should they be able to do? What is the smallest version that would tell us whether the approach is useful?',
        'Those questions turn a vague goal into a sequence of choices. They also make it easier to spot assumptions before they become code that is expensive to change.'
      ] },
      { heading: 'Choose a useful first slice', paragraphs: [
        'A first version should not try to represent every future possibility. It should deliver one understandable outcome, with enough structure that it can grow if the outcome proves valuable.',
        'This is where engineering and product thinking meet. The implementation needs to be sound, but the scope needs to answer a real question. A small feature with a clear purpose is more informative than a broad feature that is difficult to evaluate.'
      ] },
      { heading: 'Write down what you learned', paragraphs: [
        'After a feature works, the next useful step is to record what it taught you: which assumption held, which one did not, and what remains uncertain. That note helps future decisions stay connected to evidence.',
        'I’m interested in building software that solves practical problems. For me, that starts with making each step legible: the problem, the tradeoff, and the reason for the next change.'
      ] }
    ]
  }
];

export const getPost = slug => blogPosts.find(post => post.slug === slug);

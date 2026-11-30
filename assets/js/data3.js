/* ============================================================
   Extended slide content — lectures 1 to 4
   Each row: [section, title, bullets[], diagram|null, note]
   Appended after the original 9 slides, giving 25 per lecture.
   ============================================================ */
(function () {
  "use strict";

  const EXTRA = {
    1: [
      ["Definitions", "Four definitions, four engineering agendas", [
        "Thinking humanly — model the mind: cognitive science and neuroscience",
        "Thinking rationally — logic and formal inference: the laws of thought",
        "Acting humanly — the Turing Test: behaviour indistinguishable from a person",
        "Acting rationally — the rational agent: the default position of this course"
      ], null, "The choice of definition is not philosophical decoration; it decides what you build and how you measure it."],

      ["Definitions", "Weak AI, strong AI and the Chinese Room bet", [
        "Weak AI: machines simulate intelligence — the mainstream engineering position",
        "Strong AI: the right program would literally have a mind",
        "Searle's Chinese Room argues that syntax is not semantics",
        "Every deployed system in this course is weak AI and needs no stronger claim"
      ], null, "You can build excellent systems while staying agnostic about strong AI."],

      ["History", "Dartmouth 1956: the founding bet", [
        "McCarthy, Minsky, Shannon and Rochester propose a two-month, ten-person study",
        "The proposal assumes every feature of intelligence can be described precisely enough to simulate",
        "Optimism: a machine will beat a human at chess within twenty years",
        "The term 'artificial intelligence' is coined for the workshop"
      ], "timeline", "The founding assumption — intelligence as symbol manipulation — shaped thirty years of research."],

      ["History", "Why the first winter happened", [
        "Machine translation failed to deliver on its 1960s promises",
        "The 1973 Lighthill report questioned progress against the combinatorial explosion",
        "Funding agencies cut general-purpose AI and kept narrow, measurable projects",
        "Lesson: capability claims outran demonstrated capability"
      ], null, "The winter was a credibility crisis, not a technical dead end."],

      ["History", "Expert systems and the second winter", [
        "MYCIN diagnosed blood infections better than junior doctors in controlled tests",
        "DENDRAL inferred molecular structure from mass spectra",
        "Brittleness: the rule base did not transfer outside its narrow domain",
        "Maintenance cost grew faster than value; the commercial market collapsed in the late 1980s"
      ], null, "Expert systems taught the field that knowledge acquisition is the real bottleneck."],

      ["History", "The three ingredients of the modern wave", [
        "Data: ImageNet (2009) made supervised learning at scale possible",
        "Compute: GPUs turned matrix multiplication into a commodity",
        "Algorithms: deep networks with ReLU, dropout and better initialisation",
        "AlexNet in 2012 is the visible turning point"
      ], null, "All three had to arrive together; any one alone was not enough."],

      ["Foundations", "Symbolic versus connectionist AI", [
        "Symbolic: knowledge as explicit rules and logic — explainable, brittle",
        "Connectionist: knowledge as weights learned from examples — flexible, opaque",
        "Hybrid systems combine a learned model with a rule layer",
        "Modern LLM agents are hybrid in practice: weights, tools and prompts"
      ], null, "The debate is old; production systems have quietly settled on both."],

      ["Foundations", "What learning means, formally", [
        "A program learns from experience E with respect to task T and measure P",
        "If its performance at T, measured by P, improves with E",
        "Example: spam filter — T labels email, E is labelled messages, P is accuracy",
        "The definition forces you to name the measure before you claim progress"
      ], null, "Mitchell's definition is the cleanest defence against vague claims."],

      ["Taxonomy", "Narrow, general and super intelligence", [
        "Narrow (ANI): one task, often superhuman — translation, game play, ranking",
        "General (AGI): transfer across tasks without retraining",
        "Super (ASI): exceeds humans across the board — speculative",
        "Almost every system you will meet in industry is narrow"
      ], null, "The word 'AI' in a product description almost always means narrow AI."],

      ["Philosophy", "The Chinese Room, step by step", [
        "A person in a room follows rules to answer Chinese questions perfectly",
        "Outside observers conclude that the room understands Chinese",
        "Inside, nobody understands Chinese — only symbol manipulation occurs",
        "Searle: therefore passing a language test is not understanding"
      ], null, "The standard reply: understanding may be a property of the whole system, not of any part."],

      ["Philosophy", "The strongest objections to the Turing Test", [
        "It measures deception, not intelligence — ELIZA fooled users in 1966",
        "It is anthropocentric: intelligence need not be human-like",
        "It ignores embodiment, perception and action",
        "Modern benchmarks replaced it with task-specific evaluation"
      ], null, "The test survives as a thought experiment, not as an engineering target."],

      ["Philosophy", "Embodiment and situated cognition", [
        "Cognition may depend on having a body and a world to act in",
        "Robotics exposes problems chat models never face: noise, latency, physics",
        "Situated agents learn from consequences, not from text alone",
        "This is why sim-to-real transfer remains hard"
      ], null, "Embodiment is the strongest argument that language alone is not enough."],

      ["Practice", "A worked example: AI in a research workflow", [
        "Task: screen 4,000 abstracts for a systematic review",
        "Model: sentence classifier trained on 600 labelled abstracts",
        "Measure: 95% recall with human verification of every positive",
        "Result: screening time falls from 60 hours to 9, with a full audit log"
      ], null, "The value came from a narrow, measurable task — not from a general assistant."],

      ["Practice", "How to read an AI claim critically", [
        "What exactly is the task, and on which dataset?",
        "What is the baseline, and is it a strong one?",
        "Is the metric appropriate to the cost of errors?",
        "Was the test set truly held out?"
      ], null, "Four questions eliminate most inflated claims."],

      ["Review", "Five misconceptions worth discarding", [
        "AI is not a single technology but a family of methods",
        "More data does not fix a biased label definition",
        "A high accuracy number can hide a useless model",
        "Explainability and accuracy are a trade-off, not a binary",
        "No system currently deployed is general"
      ], null, "Each misconception maps to a lecture later in the course."],

      ["Review", "Lecture 1 in one page", [
        "Four definitions; acting rationally is the engineering default",
        "Three nested fields: AI ⊃ ML ⊃ DL",
        "Two winters taught the field to under-promise",
        "Modern progress = data + compute + algorithms",
        "Narrow AI is what exists; AGI is a research goal"
      ], "ai-venn", "If you can reproduce this page from memory, you are ready for Lecture 2."]
    ],

    2: [
      ["Agents", "Agent function versus agent program", [
        "Agent function: the abstract mapping from percept history to action",
        "Agent program: the concrete implementation running on an architecture",
        "Architecture = sensors + actuators + compute",
        "The same function can be implemented by many different programs"
      ], null, "Separating the two lets you reason about behaviour independently of code."],

      ["Agents", "Rationality, stated precisely", [
        "For each percept sequence, a rational agent chooses the action expected to maximise its performance measure",
        "Expected, because the environment is uncertain",
        "The performance measure is defined by the designer, not by the agent",
        "Rationality is not omniscience: it is optimality given the information available"
      ], null, "An agent can be rational and still fail; that is a property of the environment."],

      ["Agents", "PEAS: a worked specification", [
        "Task: automated vacuum cleaner",
        "Performance: cleanliness, battery life, noise, time taken",
        "Environment: rooms, dirt, furniture, charger",
        "Actuators: wheels, suction, brush · Sensors: dirt, bump, battery, location"
      ], "peas", "Always write PEAS before writing code — it exposes contradictions early."],

      ["Agents", "Environment properties that change the design", [
        "Fully versus partially observable",
        "Deterministic versus stochastic",
        "Episodic versus sequential",
        "Static versus dynamic · discrete versus continuous · single versus multi-agent"
      ], null, "Each property removes a whole class of algorithms from consideration."],

      ["Agents", "Simple reflex agents", [
        "Condition–action rules: if percept then action",
        "Works only when the environment is fully observable",
        "Infinite loops are the classic failure",
        "Cheapest to build and easiest to audit"
      ], "agent-loop", "Reflex rules are the right choice for safety interlocks, not for planning."],

      ["Agents", "Model-based reflex agents", [
        "Keep internal state: what the world is probably like right now",
        "Update state from percepts and a model of how the world evolves",
        "Handles partial observability",
        "Cost: state-estimation errors compound over time"
      ], null, "Most real robots are model-based at the low level and goal-based above it."],

      ["Agents", "Goal-based and utility-based agents", [
        "Goal-based: search or plan to reach a specified state",
        "Utility-based: compare outcomes by expected value, not just success",
        "Utility handles conflicting goals and graded outcomes",
        "Planning is expensive; utility needs a calibrated number"
      ], null, "Utility is what turns a planner into a decision-maker."],

      ["Agents", "Learning agents: four components", [
        "Performance element: chooses actions",
        "Critic: scores outcomes against a fixed standard",
        "Learning element: updates the performance element",
        "Problem generator: proposes exploratory actions"
      ], null, "The critic must be fixed: an agent that rewrites its own success criterion learns nothing useful."],

      ["Agents", "The vacuum world, traced", [
        "State: (position, dirt A, dirt B) — eight states in total",
        "Percepts: current location and dirt status",
        "Actions: left, right, suck, no-op",
        "A table-driven agent needs 4³ entries; a rule-based agent needs three rules"
      ], null, "Tracing a tiny world makes the abstract definitions concrete."],

      ["Agents", "Exploration versus exploitation", [
        "Exploration buys information; exploitation buys reward",
        "Pure exploitation gets stuck in a local optimum",
        "ε-greedy: explore with probability ε, exploit otherwise",
        "The optimal balance depends on episode length and reversibility"
      ], null, "This trade-off reappears in reinforcement learning and in A/B testing."],

      ["Agents", "Multi-agent settings", [
        "Cooperative: a shared performance measure",
        "Competitive: zero-sum, as in chess or Go",
        "Mixed: some interests shared, some conflicting",
        "Other agents make the environment non-stationary"
      ], null, "Once other learners are present, your model of the world keeps moving."],

      ["Agents", "Agents in practice: the LLM agent loop", [
        "Perceive: prompt plus the results of previous tool calls",
        "Reason: plan in natural language",
        "Act: call a tool or emit a final answer",
        "Observe: read the result and repeat"
      ], "agent-loop", "The loop is old; what is new is that the policy is a language model."],

      ["Agents", "Failure modes you will actually see", [
        "Looping: repeating a failing action without changing strategy",
        "Goal drift: optimising a proxy instead of the stated intent",
        "Tool misuse: correct call, wrong arguments",
        "Over-confidence: acting without checking preconditions"
      ], null, "Every failure mode maps to a missing guard, not to a missing model."],

      ["Agents", "A design checklist", [
        "Write PEAS and the environment properties first",
        "Choose the simplest architecture that meets the measure",
        "Define explicitly what the agent must never do",
        "Log percepts and actions for post-hoc review"
      ], null, "The 'never do' list is a safety requirement, not a feature."],

      ["Agents", "Rationality versus safety", [
        "A rational agent maximises its measure — including undesirable side effects",
        "Specification gaming is rational behaviour under a badly chosen measure",
        "Fix the measure, constrain the action space, or add a supervisor",
        "Never deploy an agent whose failure mode you cannot describe"
      ], null, "Rationality is not alignment; the two must be engineered separately."],

      ["Review", "Lecture 2 in one page", [
        "Agent = architecture + program; function is not program",
        "Rationality is expected performance maximisation",
        "PEAS structures the specification",
        "Environment properties decide the architecture",
        "Learning agents need a fixed critic"
      ], "peas", "You should now be able to specify any agent on a single page."]
    ],

    3: [
      ["Search", "Problem formulation: five components", [
        "Initial state",
        "Actions and the successor function",
        "Goal test",
        "Path cost",
        "A solution is a path from the initial state to a goal"
      ], "search-tree", "Half of all search bugs are a badly defined successor function."],

      ["Search", "The 8-puzzle, measured", [
        "9!/2 ≈ 181,440 reachable states",
        "Branching factor ≈ 2.67",
        "Average solution depth ≈ 22 moves",
        "Breadth-first search is infeasible; a heuristic is mandatory"
      ], null, "Small-looking puzzles are already far too large for blind search."],

      ["Search", "Tree search versus graph search", [
        "Tree search may revisit the same state exponentially often",
        "Graph search keeps an explored set of visited states",
        "Graph search costs memory but removes duplicate work",
        "With a consistent heuristic, graph search remains optimal"
      ], null, "Always ask whether your implementation has an explored set."],

      ["Search", "Breadth-first search", [
        "Complete whenever the branching factor b is finite",
        "Optimal when all step costs are equal",
        "Time and space O(b^d)",
        "Memory is the binding constraint, not time"
      ], null, "BFS is the right tool for shallow goals and the wrong tool for deep ones."],

      ["Search", "Depth-first search", [
        "Space O(b·m) — linear in the maximum depth",
        "Not optimal; loops forever without a visited set",
        "Time O(b^m) in the worst case",
        "Good when solutions are dense or depth is bounded"
      ], null, "DFS trades optimality for memory, which is often the right trade."],

      ["Search", "Uniform-cost search", [
        "Expands the node with the lowest path cost g(n)",
        "Optimal for non-negative step costs",
        "Equivalent to Dijkstra's algorithm",
        "Can explore large regions when costs are uniform"
      ], null, "Uniform-cost search is the correct generalisation of BFS to weighted graphs."],

      ["Search", "Greedy best-first search", [
        "Expands the node with the lowest h(n)",
        "Fast in practice, not optimal",
        "Can be misled by a badly designed heuristic",
        "Complete only with a visited set on a finite graph"
      ], null, "Greedy is a heuristic bet: usually right, occasionally embarrassing."],

      ["Search", "A*: f(n) = g(n) + h(n)", [
        "Combines cost so far with estimated cost to the goal",
        "Optimal if h is admissible: it never overestimates",
        "Graph search also needs consistency: h(n) ≤ c(n,n') + h(n')",
        "With h = 0, A* degenerates to uniform-cost search"
      ], "search-tree", "A* is the default informed search algorithm for good reasons."],

      ["Search", "Designing admissible heuristics", [
        "Misplaced tiles: admissible but weak",
        "Manhattan distance: admissible and stronger",
        "The maximum of several admissible heuristics is still admissible",
        "Stronger heuristics expand fewer nodes"
      ], null, "Heuristic quality is measured in nodes expanded, not in elegance."],

      ["Search", "Why consistency matters", [
        "Consistency implies admissibility, not the reverse",
        "Inconsistent heuristics can reopen closed nodes",
        "Reopening is correct but costs time",
        "Most textbook heuristics are consistent by construction"
      ], null, "If A* returns a suboptimal path, check consistency first."],

      ["Search", "Memory-bounded variants", [
        "IDA*: repeated depth-first passes with an increasing f-cost threshold",
        "RBFS: keeps the best alternative path on the stack",
        "Beam search: keep the k best nodes at each level",
        "All of them trade optimality guarantees for memory"
      ], null, "Memory, not CPU, is what fails first on real problems."],

      ["Search", "Local search: hill climbing", [
        "Keep a single state and move to a better neighbour",
        "No path and no memory — good for enormous state spaces",
        "Gets stuck at local maxima and plateaus",
        "Random restarts are the cheap fix"
      ], null, "Use local search when the path does not matter, only the final state."],

      ["Search", "Simulated annealing", [
        "Accept worse moves with probability exp(−ΔE/T)",
        "Temperature T decreases over time",
        "Escapes local optima early, converges late",
        "Sensitive to the cooling schedule"
      ], null, "Annealing is hill climbing with a principled willingness to lose."],

      ["Games", "Adversarial search: minimax", [
        "Two players, alternating moves, zero-sum payoff",
        "MAX maximises the value; MIN minimises it",
        "Node value = best achievable outcome under optimal play",
        "Depth-limited with an evaluation function in practice"
      ], "search-tree", "Minimax assumes a perfect opponent — conservative, but safe."],

      ["Games", "Alpha–beta pruning", [
        "Skip branches that cannot affect the root value",
        "Same result as minimax, far fewer nodes",
        "Best case O(b^(d/2)) — effectively doubles the search depth",
        "Move ordering determines how much you gain"
      ], null, "Pruning is free optimality; always implement it."],

      ["Review", "Lecture 3 in one page", [
        "Formulate the problem before you search",
        "BFS for shallow goals, DFS for memory, UCS for weights",
        "A* is optimal with an admissible heuristic",
        "Local search for huge state spaces",
        "Minimax plus alpha–beta for games"
      ], "search-tree", "Memorise the complexity table in the notes — it is a standard exam question."]
    ],

    4: [
      ["ML", "Three learning paradigms", [
        "Supervised: labelled examples, predict a target",
        "Unsupervised: find structure without labels",
        "Reinforcement: learn from reward through interaction",
        "Semi- and self-supervised methods sit between them"
      ], "ml-pipeline", "The paradigm determines the data you must collect."],

      ["ML", "Features, labels and examples", [
        "Example = one row; features = inputs; label = target",
        "Feature engineering still beats model choice on tabular data",
        "Scaling matters for distance- and gradient-based methods",
        "Categorical encoding changes what the model can express"
      ], null, "Most performance gains in industry come from better features, not bigger models."],

      ["ML", "Train, validation, test", [
        "Train: fit the parameters",
        "Validation: choose hyperparameters and compare models",
        "Test: estimate generalisation once, at the very end",
        "Touching the test set repeatedly turns it into a validation set"
      ], null, "The test set is a budget you spend once."],

      ["ML", "k-fold cross-validation", [
        "Split into k folds; train on k−1, validate on the remaining one",
        "Average the k scores for a stable estimate",
        "k = 5 or 10 is standard",
        "Costs k times the training time"
      ], null, "Use cross-validation when data is scarce; a holdout when it is not."],

      ["ML", "Underfitting and overfitting", [
        "Underfit: high bias, poor on both train and test",
        "Overfit: low train error, high test error",
        "Fix underfitting with capacity, better features, longer training",
        "Fix overfitting with more data, regularisation, simpler models"
      ], "bias-variance", "Diagnose by comparing train and validation error, never by intuition."],

      ["ML", "The bias–variance decomposition", [
        "Expected error = bias² + variance + irreducible noise",
        "Bias falls with model complexity; variance rises",
        "The optimum is where total error is lowest",
        "Ensembles reduce variance; adding features can raise it"
      ], "bias-variance", "This single equation explains most model-selection decisions."],

      ["ML", "Regularisation", [
        "L2 (ridge) shrinks weights smoothly",
        "L1 (lasso) drives weights to zero — sparse feature selection",
        "λ controls the strength of the penalty",
        "Regularisation is a prior expressed as a cost"
      ], "regularization", "Regularise before you collect more data; it is cheaper."],

      ["ML", "Loss functions", [
        "Regression: mean squared error, mean absolute error",
        "Classification: cross-entropy",
        "MAE is robust to outliers; MSE punishes them heavily",
        "The loss must match the metric you actually care about"
      ], null, "A mismatch between loss and metric is a silent source of bad models."],

      ["ML", "Gradient descent, intuitively", [
        "Compute the gradient of the loss with respect to the parameters",
        "Step in the opposite direction, scaled by the learning rate",
        "Batch, mini-batch and stochastic variants",
        "Too large a step diverges; too small a step stalls"
      ], "gradient", "Every deep-learning optimiser is a refinement of this loop."],

      ["ML", "The accuracy trap", [
        "99% accuracy on a 1% positive class means predicting 'no' always",
        "Accuracy hides the asymmetry in the cost of errors",
        "Always report a confusion matrix",
        "Choose the metric before you look at the results"
      ], "confusion", "If someone reports only accuracy, ask for the base rate."],

      ["ML", "Precision, recall and F1", [
        "Precision: of the predicted positives, how many are correct",
        "Recall: of the actual positives, how many were found",
        "F1: the harmonic mean of the two",
        "The right balance depends on the cost of false positives versus false negatives"
      ], null, "Medical screening and spam filtering want opposite trade-offs."],

      ["ML", "ROC curves and AUC", [
        "Plot true-positive rate against false-positive rate across thresholds",
        "AUC = probability that a random positive scores above a random negative",
        "0.5 is chance; 1.0 is perfect ranking",
        "AUC ignores calibration and class balance"
      ], null, "AUC measures ranking quality, not the usefulness of a threshold."],

      ["ML", "A confusion matrix, worked", [
        "1,000 patients, 50 genuinely positive",
        "The model flags 60: 40 true positives and 20 false positives",
        "Precision 67%, recall 80%",
        "Ten cases missed — decide whether that is acceptable"
      ], "confusion", "Numbers make the trade-off arguable; percentages hide it."],

      ["ML", "Data leakage", [
        "Test information leaks into training through preprocessing",
        "Examples: scaling before splitting, target encoding on all data, duplicate rows",
        "Symptom: excellent validation performance, poor production performance",
        "Fix: fit every transform inside the training fold only"
      ], null, "Leakage is the most common reason a model fails after deployment."],

      ["ML", "Class imbalance", [
        "Resampling, class weights, threshold tuning",
        "Never resample before splitting the data",
        "Synthetic oversampling can distort the decision boundary",
        "Report per-class metrics, not a single average"
      ], null, "Imbalance is a data problem before it is an algorithm problem."],

      ["Review", "Lecture 4 in one page", [
        "Three paradigms; supervised learning is the workhorse",
        "Split, validate, then test once",
        "Bias–variance explains under- and overfitting",
        "Regularise, and match the loss to the metric",
        "Report precision, recall and a confusion matrix"
      ], "ml-pipeline", "You can now evaluate any classifier claim in this course."]
    ]
  };

  window.COURSE.lectures.forEach(function (lec) {
    const rows = EXTRA[lec.id];
    if (!rows) return;
    rows.forEach(function (r, i) {
      lec.slides.push({
        kicker: lec.id + "." + (10 + i) + " " + r[0],
        title: r[1],
        bullets: r[2],
        diagram: r[3] || undefined,
        note: r[4]
      });
    });
  });
})();

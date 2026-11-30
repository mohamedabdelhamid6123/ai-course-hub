/* ============================================================
   Course content — part 1 (course meta + lectures 1–4)
   All content in English, written for a university audience.
   ============================================================ */
window.COURSE = {
  code: "AI 201",
  title: "Introduction to Artificial Intelligence",
  subtitle: "From intelligent agents to foundation models — a one-semester foundation course",
  institution: "Faculty of Computers and Information",
  instructor: "Teaching Assistant, Department of Artificial Intelligence",
  term: "Semester 1 · 2026 / 2027",
  description:
    "A structured, self-paced introduction to artificial intelligence for undergraduate students. The course moves from the classical questions of the field to the engineering practices behind modern systems: agents, search, machine learning, neural networks, language models and responsible AI.",
  lectures: []
};

window.COURSE.lectures.push(
  {
    id: 1,
    title: "Foundations of Artificial Intelligence",
    subtitle: "Definitions, history and the questions that shaped the field",
    duration: "90 min",
    level: "Foundation",
    image: "assets/img/hero.jpg",
    icon: "spark",
    summary:
      "This opening lecture asks what we actually mean when we call a machine intelligent. We compare the four classical definitions of AI, follow the field from Turing's 1950 paper to today's foundation models, and separate the three nested fields that students often confuse: artificial intelligence, machine learning and deep learning. By the end, you should be able to place any new system you read about on a conceptual map instead of treating AI as a single undifferentiated technology.",
    objectives: [
      "Distinguish the four classical definitions of AI along the thinking–acting and humanly–rationally axes.",
      "Trace the major milestones of the field from 1950 to the present, including both AI winters.",
      "Explain the relationship between artificial intelligence, machine learning and deep learning.",
      "Summarise the Turing Test and the strongest philosophical objections to it.",
      "Identify realistic uses of AI inside academic research workflows."
    ],
    outline: [
      { title: "What is intelligence, and what is artificial?", detail: "Four definitions, two axes, and why the choice of definition changes the engineering." },
      { title: "A short history of the field", detail: "Dartmouth, the first winter, expert systems, the second winter, deep learning, foundation models." },
      { title: "AI, machine learning, deep learning", detail: "Why the three terms are nested rather than interchangeable." },
      { title: "Can we test intelligence?", detail: "The imitation game, the Chinese room, and the embodiment critique." },
      { title: "Types and levels of AI", detail: "Narrow, general and superintelligent; reactive, limited-memory, theory-of-mind and self-aware systems." },
      { title: "AI in the university", detail: "Where these methods already support research, teaching and administration." },
      { title: "Course roadmap", detail: "How the eight lectures fit together and how assessment works." }
    ],
    keyTerms: [
      { term: "Artificial Intelligence", term_ar: "الذكاء الاصطناعي", def: "The study of building systems that perceive, reason and act in ways we would call intelligent." },
      { term: "Machine Learning", def: "A subfield of AI in which behaviour is learned from data rather than explicitly programmed." },
      { term: "Deep Learning", def: "Machine learning with deep, multi-layer neural networks that learn representations automatically." },
      { term: "Turing Test", def: "A behavioural test of machine intelligence based on indistinguishability from a human in text conversation." },
      { term: "AI Winter", def: "A period of reduced funding and public interest following inflated expectations." },
      { term: "Narrow AI", def: "A system that performs well on a specific task or a bounded set of tasks." }
    ],
    slides: [
      {
        kicker: "Lecture 1",
        title: "Foundations of Artificial Intelligence",
        bullets: [
          "AI 201 · Introduction to Artificial Intelligence",
          "Faculty of Computers and Information · Department of AI",
          "90 minutes · 9 slides · 10-question quiz",
          "Learning outcome: place any AI system on a conceptual map"
        ],
        note: "Welcome. This lecture is deliberately conceptual — we build the vocabulary the rest of the course depends on."
      },
      {
        kicker: "1.1 Definitions",
        title: "Four definitions, two axes",
        bullets: [
          "<strong>Acting humanly</strong> — the Turing Test: behaviour indistinguishable from a human.",
          "<strong>Thinking humanly</strong> — cognitive modelling: replicate the actual reasoning process.",
          "<strong>Thinking rationally</strong> — laws of thought: formal logic and ideal inference.",
          "<strong>Acting rationally</strong> — the rational agent: maximise expected performance.",
          "Modern engineering overwhelmingly follows the fourth definition."
        ],
        note: "Each definition implies a different research programme — and a different way of measuring success."
      },
      {
        kicker: "1.2 The map",
        title: "AI, machine learning, deep learning",
        bullets: [
          "AI is the broad goal: perception, reasoning, planning, language, action.",
          "Machine learning is one route to that goal — learn a function from examples.",
          "Deep learning is machine learning with many stacked layers.",
          "Not all AI is learning: search, logic and planning are still central.",
          "Not all learning is deep: linear models remain strong baselines."
        ],
        diagram: "ai-venn",
        note: "The nested-circles picture is useful but incomplete: it hides symbolic AI, which sits outside machine learning entirely."
      },
      {
        kicker: "1.3 History",
        title: "Seventy-five years in five moments",
        bullets: [
          "1950 — Turing proposes the imitation game.",
          "1956 — the Dartmouth workshop names the field.",
          "1970s and late 1980s — two AI winters after unmet promises.",
          "1980s — expert systems bring AI into industry.",
          "2012 — AlexNet; 2017 — transformers; 2022 — instruction-tuned chat models."
        ],
        diagram: "timeline",
        note: "The pattern to notice is cyclical: a capability jump, exaggerated expectations, a funding collapse, then quiet consolidation."
      },
      {
        kicker: "1.4 Testing intelligence",
        title: "The Turing Test and its limits",
        bullets: [
          "A human judge converses by text with a machine and a hidden person.",
          "The machine passes if the judge cannot reliably tell them apart.",
          "It requires language, knowledge, reasoning and learning — but no body.",
          "It measures imitation, not understanding or truthfulness.",
          "Modern chat models pass casual versions of the test while still failing on reliability."
        ],
        note: "Turing replaced an unanswerable question — can machines think? — with an operational one. That move is the real contribution."
      },
      {
        kicker: "1.5 Philosophy",
        title: "The Chinese Room",
        bullets: [
          "Searle's argument: a person following rules in a locked room can produce perfect Chinese answers without understanding Chinese.",
          "Conclusion: passing a behavioural test does not establish understanding.",
          "Replies: the system as a whole may understand; understanding may be gradual.",
          "Embodiment critique: meaning may require interaction with a physical world.",
          "Practical takeaway: evaluate capability and evaluate trustworthiness separately."
        ],
        note: "We do not need to settle this debate to do good engineering — but we do need to avoid confusing fluent output with knowledge."
      },
      {
        kicker: "1.6 Taxonomy",
        title: "Types and levels of AI",
        bullets: [
          "<strong>Narrow AI</strong> — one domain, superhuman in places (translation, game play, protein folding).",
          "<strong>General AI</strong> — transfer across arbitrary tasks; does not exist today.",
          "<strong>Superintelligence</strong> — a hypothetical system far beyond human performance.",
          "Behavioural ladder: reactive → limited memory → theory of mind → self-aware.",
          "Every deployed system in 2026 is narrow, however general it feels."
        ],
        note: "Marketing language blurs these categories. Precise language is part of technical literacy."
      },
      {
        kicker: "1.7 Practice",
        title: "Where AI already helps academic work",
        bullets: [
          "Literature: screening abstracts, clustering a corpus, finding adjacent work.",
          "Data: cleaning, labelling assistance, exploratory analysis, simulation.",
          "Code: drafting analysis scripts, tests and documentation.",
          "Writing: structure, editing, translation — with disclosure.",
          "Never outsource verification, interpretation or ethical judgement."
        ],
        note: "Think of these tools as fast, confident research assistants who cannot be trusted with the final check."
      },
      {
        kicker: "1.8 Roadmap",
        title: "How this course is organised",
        bullets: [
          "1–3: foundations, agents and search — the classical core.",
          "4–6: machine learning, supervised algorithms, neural networks.",
          "7–8: language models and responsible AI.",
          "Each lecture: slides, key terms, 10-question quiz, readings and videos.",
          "Assessment: quiz average (40%), midterm (20%), final project (40%)."
        ],
        note: "The quiz after each lecture is formative: you may retake it, and the review page explains every answer."
      }
    ],
    quiz: [
      {
        q: "A system is designed to choose the action that maximises expected performance in its environment. Which classical definition of AI does this correspond to?",
        options: ["Acting humanly", "Thinking humanly", "Thinking rationally", "Acting rationally"],
        answer: 3,
        explain: "Acting rationally means selecting actions that maximise expected goal achievement given available information. It underlies the rational-agent approach used throughout modern AI."
      },
      {
        q: "In which year was the term artificial intelligence coined at the Dartmouth workshop?",
        options: ["1943", "1950", "1956", "1969"],
        answer: 2,
        explain: "The 1956 Dartmouth Summer Research Project is conventionally treated as the birth of the field and introduced the name artificial intelligence."
      },
      {
        q: "Which statement best describes the relationship between deep learning and machine learning?",
        options: [
          "They are synonyms used by different communities.",
          "Deep learning is a subfield of machine learning that uses multi-layer neural networks.",
          "Machine learning is a subfield of deep learning.",
          "Deep learning is a rule-based alternative to machine learning."
        ],
        answer: 1,
        explain: "Deep learning is a family of machine-learning methods based on neural networks with many layers, which learn representations rather than relying on hand-engineered features."
      },
      {
        q: "What is the core of Searle's Chinese Room objection to the Turing Test?",
        options: [
          "Machines cannot process language fast enough.",
          "Symbol manipulation according to rules does not imply understanding.",
          "Judges are too easy to deceive.",
          "Intelligence requires consciousness, which is measurable."
        ],
        answer: 1,
        explain: "Searle argues that following syntactic rules can produce correct answers without any semantic understanding, so behavioural indistinguishability is not sufficient evidence of a mind."
      },
      {
        q: "The term AI winter refers to:",
        options: [
          "A seasonal drop in computing performance.",
          "Periods of reduced funding and interest after expectations were not met.",
          "The hardware cooling required for large models.",
          "A ban on AI research in the 1970s."
        ],
        answer: 1,
        explain: "AI winters followed cycles of over-promising. Funding agencies and industry withdrew support when delivered systems fell short of public claims."
      },
      {
        q: "Which of the following is the clearest example of narrow AI?",
        options: [
          "A system that detects pneumonia in chest X-rays.",
          "A system that can learn any task a human can learn.",
          "A system with human-level self-awareness.",
          "A general-purpose robot with common sense."
        ],
        answer: 0,
        explain: "Narrow AI is competent within a bounded task. A radiology classifier is narrow even when it outperforms clinicians on that specific task."
      },
      {
        q: "In the four-view framework, thinking humanly is most closely associated with:",
        options: [
          "Formal logic and theorem proving",
          "Cognitive science and modelling human cognition",
          "Reinforcement learning from reward",
          "The imitation game"
        ],
        answer: 1,
        explain: "Thinking humanly means reproducing the actual mechanisms of human thought, which links AI to cognitive psychology and neuroscience."
      },
      {
        q: "Which capability is NOT required by the original Turing Test?",
        options: ["Natural language understanding", "Knowledge representation", "Physical locomotion", "Automated reasoning"],
        answer: 2,
        explain: "The test is text-only. Turing explicitly avoided requiring a body, which is exactly what the embodiment critique later challenged."
      },
      {
        q: "An expert system is best described as:",
        options: [
          "A neural network trained on expert demonstrations.",
          "A rule-based system that encodes domain knowledge as if–then rules.",
          "A search algorithm over a game tree.",
          "A clustering method for unlabelled data."
        ],
        answer: 1,
        explain: "Expert systems, dominant in the 1980s, encoded human expertise as explicit rules and an inference engine. They were knowledge-driven, not learned from data."
      },
      {
        q: "Which statement about today's large language models is most defensible?",
        options: [
          "They are general AI because they handle many tasks.",
          "They are narrow systems that generalise across language tasks but lack guaranteed reasoning.",
          "They understand language exactly as humans do.",
          "They cannot be evaluated empirically."
        ],
        answer: 1,
        explain: "Breadth across tasks is not the same as general intelligence. LLMs are trained for next-token prediction and show uneven, unguaranteed reasoning, so they remain narrow in the technical sense."
      }
    ],
    articles: [
      {
        title: "Computing Machinery and Intelligence",
        source: "Mind, 1950 · A. M. Turing",
        url: "https://academic.oup.com/mind/article/LIX/236/433/986238",
        note: "The original paper that introduced the imitation game. Read sections 1 and 6 for the test and the objections."
      },
      {
        title: "AI Index Report",
        source: "Stanford HAI · annual",
        url: "https://aiindex.stanford.edu/report/",
        note: "The best single source for current, citable numbers on AI research, investment and performance."
      },
      {
        title: "Artificial Intelligence: A Modern Approach — resources",
        source: "Russell & Norvig",
        url: "https://aima.cs.berkeley.edu/",
        note: "Companion site to the standard textbook, with exercises and code for the agent and search chapters."
      }
    ],
    videos: [
      {
        title: "What is Artificial Intelligence?",
        source: "Crash Course AI · Episode 1",
        url: "https://www.youtube.com/watch?v=a0_lo_GDcFw",
        note: "A 12-minute overview that matches this lecture's structure."
      },
      {
        title: "Crash Course Artificial Intelligence — full playlist",
        source: "YouTube",
        url: "https://www.youtube.com/playlist?list=PL8dPuuaLjXtO65LeD2p4_Sb5HZ2K9Ux8O",
        note: "Twenty short episodes covering the whole introductory syllabus."
      }
    ]
  },

  {
    id: 2,
    title: "Intelligent Agents",
    subtitle: "Rationality, environments and the architecture of action",
    duration: "90 min",
    level: "Foundation",
    image: null,
    icon: "agent",
    summary:
      "An agent is anything that perceives its environment through sensors and acts on it through actuators. This lecture turns that one sentence into an engineering method. We use the PEAS framework to specify a task before writing any code, classify environments along six dimensions, and then match each class of environment to an agent architecture — from a simple reflex controller to a learning agent that improves from experience.",
    objectives: [
      "Define agent, percept, percept sequence, agent function and agent program.",
      "Write a complete PEAS description for a non-trivial task.",
      "Classify an environment along six standard dimensions.",
      "Compare simple reflex, model-based, goal-based, utility-based and learning agents.",
      "Explain why rationality is not the same as omniscience."
    ],
    outline: [
      { title: "Agents and environments", detail: "Sensors, actuators, percept sequences and the difference between function and program." },
      { title: "Specifying the task with PEAS", detail: "Performance, Environment, Actuators, Sensors — worked examples." },
      { title: "Rationality", detail: "Expected performance, information available, and the limits of omniscience." },
      { title: "Six properties of environments", detail: "Observability, determinism, episodicity, dynamics, discreteness, number of agents." },
      { title: "Five agent architectures", detail: "From reflex rules to utility maximisation to learning." },
      { title: "Worked example", detail: "Designing a university advising agent end to end." }
    ],
    keyTerms: [
      { term: "Agent", def: "A system that perceives its environment and acts upon it to achieve goals." },
      { term: "Percept", def: "The content perceived at a given moment; the percept sequence is the full history." },
      { term: "PEAS", def: "Performance measure, Environment, Actuators, Sensors — a task specification template." },
      { term: "Rational agent", def: "An agent that selects the action expected to maximise its performance measure." },
      { term: "Fully observable", def: "The agent can access the complete state of the environment at each step." },
      { term: "Utility function", def: "A mapping from states to real numbers expressing preference." }
    ],
    slides: [
      {
        kicker: "Lecture 2",
        title: "Intelligent Agents",
        bullets: [
          "Perception, action and the loop that connects them",
          "PEAS: specify before you build",
          "Six environment properties, five architectures",
          "Rationality is bounded by information and time"
        ],
        note: "Everything in this course can be read as a design choice inside an agent."
      },
      {
        kicker: "2.1 Core vocabulary",
        title: "What exactly is an agent?",
        bullets: [
          "An agent perceives its environment through <strong>sensors</strong> and acts through <strong>actuators</strong>.",
          "The <strong>percept sequence</strong> is the complete history of everything perceived.",
          "The <strong>agent function</strong> maps percept sequences to actions — a mathematical ideal.",
          "The <strong>agent program</strong> is the concrete implementation running on an architecture.",
          "Agent = architecture + program."
        ],
        diagram: "agent-loop",
        note: "The function is what we want; the program is what we can afford to run."
      },
      {
        kicker: "2.2 Specification",
        title: "PEAS: four questions before any code",
        bullets: [
          "<strong>Performance</strong> — how do we measure success? (accuracy, cost, safety, comfort)",
          "<strong>Environment</strong> — what is the agent acting in? (roads, campus, web, hospital)",
          "<strong>Actuators</strong> — what actions can it take? (steering, speech, API calls)",
          "<strong>Sensors</strong> — what can it observe? (camera, keyboard, logs)",
          "A vague performance measure produces a technically correct but useless agent."
        ],
        diagram: "peas",
        note: "Example — an automated taxi: safety and trip time are performance; cameras, LiDAR and GPS are sensors."
      },
      {
        kicker: "2.3 Rationality",
        title: "Rational, not omniscient",
        bullets: [
          "Rationality depends on four things: the performance measure, prior knowledge, available actions, and the percept sequence.",
          "A rational agent maximises <strong>expected</strong> performance, not actual performance.",
          "Omniscience would require knowing the true outcome of every action — impossible in practice.",
          "Information gathering and exploration can be rational actions.",
          "Bounded rationality: good decisions within limited time and computation."
        ],
        note: "A rational agent can fail. What matters is that it chose the best available action given what it knew."
      },
      {
        kicker: "2.4 Environments",
        title: "Six properties that shape the design",
        bullets: [
          "<strong>Observable</strong> — full, partial or unobservable state.",
          "<strong>Deterministic</strong> — is the next state fully determined by the current state and action?",
          "<strong>Episodic</strong> — do decisions stand alone, or does history matter?",
          "<strong>Static / dynamic</strong> — does the world change while the agent deliberates?",
          "<strong>Discrete / continuous</strong> — countable states and actions, or real-valued?",
          "<strong>Single / multi-agent</strong> — is another agent optimising against you?"
        ],
        note: "Chess is fully observable, deterministic, sequential, static, discrete and two-player. Driving is almost the opposite on every axis."
      },
      {
        kicker: "2.5 Architectures",
        title: "Five ways to build an agent",
        bullets: [
          "<strong>Simple reflex</strong> — condition–action rules on the current percept.",
          "<strong>Model-based reflex</strong> — keeps internal state to handle partial observability.",
          "<strong>Goal-based</strong> — searches and plans towards an explicit goal.",
          "<strong>Utility-based</strong> — compares plans by expected utility, not just success.",
          "<strong>Learning</strong> — improves the other components from experience."
        ],
        note: "The right architecture is the simplest one that satisfies the environment properties."
      },
      {
        kicker: "2.6 Learning agents",
        title: "Four components of a learning agent",
        bullets: [
          "<strong>Performance element</strong> — selects actions; the part we normally call the agent.",
          "<strong>Critic</strong> — evaluates outcomes against a fixed performance standard.",
          "<strong>Learning element</strong> — uses the critic's feedback to change the agent.",
          "<strong>Problem generator</strong> — proposes exploratory actions that may look suboptimal now.",
          "The critic must be fixed: an agent that rewrites its own success criterion learns nothing useful."
        ],
        note: "Exploration is an investment. A purely greedy agent never discovers a better strategy."
      },
      {
        kicker: "2.7 Worked example",
        title: "A university advising agent",
        bullets: [
          "Performance: student progress, time to graduation, low error rate, student satisfaction.",
          "Environment: course catalogue, prerequisites, grades, timetable, regulations.",
          "Actuators: recommendations, warnings, generated study plans, escalation to a human advisor.",
          "Sensors: transcript, current registration, student messages, catalogue updates.",
          "Environment class: partially observable, stochastic, sequential, dynamic, mixed discrete–continuous, multi-agent."
        ],
        note: "Because the environment is partially observable and stochastic, a model-based utility agent with a human-in-the-loop is the defensible design."
      },
      {
        kicker: "2.8 Summary",
        title: "What to carry into the next lecture",
        bullets: [
          "Specify with PEAS before choosing an algorithm.",
          "Classify the environment; the classification determines the architecture.",
          "Rationality is about expectations under uncertainty, not perfection.",
          "Learning agents need a critic, exploration and a stable objective.",
          "Next: how goal-based agents actually find a sequence of actions — search."
        ],
        note: "Search is the engine inside every goal-based and planning agent."
      }
    ],
    quiz: [
      {
        q: "Which pair correctly completes the statement: an agent perceives through ___ and acts through ___?",
        options: ["actuators; sensors", "sensors; actuators", "sensors; effectors only", "percepts; programs"],
        answer: 1,
        explain: "Sensors provide percepts from the environment; actuators (effectors) change the environment. Reversing them is the most common exam error."
      },
      {
        q: "In PEAS, the letter A stands for:",
        options: ["Algorithm", "Actuators", "Agents", "Accuracy"],
        answer: 1,
        explain: "PEAS = Performance measure, Environment, Actuators, Sensors. Actuators are the means by which the agent acts."
      },
      {
        q: "An agent is rational when it:",
        options: [
          "Always chooses the action with the best actual outcome.",
          "Chooses the action expected to maximise performance given its percepts and knowledge.",
          "Knows the complete future state of the environment.",
          "Never makes a mistake."
        ],
        answer: 1,
        explain: "Rationality is defined over expectations and available information. Omniscience would require knowing actual outcomes, which no real agent can."
      },
      {
        q: "A chess-playing agent that must decide while its clock runs operates in which kind of environment?",
        options: ["Static", "Dynamic", "Episodic", "Unobservable"],
        answer: 1,
        explain: "The environment changes while the agent deliberates — the clock runs and the opponent may move — so it is dynamic (semi-dynamic in practice)."
      },
      {
        q: "Which agent architecture is specifically needed when the environment is only partially observable?",
        options: ["Simple reflex agent", "Model-based reflex agent", "Table-driven agent", "Random agent"],
        answer: 1,
        explain: "A model-based agent maintains internal state to track the unobserved parts of the world, which a pure reflex agent cannot do."
      },
      {
        q: "What distinguishes a utility-based agent from a goal-based agent?",
        options: [
          "It has no goals at all.",
          "It ranks multiple goal-satisfying plans by expected utility.",
          "It cannot learn.",
          "It only works in deterministic environments."
        ],
        answer: 1,
        explain: "Goal-based agents distinguish success from failure; utility-based agents also compare degrees of success, which matters when several plans reach the goal with different costs."
      },
      {
        q: "The critic in a learning agent is responsible for:",
        options: [
          "Generating random exploratory actions",
          "Evaluating how well the agent is doing against a fixed standard",
          "Storing the environment model",
          "Selecting the next action directly"
        ],
        answer: 1,
        explain: "The critic supplies the feedback signal. The learning element uses that signal to improve the performance element."
      },
      {
        q: "Which environment property makes an agent's job hardest in the following list?",
        options: ["Fully observable", "Deterministic", "Partially observable and stochastic", "Discrete"],
        answer: 2,
        explain: "Missing information plus unpredictable outcomes forces the agent to maintain beliefs and reason about probabilities rather than follow simple rules."
      },
      {
        q: "The problem generator in a learning agent exists to:",
        options: [
          "Produce exam questions for the user",
          "Suggest exploratory actions that may improve long-term performance",
          "Compile the agent program",
          "Detect hardware faults"
        ],
        answer: 1,
        explain: "Exploration is necessary because the agent cannot learn the value of untried actions without trying them."
      },
      {
        q: "Which statement about agent function and agent program is correct?",
        options: [
          "They are the same thing.",
          "The function is the mathematical mapping; the program is its implementation.",
          "The program is the specification; the function is the code.",
          "The function only applies to learning agents."
        ],
        answer: 1,
        explain: "The agent function is an abstract mapping from percept sequences to actions. The agent program is a concrete implementation that must run efficiently on an architecture."
      }
    ],
    articles: [
      {
        title: "Intelligent Agents — Chapter 2",
        source: "Russell & Norvig, Artificial Intelligence: A Modern Approach",
        url: "https://aima.cs.berkeley.edu/",
        note: "The canonical treatment of PEAS, environment properties and agent architectures."
      },
      {
        title: "Reinforcement Learning: An Introduction (2nd edition, free PDF)",
        source: "Sutton & Barto",
        url: "http://incompleteideas.net/book/the-book-2nd.html",
        note: "Chapter 3 formalises the agent–environment interaction as a Markov decision process."
      },
      {
        title: "Agent-based modelling: a practical introduction",
        source: "AnyLogic / academic primer",
        url: "https://en.wikipedia.org/wiki/Agent-based_model",
        note: "Useful contrast: agents in simulation modelling versus agents in AI."
      }
    ],
    videos: [
      {
        title: "Intelligent Agents — lecture",
        source: "YouTube",
        url: "https://www.youtube.com/results?search_query=intelligent+agents+PEAS+artificial+intelligence+lecture",
        note: "Several university lectures cover PEAS and environment properties; pick one that matches your textbook."
      },
      {
        title: "Russell & Norvig — chapter 2 overview",
        source: "YouTube",
        url: "https://www.youtube.com/results?search_query=Russell+Norvig+intelligent+agents+chapter+2",
        note: "Short walkthroughs of the agent taxonomy used in this lecture."
      }
    ]
  },

  {
    id: 3,
    title: "Problem Solving and Search",
    subtitle: "From problem formulation to A* and adversarial search",
    duration: "100 min",
    level: "Core",
    image: null,
    icon: "search",
    summary:
      "Search is the classical engine of AI. This lecture shows how to turn a messy real-world problem into five formal components, then how to explore the resulting state space efficiently. We compare uninformed strategies by completeness, optimality, time and space, derive A* from an admissible heuristic, and close with local search and adversarial search — the ideas behind route planning, scheduling and game engines.",
    objectives: [
      "Formulate a problem as states, actions, transition model, goal test and path cost.",
      "Compare BFS, DFS, uniform-cost and iterative deepening on four criteria.",
      "Explain admissibility and consistency, and prove why A* is optimal with an admissible heuristic.",
      "Choose between systematic, local and adversarial search for a given task.",
      "Apply minimax with alpha–beta pruning to a small game tree."
    ],
    outline: [
      { title: "Problem formulation", detail: "The five components, illustrated with the 8-puzzle and route planning." },
      { title: "Uninformed search", detail: "Breadth-first, depth-first, uniform-cost, iterative deepening." },
      { title: "Informed search", detail: "Greedy best-first, A*, and what makes a heuristic good." },
      { title: "Local search", detail: "Hill climbing, simulated annealing, genetic algorithms." },
      { title: "Adversarial search", detail: "Minimax, alpha–beta pruning, evaluation functions." },
      { title: "Worked example", detail: "Campus route planning with a real heuristic." }
    ],
    keyTerms: [
      { term: "State space", def: "The set of all states reachable from the initial state by any sequence of actions." },
      { term: "Frontier", def: "The set of nodes generated but not yet expanded." },
      { term: "Admissible heuristic", def: "A heuristic that never overestimates the true cost to the goal." },
      { term: "Consistent heuristic", def: "A heuristic satisfying h(n) ≤ c(n,n′) + h(n′); stronger than admissibility." },
      { term: "Minimax", def: "A decision rule for two-player zero-sum games that assumes optimal play by the opponent." },
      { term: "Alpha–beta pruning", def: "A technique that skips branches which cannot affect the final minimax decision." }
    ],
    slides: [
      {
        kicker: "Lecture 3",
        title: "Problem Solving and Search",
        bullets: [
          "Formulate, then explore",
          "Uninformed vs informed strategies",
          "Why A* is optimal",
          "Games: minimax and alpha–beta"
        ],
        note: "Search is the clearest example of AI as a science of algorithms rather than a single model."
      },
      {
        kicker: "3.1 Formulation",
        title: "Five components of a search problem",
        bullets: [
          "<strong>Initial state</strong> — where the agent starts.",
          "<strong>Actions</strong> — the legal moves available in a state.",
          "<strong>Transition model</strong> — the result of applying an action.",
          "<strong>Goal test</strong> — is this state a solution?",
          "<strong>Path cost</strong> — the cumulative cost of a solution path.",
          "A solution is a path from the initial state to a goal state."
        ],
        note: "Most of the engineering effort is here, not in the search algorithm. A bad formulation makes every algorithm slow."
      },
      {
        kicker: "3.2 Uninformed",
        title: "Four blind strategies",
        bullets: [
          "<strong>BFS</strong> — expands shallowest nodes; complete and optimal for unit costs; memory exponential.",
          "<strong>DFS</strong> — expands deepest nodes; memory linear; not optimal and can loop without a visited set.",
          "<strong>Uniform-cost</strong> — expands lowest path cost g(n); optimal for non-negative costs.",
          "<strong>Iterative deepening</strong> — repeated depth-limited DFS; combines BFS optimality with DFS memory.",
          "Choose by the shape of the tree and the memory you can afford."
        ],
        note: "Breadth-first is the default for shallow solutions; iterative deepening is the default when depth is unknown and memory is tight."
      },
      {
        kicker: "3.3 Informed",
        title: "A*: best-first with a cost estimate",
        bullets: [
          "Greedy best-first orders by h(n) — fast but not optimal.",
          "A* orders by <strong>f(n) = g(n) + h(n)</strong>: cost so far plus estimated cost to go.",
          "With an admissible heuristic, A* is optimal for tree search.",
          "With a consistent heuristic, A* is optimal for graph search without reopening nodes.",
          "The heuristic is where domain knowledge enters the algorithm."
        ],
        diagram: "search-tree",
        note: "A* is Dijkstra with a sense of direction. The heuristic prunes the frontier towards the goal."
      },
      {
        kicker: "3.4 Heuristics",
        title: "What makes a heuristic good",
        bullets: [
          "Admissible: never overestimates — required for optimality.",
          "Consistent: satisfies the triangle inequality — required for efficient graph search.",
          "Dominance: if h₂ ≥ h₁ everywhere and both are admissible, h₂ expands fewer nodes.",
          "For the 8-puzzle, Manhattan distance dominates misplaced tiles.",
          "A perfect heuristic collapses the search to the solution path."
        ],
        note: "Designing heuristics is usually a relaxed version of the problem: drop a constraint and solve the easier version."
      },
      {
        kicker: "3.5 Local search",
        title: "When the path does not matter",
        bullets: [
          "Use local search when only the final configuration matters, not the route.",
          "<strong>Hill climbing</strong> — move to the best neighbour; gets stuck in local optima.",
          "<strong>Simulated annealing</strong> — accept worse moves with a temperature that decays.",
          "<strong>Genetic algorithms</strong> — maintain a population, recombine and mutate.",
          "Applications: scheduling, timetabling, layout, hyperparameter tuning."
        ],
        note: "Random restarts are the cheapest fix for local optima and are surprisingly competitive."
      },
      {
        kicker: "3.6 Games",
        title: "Adversarial search",
        bullets: [
          "Minimax computes the value of a state assuming both players play optimally.",
          "Values propagate up the tree: max at your nodes, min at the opponent's.",
          "Alpha–beta pruning removes branches that cannot change the result.",
          "Move ordering makes pruning far more effective.",
          "Depth limits require an evaluation function that estimates non-terminal positions."
        ],
        note: "Pruning does not change the answer; it changes how much of the tree you must examine to get it."
      },
      {
        kicker: "3.7 Worked example",
        title: "Campus route planning",
        bullets: [
          "States: buildings and junctions. Actions: walkable edges. Cost: distance or time.",
          "Goal test: current node is the target building.",
          "Heuristic: straight-line distance divided by walking speed.",
          "Straight-line distance is admissible because no path is shorter than a straight line.",
          "Result: A* expands far fewer nodes than uniform-cost search."
        ],
        note: "The same formulation scales to road networks, robot motion planning and network routing."
      },
      {
        kicker: "3.8 Summary",
        title: "Choosing a search strategy",
        bullets: [
          "Formulate the problem before comparing algorithms.",
          "Uninformed search when you have no domain knowledge.",
          "A* when you can write an admissible heuristic.",
          "Local search when the path is irrelevant.",
          "Minimax with pruning for adversarial settings."
        ],
        note: "Next lecture: what to do when the state space is too large to enumerate — learn from data instead."
      }
    ],
    quiz: [
      {
        q: "Which of the following is NOT one of the five components of a search problem?",
        options: ["Initial state", "Transition model", "Learning rate", "Path cost"],
        answer: 2,
        explain: "Learning rate belongs to optimisation, not problem formulation. The five components are initial state, actions, transition model, goal test and path cost."
      },
      {
        q: "Breadth-first search is optimal when:",
        options: [
          "All step costs are equal (or non-negative and uniform).",
          "The heuristic is admissible.",
          "The graph contains cycles.",
          "The goal is at maximum depth."
        ],
        answer: 0,
        explain: "BFS finds the shallowest goal. That is cost-optimal only when every step costs the same; otherwise uniform-cost search is required."
      },
      {
        q: "The main memory advantage of depth-first search is that it stores:",
        options: [
          "The entire frontier",
          "Only the current path plus siblings",
          "All visited states",
          "The full search tree"
        ],
        answer: 1,
        explain: "DFS needs memory linear in depth, whereas BFS stores an exponential frontier. This is why iterative deepening is attractive."
      },
      {
        q: "A* evaluates nodes using:",
        options: ["h(n) only", "g(n) only", "f(n) = g(n) + h(n)", "f(n) = g(n) × h(n)"],
        answer: 2,
        explain: "A* combines the cost already paid, g(n), with the estimated remaining cost, h(n). Greedy best-first uses h(n) alone."
      },
      {
        q: "A heuristic is admissible if it:",
        options: [
          "Never overestimates the true cost to the goal.",
          "Is always zero.",
          "Is consistent but not optimal.",
          "Expands every node exactly once."
        ],
        answer: 0,
        explain: "Admissibility guarantees that A* never ignores a cheaper path, which is what makes tree-search A* optimal."
      },
      {
        q: "Which heuristic dominates for the 8-puzzle?",
        options: ["Number of misplaced tiles", "Manhattan distance", "Zero heuristic", "Number of moves made so far"],
        answer: 1,
        explain: "Manhattan distance is always at least as large as the misplaced-tile count and remains admissible, so it expands fewer nodes."
      },
      {
        q: "Simulated annealing differs from hill climbing mainly because it:",
        options: [
          "Always moves to a better neighbour",
          "Can accept worse moves early in the search",
          "Requires a heuristic function",
          "Guarantees the global optimum"
        ],
        answer: 1,
        explain: "Accepting worse moves with a decaying probability lets the search escape local optima. It improves the odds but does not guarantee optimality."
      },
      {
        q: "In minimax, values at nodes where it is the opponent's turn are:",
        options: ["Maximised", "Minimised", "Averaged", "Ignored"],
        answer: 1,
        explain: "The opponent is assumed to choose the move worst for you, so their nodes take the minimum of the children's values."
      },
      {
        q: "Alpha–beta pruning is correct because it:",
        options: [
          "Approximates the minimax value",
          "Skips branches that cannot influence the final decision",
          "Limits the search depth",
          "Uses a random evaluation function"
        ],
        answer: 1,
        explain: "Pruning only removes branches whose value cannot change the result at an ancestor, so the minimax value is unchanged."
      },
      {
        q: "Local search is the right choice when:",
        options: [
          "The path to the goal matters more than the goal itself.",
          "Only the final configuration matters and the state space is huge.",
          "The environment is adversarial.",
          "You need a complete and optimal solution."
        ],
        answer: 1,
        explain: "Local search keeps a single current state and improves it, which suits large combinatorial problems such as timetabling where the route is irrelevant."
      }
    ],
    articles: [
      {
        title: "A* Search — original 1968 paper",
        source: "Hart, Nilsson & Raphael",
        url: "https://ieeexplore.ieee.org/document/4082128",
        note: "The formal introduction of A* and admissibility. Dense but historically essential."
      },
      {
        title: "Red Blob Games — pathfinding visualisations",
        source: "redblobgames.com",
        url: "https://www.redblobgames.com/pathfinding/a-star/introduction.html",
        note: "The clearest interactive explanation of BFS, Dijkstra and A* available online."
      },
      {
        title: "Search — Chapter 3",
        source: "Russell & Norvig",
        url: "https://aima.cs.berkeley.edu/",
        note: "Reference for complexity tables, heuristic properties and game search."
      }
    ],
    videos: [
      {
        title: "A* (A Star) Search Algorithm",
        source: "Computerphile",
        url: "https://www.youtube.com/watch?v=ySN5Wnu88nE",
        note: "A short, intuitive walkthrough of how A* explores a grid."
      },
      {
        title: "MIT 6.034 Artificial Intelligence — search lectures",
        source: "MIT OpenCourseWare",
        url: "https://www.youtube.com/playlist?list=PLUl4u3cNGP63gFHB6xb-kVBiQHYe_4hSi",
        note: "Patrick Winston's classic lectures cover search, heuristics and games in depth."
      }
    ]
  },

  {
    id: 4,
    title: "Machine Learning Fundamentals",
    subtitle: "Learning from data without fooling yourself",
    duration: "100 min",
    level: "Core",
    image: "assets/img/ml-pipeline.jpg",
    icon: "chart",
    summary:
      "Machine learning replaces explicit rules with functions estimated from data. This lecture covers the vocabulary of the field, the difference between supervised, unsupervised and reinforcement learning, and the experimental discipline that separates a real result from an artefact: proper splits, cross-validation, awareness of leakage, and metrics that match the cost of errors. The emphasis is on judgement — most failures in applied ML are methodological, not mathematical.",
    objectives: [
      "State the Mitchell definition of learning and decide when ML is appropriate.",
      "Distinguish supervised, unsupervised, self-supervised and reinforcement learning.",
      "Design train/validation/test splits and k-fold cross-validation without leakage.",
      "Diagnose underfitting and overfitting using the bias–variance decomposition.",
      "Select evaluation metrics that reflect the real cost of errors."
    ],
    outline: [
      { title: "What machine learning is", detail: "Task, experience, performance — and when rules beat learning." },
      { title: "Four learning paradigms", detail: "Supervised, unsupervised, self-supervised, reinforcement." },
      { title: "Data discipline", detail: "Splits, stratification, cross-validation and leakage." },
      { title: "Bias and variance", detail: "Why models fail, and the shape of the error curve." },
      { title: "Regularisation", detail: "L1, L2, dropout, early stopping, more data." },
      { title: "Evaluation", detail: "Confusion matrix, precision, recall, F1, ROC-AUC, regression metrics." },
      { title: "A rigorous workflow", detail: "From problem statement to monitoring in production." }
    ],
    keyTerms: [
      { term: "Supervised learning", def: "Learning a mapping from inputs to labelled outputs." },
      { term: "Generalisation", def: "Performance on unseen data drawn from the same distribution." },
      { term: "Overfitting", def: "Low training error but high test error, caused by fitting noise." },
      { term: "Data leakage", def: "Information from the test set influencing training, producing optimistic results." },
      { term: "Cross-validation", def: "Rotating the validation fold across k partitions to estimate performance." },
      { term: "Precision", def: "Of the items predicted positive, the fraction that are truly positive." },
      { term: "Recall", def: "Of the items that are truly positive, the fraction that were found." }
    ],
    slides: [
      {
        kicker: "Lecture 4",
        title: "Machine Learning Fundamentals",
        bullets: [
          "Learning as function estimation",
          "Four paradigms, one workflow",
          "Bias, variance and the discipline of evaluation",
          "Metrics that match real costs"
        ],
        note: "This is the methodological heart of the course. Everything later inherits these habits."
      },
      {
        kicker: "4.1 Definition",
        title: "What machine learning actually is",
        bullets: [
          "Mitchell: a program learns from experience E with respect to task T and measure P if P improves with E.",
          "The output is a function, not a rule base.",
          "Use ML when rules are unknown, too complex, or must adapt.",
          "Prefer explicit rules when the logic is known and must be auditable.",
          "The hard part is defining T and P honestly."
        ],
        note: "A model that optimises the wrong metric is a very efficient way to fail."
      },
      {
        kicker: "4.2 Paradigms",
        title: "Four ways to learn",
        bullets: [
          "<strong>Supervised</strong> — labelled pairs; classification and regression.",
          "<strong>Unsupervised</strong> — structure only; clustering, dimensionality reduction.",
          "<strong>Self-supervised</strong> — labels generated from the data itself; the basis of modern language models.",
          "<strong>Reinforcement</strong> — learn a policy from reward through interaction.",
          "Semi-supervised sits between the first two when labels are scarce."
        ],
        note: "The paradigm determines what data you need, not how clever the model is."
      },
      {
        kicker: "4.3 Data discipline",
        title: "Splits, folds and leakage",
        bullets: [
          "Train to fit, validation to tune, test to report — once.",
          "k-fold cross-validation gives a more stable estimate on small datasets.",
          "Stratify classification splits to preserve class proportions.",
          "Split by group or time when records are not independent.",
          "Fit scalers, imputers and feature selectors on training data only."
        ],
        note: "Leakage is the most common reason a model looks excellent in a notebook and fails in production."
      },
      {
        kicker: "4.4 Error decomposition",
        title: "Bias, variance and the shape of error",
        bullets: [
          "High bias — the model is too simple; both training and test error are high.",
          "High variance — the model memorises; training error is low, test error is high.",
          "Total error = bias² + variance + irreducible noise.",
          "More data reduces variance; a richer model reduces bias.",
          "The goal is the complexity that minimises validation error."
        ],
        diagram: "bias-variance",
        note: "You cannot reduce irreducible noise. Knowing this prevents chasing impossible targets."
      },
      {
        kicker: "4.5 Control",
        title: "Regularisation and the practical fixes",
        bullets: [
          "L2 (ridge) shrinks weights smoothly; L1 (lasso) drives some to zero.",
          "Dropout randomly disables units during training.",
          "Early stopping halts when validation loss stops improving.",
          "Data augmentation and more data are usually the strongest remedies.",
          "Reduce capacity only after you have tried more data."
        ],
        diagram: "regularization",
        note: "Regularisation is a prior: it encodes the belief that simpler explanations are more likely to generalise."
      },
      {
        kicker: "4.6 Evaluation",
        title: "Metrics that match the cost of errors",
        bullets: [
          "Accuracy is misleading under class imbalance.",
          "Precision: how many predicted positives are correct.",
          "Recall: how many actual positives were found.",
          "F1 balances the two; ROC-AUC summarises ranking across thresholds.",
          "Regression: MAE for interpretability, RMSE for large errors, R² for explained variance."
        ],
        diagram: "confusion",
        note: "In medical screening, missing a case (false negative) usually costs more than a false alarm — so recall matters more than accuracy."
      },
      {
        kicker: "4.7 Workflow",
        title: "A workflow that survives review",
        bullets: [
          "1. State the decision the model will support and the cost of each error.",
          "2. Collect and document the data; check for representativeness.",
          "3. Split before any preprocessing.",
          "4. Establish a trivial baseline — majority class or linear model.",
          "5. Iterate on validation only; report on test once.",
          "6. Monitor drift and retrain after deployment."
        ],
        diagram: "ml-pipeline",
        note: "A baseline you can beat is worth more than a sophisticated model you cannot explain."
      },
      {
        kicker: "4.8 Summary",
        title: "The habits to keep",
        bullets: [
          "Define the task and the metric before the model.",
          "Split first; preprocess inside the training fold.",
          "Diagnose bias versus variance before tuning.",
          "Report more than one metric.",
          "Next: the algorithms themselves — from regression to ensembles."
        ],
        note: "Methodological discipline transfers across every algorithm you will ever use."
      }
    ],
    quiz: [
      {
        q: "According to Mitchell's definition, a program learns from experience E with respect to task T and measure P if:",
        options: [
          "It stores E in a database.",
          "Its performance P on T improves with E.",
          "It uses a neural network.",
          "It has fewer parameters than the data."
        ],
        answer: 1,
        explain: "Learning is defined by measurable improvement on a task through experience, not by the model family used."
      },
      {
        q: "Which paradigm generates its own labels from the structure of the data?",
        options: ["Supervised learning", "Unsupervised learning", "Self-supervised learning", "Reinforcement learning"],
        answer: 2,
        explain: "Self-supervised methods create prediction targets from the input itself, such as predicting the next token or a masked word."
      },
      {
        q: "Data leakage occurs when:",
        options: [
          "The test set is too small.",
          "Information from outside the training fold influences training.",
          "The model has too many layers.",
          "The learning rate is too high."
        ],
        answer: 1,
        explain: "Leakage lets the model see information it would not have at prediction time, producing optimistic estimates that do not survive deployment."
      },
      {
        q: "A model with low training error and high validation error most likely has:",
        options: ["High bias", "High variance", "Irreducible noise only", "A learning-rate bug"],
        answer: 1,
        explain: "That pattern is the signature of overfitting: the model has memorised the training set and does not generalise."
      },
      {
        q: "Which action is most likely to reduce variance?",
        options: ["Adding more training data", "Removing regularisation", "Increasing model depth", "Training for more epochs"],
        answer: 0,
        explain: "More data constrains the fitted function and reduces sensitivity to individual samples, which lowers variance."
      },
      {
        q: "L1 regularisation differs from L2 mainly because it:",
        options: [
          "Always improves accuracy",
          "Can drive some weights exactly to zero",
          "Only applies to neural networks",
          "Increases model capacity"
        ],
        answer: 1,
        explain: "The L1 penalty produces sparse solutions, which is useful for feature selection; L2 shrinks weights smoothly without zeroing them."
      },
      {
        q: "In a cancer screening model, which metric is usually most important?",
        options: ["Accuracy", "Precision", "Recall", "R²"],
        answer: 2,
        explain: "Missing a true case (false negative) is typically the most costly error, so recall — the fraction of true positives found — is prioritised."
      },
      {
        q: "Precision is defined as:",
        options: ["TP / (TP + FN)", "TP / (TP + FP)", "TN / (TN + FP)", "(TP + TN) / total"],
        answer: 1,
        explain: "Precision answers: of everything we flagged as positive, how much was actually positive? Recall uses TP + FN instead."
      },
      {
        q: "Why should preprocessing such as scaling be fitted only on the training fold?",
        options: [
          "It is faster.",
          "Otherwise statistics from validation or test data leak into training.",
          "Scaling is not needed for trees.",
          "It reduces the number of features."
        ],
        answer: 1,
        explain: "Computing means or ranges on the full dataset leaks distributional information from the evaluation data, inflating measured performance."
      },
      {
        q: "The first model you should build for a new problem is:",
        options: [
          "The largest available neural network",
          "A trivial baseline such as the majority class or a linear model",
          "An ensemble of ten models",
          "A model with no validation split"
        ],
        answer: 1,
        explain: "A baseline tells you whether the problem is hard at all and gives a reference point that any complexity must justify."
      }
    ],
    articles: [
      {
        title: "Machine Learning Crash Course",
        source: "Google Developers",
        url: "https://developers.google.com/machine-learning/crash-course",
        note: "Free, well-illustrated modules on generalisation, overfitting and evaluation."
      },
      {
        title: "The Elements of Statistical Learning (free PDF)",
        source: "Hastie, Tibshirani & Friedman",
        url: "https://hastie.su.domains/ElemStatLearn/",
        note: "Chapter 7 is the definitive treatment of bias–variance and model assessment."
      },
      {
        title: "scikit-learn — model evaluation guide",
        source: "scikit-learn documentation",
        url: "https://scikit-learn.org/stable/modules/model_evaluation.html",
        note: "Practical reference for every metric discussed in this lecture, with code."
      }
    ],
    videos: [
      {
        title: "StatQuest — Machine Learning fundamentals",
        source: "StatQuest with Josh Starmer",
        url: "https://www.youtube.com/playlist?list=PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF",
        note: "Short, visual explanations of bias–variance, cross-validation and metrics."
      },
      {
        title: "Andrew Ng — Machine Learning course",
        source: "Stanford / Coursera",
        url: "https://www.youtube.com/playlist?list=PLLssT5z_DsK-h9vYZkQkYNWcItqhlRJLN",
        note: "The classic introduction; lectures 1–4 align closely with this material."
      }
    ]
  }
);

/* ============================================================
   Course content — part 2 (lectures 5–8)
   ============================================================ */
window.COURSE.lectures.push(
  {
    id: 5,
    title: "Supervised Learning Algorithms",
    subtitle: "Regression, neighbours, trees, margins and ensembles",
    duration: "110 min",
    level: "Core",
    image: null,
    icon: "layers",
    summary:
      "This lecture builds the working vocabulary of supervised learning. We start from linear regression and gradient descent, move to logistic regression for classification, then examine three very different inductive biases: instance-based learning with k-nearest neighbours, recursive partitioning with decision trees, and maximum-margin separation with support vector machines. We finish with ensembles, which are usually the strongest classical models in practice, and a decision guide for choosing among them.",
    objectives: [
      "Derive the least-squares solution and explain gradient descent for linear regression.",
      "Explain how logistic regression turns a linear score into a probability.",
      "Describe the inductive bias of kNN, decision trees and SVMs.",
      "Interpret information gain and Gini impurity in tree construction.",
      "Choose an algorithm based on data size, dimensionality, interpretability and training cost."
    ],
    outline: [
      { title: "Linear regression", detail: "Least squares, residuals, assumptions and interpretation." },
      { title: "Gradient descent", detail: "Learning rate, batch vs stochastic, convergence." },
      { title: "Logistic regression", detail: "The sigmoid, log-odds and decision boundaries." },
      { title: "k-nearest neighbours", detail: "Distance metrics, choosing k, the curse of dimensionality." },
      { title: "Decision trees", detail: "Entropy, information gain, Gini, pruning." },
      { title: "Ensembles", detail: "Bagging, random forests, boosting and stacking." },
      { title: "Support vector machines", detail: "Margins, support vectors and the kernel trick." },
      { title: "Choosing an algorithm", detail: "A practical decision guide." }
    ],
    keyTerms: [
      { term: "Residual", def: "The difference between an observed value and the model's prediction." },
      { term: "Sigmoid", def: "A function mapping any real number to a probability between 0 and 1." },
      { term: "Inductive bias", def: "The assumptions a learning algorithm makes to generalise beyond the training data." },
      { term: "Information gain", def: "The reduction in entropy obtained by splitting on an attribute." },
      { term: "Bagging", def: "Training models on bootstrap samples and averaging their predictions." },
      { term: "Support vector", def: "A training point lying on or inside the margin, which determines the separating hyperplane." }
    ],
    slides: [
      {
        kicker: "Lecture 5",
        title: "Supervised Learning Algorithms",
        bullets: [
          "Five families, five different assumptions",
          "From least squares to maximum margin",
          "Why ensembles usually win",
          "How to choose in practice"
        ],
        note: "Every algorithm here is a different answer to the same question: what does a good hypothesis look like?"
      },
      {
        kicker: "5.1 Regression",
        title: "Linear regression",
        bullets: [
          "Model: ŷ = w₀ + w₁x₁ + … + wₙxₙ.",
          "Objective: minimise the sum of squared residuals.",
          "Closed-form solution: w = (XᵀX)⁻¹Xᵀy — expensive for many features.",
          "Coefficients are interpretable as marginal effects, given the model is correct.",
          "Assumptions: linearity, independent errors, homoscedasticity, limited collinearity."
        ],
        note: "Always inspect residuals. A high R² with structured residuals means the functional form is wrong."
      },
      {
        kicker: "5.2 Optimisation",
        title: "Gradient descent",
        bullets: [
          "Update: θ ← θ − η∇L(θ), where η is the learning rate.",
          "Batch gradient descent uses all data per step; stochastic uses one sample; mini-batch uses a subset.",
          "Too large η diverges; too small η converges slowly.",
          "Feature scaling makes the loss surface better conditioned.",
          "Modern optimisers (momentum, Adam) adapt per-parameter step sizes."
        ],
        diagram: "gradient",
        note: "Gradient descent is the workhorse behind almost every neural network trained today."
      },
      {
        kicker: "5.3 Classification",
        title: "Logistic regression",
        bullets: [
          "Compute a linear score z = wᵀx + b.",
          "Map it to a probability with the sigmoid: σ(z) = 1 / (1 + e⁻ᶻ).",
          "Decision boundary at p = 0.5 is a hyperplane — linear in the input space.",
          "Trained by minimising log loss (cross-entropy), not squared error.",
          "Outputs are calibrated probabilities, which makes thresholding explicit."
        ],
        note: "Logistic regression is still the correct baseline for most binary classification problems."
      },
      {
        kicker: "5.4 Instance-based",
        title: "k-nearest neighbours",
        bullets: [
          "Store the training set; predict by majority vote or average of the k nearest points.",
          "No training phase — all cost is at inference time.",
          "k controls the bias–variance trade-off: small k is noisy, large k is smooth.",
          "Requires a distance metric and feature scaling.",
          "Degrades in high dimensions — the curse of dimensionality."
        ],
        diagram: "knn",
        note: "kNN is a good sanity check: if a complex model cannot beat it, something is wrong."
      },
      {
        kicker: "5.5 Trees",
        title: "Decision trees",
        bullets: [
          "Recursively split the feature space to maximise label purity.",
          "Entropy H(S) = −Σ p log₂ p; information gain is the entropy reduction.",
          "Gini impurity is a cheaper alternative used by CART.",
          "Deep trees overfit; pre-pruning and post-pruning control complexity.",
          "Highly interpretable, unstable, and poor at smooth functions."
        ],
        diagram: "tree-model",
        note: "A single tree is a great explanation tool and a mediocre predictor. Ensembles fix the second part."
      },
      {
        kicker: "5.6 Ensembles",
        title: "Many weak models, one strong model",
        bullets: [
          "<strong>Bagging</strong> — train on bootstrap samples and average; reduces variance.",
          "<strong>Random forest</strong> — bagging plus random feature subsets; decorrelates trees.",
          "<strong>Boosting</strong> — fit sequential models to the residual errors; reduces bias.",
          "Gradient boosting (XGBoost, LightGBM) dominates tabular data competitions.",
          "Stacking learns a meta-model over base-model predictions."
        ],
        note: "Random forests are hard to beat with default settings; gradient boosting is usually better after tuning."
      },
      {
        kicker: "5.7 Margins",
        title: "Support vector machines",
        bullets: [
          "Find the hyperplane that maximises the margin between classes.",
          "Only support vectors determine the boundary — the solution is sparse.",
          "Soft margin with parameter C trades margin width against training errors.",
          "The kernel trick maps data implicitly into higher dimensions (RBF, polynomial).",
          "Strong in high dimensions with few samples; expensive on very large datasets."
        ],
        diagram: "svm",
        note: "SVMs were the dominant classifier before deep learning and remain excellent for small, high-dimensional data."
      },
      {
        kicker: "5.8 Decision guide",
        title: "Which algorithm should you try first?",
        bullets: [
          "Tabular, medium size, need interpretability → logistic regression or a shallow tree.",
          "Tabular, accuracy matters most → gradient boosting.",
          "Small, high-dimensional, sparse → linear SVM or logistic regression with regularisation.",
          "Non-linear boundaries, moderate data → random forest or RBF SVM.",
          "Images, audio, text at scale → deep learning (next lecture).",
          "Always start with a baseline and a validation protocol."
        ],
        note: "There is no best algorithm in general — only a best algorithm for a data regime and a constraint."
      }
    ],
    quiz: [
      {
        q: "Linear regression is typically trained by minimising:",
        options: ["The sum of squared residuals", "Cross-entropy", "The margin", "Gini impurity"],
        answer: 0,
        explain: "Ordinary least squares minimises the sum of squared differences between observed and predicted values."
      },
      {
        q: "In gradient descent, a learning rate that is too large typically causes:",
        options: ["Slow but stable convergence", "Divergence or oscillation", "Overfitting only", "Feature leakage"],
        answer: 1,
        explain: "Oversized steps can jump across the minimum and increase the loss, sometimes diverging entirely."
      },
      {
        q: "Logistic regression produces:",
        options: ["Unbounded real-valued outputs", "Probabilities via the sigmoid function", "A tree of rules", "Cluster assignments"],
        answer: 1,
        explain: "The sigmoid maps a linear score to (0,1), which is interpreted as the probability of the positive class."
      },
      {
        q: "Increasing k in k-nearest neighbours generally:",
        options: ["Increases variance and decreases bias", "Decreases variance and increases bias", "Has no effect on the decision boundary", "Removes the need for scaling"],
        answer: 1,
        explain: "A larger neighbourhood averages more points, producing a smoother boundary: lower variance, higher bias."
      },
      {
        q: "Information gain in a decision tree measures:",
        options: ["The depth of the tree", "The reduction in entropy after a split", "The number of leaves", "The training accuracy"],
        answer: 1,
        explain: "Information gain is the difference between the entropy before the split and the weighted entropy after it."
      },
      {
        q: "Random forests reduce variance primarily by:",
        options: [
          "Boosting weak learners sequentially",
          "Averaging trees trained on bootstrap samples with random feature subsets",
          "Increasing tree depth",
          "Removing regularisation"
        ],
        answer: 1,
        explain: "Averaging many decorrelated trees cancels much of the individual variance while keeping bias low."
      },
      {
        q: "Boosting differs from bagging because it:",
        options: [
          "Trains models independently in parallel",
          "Trains models sequentially, each focusing on previous errors",
          "Uses only linear models",
          "Requires no labels"
        ],
        answer: 1,
        explain: "Boosting fits each new model to the residual errors of the ensemble so far, reducing bias."
      },
      {
        q: "Support vectors are:",
        options: [
          "All training points",
          "The points on or inside the margin that determine the hyperplane",
          "The weights of the model",
          "The misclassified test points"
        ],
        answer: 1,
        explain: "Points far from the boundary do not affect the solution; only the support vectors constrain the maximum-margin hyperplane."
      },
      {
        q: "The kernel trick allows an SVM to:",
        options: [
          "Train without labels",
          "Learn non-linear boundaries without explicitly computing high-dimensional coordinates",
          "Reduce the number of features to one",
          "Guarantee zero training error"
        ],
        answer: 1,
        explain: "Kernels compute inner products in a higher-dimensional space implicitly, enabling non-linear separation at manageable cost."
      },
      {
        q: "For a medium-sized tabular dataset where accuracy is the priority, the strongest default is usually:",
        options: ["kNN with k = 1", "A single unpruned tree", "Gradient boosting", "A very deep neural network"],
        answer: 2,
        explain: "Gradient-boosted trees consistently perform best on structured tabular data and require less tuning than deep networks."
      }
    ],
    articles: [
      {
        title: "An Introduction to Statistical Learning (free PDF)",
        source: "James, Witten, Hastie & Tibshirani",
        url: "https://www.statlearning.com/",
        note: "Chapters 3–8 cover every algorithm in this lecture with worked examples in R."
      },
      {
        title: "XGBoost: A Scalable Tree Boosting System",
        source: "Chen & Guestrin, 2016",
        url: "https://arxiv.org/abs/1603.02754",
        note: "The paper behind the most widely used tabular model in industry."
      },
      {
        title: "A Tutorial on Support Vector Machines",
        source: "Burges, 1998",
        url: "https://link.springer.com/article/10.1023/A:1009715923555",
        note: "Still the clearest derivation of margins and kernels."
      }
    ],
    videos: [
      {
        title: "StatQuest — decision trees, random forests, boosting",
        source: "StatQuest with Josh Starmer",
        url: "https://www.youtube.com/playlist?list=PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9",
        note: "Visual, example-driven explanations of the ensemble methods in this lecture."
      },
      {
        title: "Support Vector Machines — full lecture",
        source: "MIT OpenCourseWare",
        url: "https://www.youtube.com/results?search_query=MIT+support+vector+machines+lecture",
        note: "A rigorous treatment of margins, duality and kernels."
      }
    ]
  },

  {
    id: 6,
    title: "Neural Networks and Deep Learning",
    subtitle: "From a single neuron to modern architectures",
    duration: "110 min",
    level: "Advanced",
    image: "assets/img/neural-net.jpg",
    icon: "network",
    summary:
      "This lecture builds a neural network from first principles. We start with the perceptron and its limits, stack neurons into a multilayer perceptron, and follow a batch of data through forward propagation, a loss function and backpropagation. We then examine the practical machinery that makes training work — activation functions, optimisers, initialisation, normalisation and regularisation — and close with the architectural families that dominate modern practice: convolutional, recurrent and transformer networks.",
    objectives: [
      "Explain the perceptron and why non-linear activation functions are necessary.",
      "Trace forward propagation through a small multilayer network by hand.",
      "Derive the role of backpropagation in computing gradients.",
      "Select activation functions, optimisers and regularisation for a given problem.",
      "Match convolutional, recurrent and transformer architectures to data types."
    ],
    outline: [
      { title: "Perceptron to MLP", detail: "Linear limits, hidden layers, universal approximation." },
      { title: "Activation functions", detail: "Sigmoid, tanh, ReLU, GELU and the vanishing-gradient problem." },
      { title: "Forward propagation", detail: "Matrix shapes and a worked numerical example." },
      { title: "Loss and backpropagation", detail: "The chain rule applied to a computational graph." },
      { title: "Optimisation", detail: "SGD, momentum, Adam, learning-rate schedules." },
      { title: "Regularisation", detail: "Dropout, batch normalisation, weight decay, early stopping." },
      { title: "Architectures", detail: "CNNs for images, RNNs for sequences, transformers for everything." }
    ],
    keyTerms: [
      { term: "Perceptron", def: "A linear threshold unit; the simplest trainable neuron model." },
      { term: "Activation function", def: "A non-linear function applied to a neuron's weighted sum." },
      { term: "Backpropagation", def: "Reverse-mode automatic differentiation of the loss with respect to every parameter." },
      { term: "Epoch", def: "One complete pass over the training dataset." },
      { term: "Dropout", def: "Randomly zeroing activations during training to reduce co-adaptation." },
      { term: "Vanishing gradient", def: "Gradients shrinking towards zero in deep networks, slowing learning." }
    ],
    slides: [
      {
        kicker: "Lecture 6",
        title: "Neural Networks and Deep Learning",
        bullets: [
          "One neuron, then many",
          "Forward pass, loss, backward pass",
          "What actually makes training stable",
          "Three architecture families"
        ],
        note: "Deep learning is not magic: it is function composition plus gradient descent at scale."
      },
      {
        kicker: "6.1 From neuron to network",
        title: "The perceptron and its limit",
        bullets: [
          "A perceptron computes y = step(wᵀx + b).",
          "It can represent linearly separable functions only — XOR is impossible.",
          "Stacking layers with non-linear activations removes that limitation.",
          "A hidden layer learns intermediate features; depth composes features hierarchically.",
          "Universal approximation: one wide hidden layer suffices in theory, not in practice."
        ],
        diagram: "perceptron",
        note: "The XOR problem is the historical reason neural networks needed hidden layers."
      },
      {
        kicker: "6.2 Architecture",
        title: "Multilayer perceptrons",
        bullets: [
          "Each layer: z = Wx + b, then a = φ(z).",
          "Width is the number of units per layer; depth is the number of layers.",
          "Parameters grow with the product of adjacent layer sizes.",
          "Output layer depends on the task: linear for regression, sigmoid for binary, softmax for multiclass.",
          "Depth trades interpretability for representational power."
        ],
        diagram: "mlp",
        note: "A two-layer network can approximate any continuous function, but may need exponentially many units."
      },
      {
        kicker: "6.3 Activations",
        title: "Choosing a non-linearity",
        bullets: [
          "Sigmoid: smooth, bounded, saturates — causes vanishing gradients.",
          "tanh: zero-centred, still saturating.",
          "ReLU: max(0, z) — cheap, sparse, the default for hidden layers.",
          "Leaky ReLU and GELU address dead units and smoothness.",
          "Never use a linear activation in a hidden layer: the network collapses to a single linear map."
        ],
        note: "Without non-linearity, stacking a hundred layers is mathematically identical to one linear layer."
      },
      {
        kicker: "6.4 Forward pass",
        title: "Following the data",
        bullets: [
          "Input batch X has shape (batch, features).",
          "Layer 1: Z₁ = XW₁ + b₁, A₁ = ReLU(Z₁).",
          "Layer 2: Z₂ = A₁W₂ + b₂, output = softmax(Z₂).",
          "Loss compares the output distribution with the one-hot target.",
          "Every operation is a node in a computational graph."
        ],
        note: "Shape errors cause most beginner bugs. Write the dimensions next to every layer."
      },
      {
        kicker: "6.5 Learning",
        title: "Backpropagation",
        bullets: [
          "Compute the loss, then the gradient of the loss with respect to every parameter.",
          "The chain rule propagates gradients backwards from the output layer.",
          "Reverse-mode differentiation costs roughly one forward pass.",
          "Gradients tell you the direction of steepest increase; step the opposite way.",
          "Frameworks build the graph automatically — you design the architecture."
        ],
        note: "Backpropagation is not a learning rule; it is an efficient way to compute derivatives."
      },
      {
        kicker: "6.6 Optimisation",
        title: "Making training converge",
        bullets: [
          "SGD uses a mini-batch estimate of the gradient.",
          "Momentum accumulates past gradients to damp oscillation.",
          "Adam adapts a per-parameter learning rate using first and second moments.",
          "Learning-rate schedules (warm-up, cosine decay) matter as much as the optimiser.",
          "Monitor training and validation loss together, every epoch."
        ],
        diagram: "gradient",
        note: "If the loss is not decreasing, check the learning rate before changing the architecture."
      },
      {
        kicker: "6.7 Regularisation",
        title: "Preventing memorisation",
        bullets: [
          "Weight decay penalises large parameters.",
          "Dropout randomly disables units during training.",
          "Batch normalisation stabilises and accelerates training.",
          "Early stopping selects the epoch with the best validation loss.",
          "Data augmentation is often the highest-return intervention."
        ],
        note: "Regularisation is not optional at scale: modern networks can memorise a random labelling of the training set."
      },
      {
        kicker: "6.8 Architectures",
        title: "Three families",
        bullets: [
          "<strong>CNN</strong> — local receptive fields and weight sharing; the right prior for images.",
          "<strong>RNN / LSTM</strong> — sequential state; largely superseded by attention for long sequences.",
          "<strong>Transformer</strong> — self-attention over all positions; parallel and scalable.",
          "Architecture encodes a prior about the data; choose the prior that matches the structure.",
          "Next lecture: transformers in depth, for language."
        ],
        note: "The transformer's parallelism, not just its accuracy, is why it replaced recurrent models at scale."
      }
    ],
    quiz: [
      {
        q: "Why can a single perceptron not solve the XOR problem?",
        options: [
          "It has too many parameters.",
          "XOR is not linearly separable.",
          "It uses a sigmoid activation.",
          "It cannot be trained with gradient descent."
        ],
        answer: 1,
        explain: "A perceptron defines a single linear boundary. XOR requires two boundaries, which is why hidden layers are necessary."
      },
      {
        q: "The purpose of a non-linear activation function is to:",
        options: [
          "Reduce the number of parameters",
          "Allow the network to represent non-linear functions",
          "Normalise the input data",
          "Prevent overfitting"
        ],
        answer: 1,
        explain: "Without non-linearity, any composition of layers reduces to a single linear transformation."
      },
      {
        q: "Backpropagation computes:",
        options: [
          "The forward output of the network",
          "Gradients of the loss with respect to the parameters",
          "The optimal architecture",
          "The training accuracy"
        ],
        answer: 1,
        explain: "It applies the chain rule in reverse through the computational graph to obtain parameter gradients."
      },
      {
        q: "A vanishing gradient is most associated with:",
        options: ["ReLU activations", "Saturating activations such as sigmoid in deep networks", "Large batch sizes", "Dropout"],
        answer: 1,
        explain: "Sigmoid derivatives are at most 0.25, so repeated multiplication across layers shrinks gradients exponentially."
      },
      {
        q: "ReLU is popular mainly because it:",
        options: [
          "Is bounded between 0 and 1",
          "Has a constant gradient for positive inputs, avoiding saturation",
          "Guarantees convex loss",
          "Eliminates the need for regularisation"
        ],
        answer: 1,
        explain: "For positive inputs the gradient is exactly 1, which keeps gradients from shrinking through many layers."
      },
      {
        q: "Dropout works by:",
        options: [
          "Removing training examples",
          "Randomly disabling units during training",
          "Pruning the dataset",
          "Reducing the learning rate"
        ],
        answer: 1,
        explain: "Randomly dropping activations prevents units from co-adapting and acts as an ensemble over subnetworks."
      },
      {
        q: "Which output activation is appropriate for multiclass classification?",
        options: ["Linear", "Sigmoid", "Softmax", "ReLU"],
        answer: 2,
        explain: "Softmax converts a vector of scores into a probability distribution over mutually exclusive classes."
      },
      {
        q: "Convolutional layers are particularly suited to images because they:",
        options: [
          "Have no parameters",
          "Exploit local spatial structure and share weights across positions",
          "Process pixels one at a time sequentially",
          "Require fixed image sizes"
        ],
        answer: 1,
        explain: "Weight sharing and local receptive fields encode translation equivariance and drastically reduce parameters."
      },
      {
        q: "Adam differs from plain SGD because it:",
        options: [
          "Uses second-order derivatives exactly",
          "Adapts per-parameter step sizes using running moment estimates",
          "Requires no learning rate",
          "Only works for convolutional networks"
        ],
        answer: 1,
        explain: "Adam maintains moving averages of gradients and squared gradients, giving each parameter its own effective learning rate."
      },
      {
        q: "The most reliable sign of overfitting during training is:",
        options: [
          "Training loss decreases while validation loss increases",
          "Both losses decrease",
          "Both losses are constant",
          "The learning rate is small"
        ],
        answer: 0,
        explain: "Divergence between falling training loss and rising validation loss means the model is fitting noise."
      }
    ],
    articles: [
      {
        title: "Neural Networks and Deep Learning (free online book)",
        source: "Michael Nielsen",
        url: "http://neuralnetworksanddeeplearning.com/",
        note: "The best first-principles explanation of backpropagation, with runnable code."
      },
      {
        title: "Deep Learning (free online book)",
        source: "Goodfellow, Bengio & Courville",
        url: "https://www.deeplearningbook.org/",
        note: "Chapters 6–9 cover feedforward networks, regularisation and optimisation rigorously."
      },
      {
        title: "Attention Is All You Need",
        source: "Vaswani et al., 2017",
        url: "https://arxiv.org/abs/1706.03762",
        note: "The transformer paper. Read section 3 for the architecture."
      }
    ],
    videos: [
      {
        title: "But what is a neural network?",
        source: "3Blue1Brown",
        url: "https://www.youtube.com/watch?v=aircAruvnKk",
        note: "The clearest visual introduction to neurons, layers and weights."
      },
      {
        title: "Neural Networks — full playlist",
        source: "3Blue1Brown",
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
        note: "Continues into gradient descent and backpropagation with animations."
      }
    ]
  },

  {
    id: 7,
    title: "Natural Language Processing and Large Language Models",
    subtitle: "Tokens, attention, pretraining and the limits of fluency",
    duration: "110 min",
    level: "Advanced",
    image: "assets/img/nlp.jpg",
    icon: "language",
    summary:
      "Language is the domain where AI has changed most visibly. This lecture follows the pipeline from raw text to tokens and embeddings, explains why attention replaced recurrence, and walks through the transformer block that underlies modern language models. We then cover the training lifecycle — pretraining, supervised fine-tuning and preference alignment — and the practical techniques of prompting and retrieval augmentation. The lecture ends with an honest account of failure modes: hallucination, contamination, context limits and the difficulty of evaluation.",
    objectives: [
      "Describe a standard NLP pipeline from tokenisation to prediction.",
      "Compare bag-of-words, TF-IDF and contextual embeddings.",
      "Explain self-attention and why it scales better than recurrence.",
      "Distinguish pretraining, fine-tuning and preference alignment.",
      "Identify the main failure modes of large language models and how to mitigate them."
    ],
    outline: [
      { title: "The NLP pipeline", detail: "Normalisation, tokenisation, subwords, special tokens." },
      { title: "Representing text", detail: "Bag-of-words, TF-IDF, static and contextual embeddings." },
      { title: "Attention", detail: "Queries, keys, values and multi-head self-attention." },
      { title: "The transformer block", detail: "Residual streams, layer norm, feed-forward layers." },
      { title: "Training lifecycle", detail: "Pretraining, SFT, RLHF and DPO." },
      { title: "Using models", detail: "Prompting, few-shot, chain-of-thought, RAG, tools." },
      { title: "Failure modes", detail: "Hallucination, bias, contamination, context limits, evaluation." }
    ],
    keyTerms: [
      { term: "Token", def: "The atomic unit of text a model processes, often a subword rather than a word." },
      { term: "Embedding", def: "A dense vector representing a token, sentence or document in a learned space." },
      { term: "Self-attention", def: "A mechanism where each position attends to all others to build context-aware representations." },
      { term: "Pretraining", def: "Learning general language statistics from a very large unlabelled corpus." },
      { term: "RLHF", def: "Reinforcement learning from human feedback; aligns outputs with human preferences." },
      { term: "Hallucination", def: "Fluent output that is factually wrong or unsupported by any source." },
      { term: "RAG", def: "Retrieval-augmented generation: grounding answers in retrieved documents." }
    ],
    slides: [
      {
        kicker: "Lecture 7",
        title: "NLP and Large Language Models",
        bullets: [
          "From characters to tokens to vectors",
          "Attention as the core mechanism",
          "How a base model becomes an assistant",
          "Where these systems fail, and why"
        ],
        note: "The engineering is impressive; the epistemics require care."
      },
      {
        kicker: "7.1 Pipeline",
        title: "From raw text to model input",
        bullets: [
          "Normalise: unicode, casing, whitespace, encoding.",
          "Tokenise: split into words or subword units (BPE, WordPiece, SentencePiece).",
          "Map tokens to integer ids using a fixed vocabulary.",
          "Add special tokens for boundaries, padding and task markers.",
          "Subword tokenisation balances vocabulary size against sequence length."
        ],
        note: "Tokenisation explains many odd model behaviours: counting letters, rhyming, and handling rare names."
      },
      {
        kicker: "7.2 Representation",
        title: "Three generations of text representation",
        bullets: [
          "<strong>Bag-of-words</strong> — counts only; ignores order and syntax.",
          "<strong>TF-IDF</strong> — down-weights common words; still sparse and order-blind.",
          "<strong>Static embeddings</strong> — Word2Vec, GloVe; one vector per word, no context.",
          "<strong>Contextual embeddings</strong> — BERT, GPT; the vector depends on the sentence.",
          "Context resolves ambiguity: bank, bat, spring."
        ],
        note: "The move from static to contextual representations was the decisive step towards modern NLP."
      },
      {
        kicker: "7.3 Attention",
        title: "Queries, keys and values",
        bullets: [
          "Each token produces a query, a key and a value vector.",
          "Similarity between query and key gives attention weights.",
          "Weights are normalised with softmax and used to mix the values.",
          "Multi-head attention learns several relations in parallel.",
          "Cost grows quadratically with sequence length — the main scaling constraint."
        ],
        diagram: "attention",
        note: "Attention is a soft, differentiable lookup: every token retrieves relevant information from every other token."
      },
      {
        kicker: "7.4 Architecture",
        title: "Inside a transformer block",
        bullets: [
          "Embeddings plus positional information enter the residual stream.",
          "Self-attention mixes information across positions.",
          "A feed-forward network transforms each position independently.",
          "Residual connections and layer normalisation keep deep stacks trainable.",
          "Decoder-only models predict the next token at every position."
        ],
        diagram: "transformer",
        note: "A large model is this block repeated dozens of times, with billions of parameters."
      },
      {
        kicker: "7.5 Lifecycle",
        title: "How a base model becomes an assistant",
        bullets: [
          "<strong>Pretraining</strong> — next-token prediction on trillions of tokens; learns knowledge and syntax.",
          "<strong>Supervised fine-tuning</strong> — instruction–response pairs; teaches format and task following.",
          "<strong>RLHF / DPO</strong> — preference data; aligns tone, helpfulness and safety.",
          "Post-training changes behaviour far more than it adds knowledge.",
          "Data quality and curation dominate model quality at every stage."
        ],
        diagram: "llm-life",
        note: "A base model is a very good autocomplete. The assistant you talk to is the result of alignment."
      },
      {
        kicker: "7.6 Practice",
        title: "Using a language model well",
        bullets: [
          "Be explicit about role, task, constraints and output format.",
          "Provide examples (few-shot) when the format matters.",
          "Ask for reasoning steps only when it helps verification.",
          "Ground answers with retrieval (RAG) instead of trusting memory.",
          "Give the model tools for arithmetic, search and code execution."
        ],
        note: "Prompting is specification writing. Most bad outputs are underspecified requests."
      },
      {
        kicker: "7.7 Limits",
        title: "Failure modes you must design around",
        bullets: [
          "<strong>Hallucination</strong> — plausible but unsupported statements.",
          "<strong>Contamination</strong> — benchmark leakage inflates reported scores.",
          "<strong>Context limits</strong> — long inputs are truncated or unevenly attended.",
          "<strong>Bias</strong> — inherited from training data and annotation.",
          "<strong>Evaluation</strong> — fluency is not correctness; build task-specific tests."
        ],
        note: "Treat every unsourced claim as a hypothesis until it is verified against a primary source."
      },
      {
        kicker: "7.8 Summary",
        title: "What to remember",
        bullets: [
          "Tokens and embeddings are the interface between text and tensors.",
          "Attention is the mechanism that made scale work.",
          "Alignment shapes behaviour; pretraining supplies knowledge.",
          "Grounding and evaluation are engineering requirements, not extras.",
          "Next: the ethical and governance questions these systems raise."
        ],
        note: "Capability and trustworthiness are separate axes. Excellent performance does not imply safety."
      }
    ],
    quiz: [
      {
        q: "Why do modern language models use subword tokenisation?",
        options: [
          "It is faster to type.",
          "It balances vocabulary size against the ability to represent rare words.",
          "It removes the need for embeddings.",
          "It guarantees grammatical correctness."
        ],
        answer: 1,
        explain: "Subword units let a fixed vocabulary cover arbitrary text, including names and neologisms, without an enormous word list."
      },
      {
        q: "The main limitation of bag-of-words representations is that they:",
        options: [
          "Require too much memory",
          "Ignore word order and context",
          "Cannot handle more than two classes",
          "Only work for English"
        ],
        answer: 1,
        explain: "Counts discard order and syntax, so 'dog bites man' and 'man bites dog' are identical."
      },
      {
        q: "In self-attention, attention weights are computed from:",
        options: [
          "Queries and keys",
          "Values only",
          "The loss function",
          "The tokeniser vocabulary"
        ],
        answer: 0,
        explain: "Similarity between a query and each key produces the weights, which are then used to mix the values."
      },
      {
        q: "A key computational disadvantage of self-attention is that its cost:",
        options: [
          "Is constant in sequence length",
          "Grows quadratically with sequence length",
          "Grows logarithmically",
          "Depends only on vocabulary size"
        ],
        answer: 1,
        explain: "Every token attends to every other token, giving O(n²) attention scores — the reason long-context modelling is expensive."
      },
      {
        q: "Pretraining a language model primarily teaches it to:",
        options: [
          "Follow instructions politely",
          "Predict the next token across a large corpus",
          "Refuse harmful requests",
          "Cite sources accurately"
        ],
        answer: 1,
        explain: "The pretraining objective is next-token prediction. Instruction following and safety come from later alignment stages."
      },
      {
        q: "RLHF is used to:",
        options: [
          "Increase the vocabulary size",
          "Align model outputs with human preferences",
          "Compress the model",
          "Tokenise text more efficiently"
        ],
        answer: 1,
        explain: "Human preference comparisons train a reward model, which then guides the policy towards more helpful and safer responses."
      },
      {
        q: "Retrieval-augmented generation (RAG) reduces hallucination by:",
        options: [
          "Increasing the temperature",
          "Grounding the answer in retrieved source documents",
          "Removing the system prompt",
          "Fine-tuning on the test set"
        ],
        answer: 1,
        explain: "RAG supplies relevant documents at inference time so the model can condition on evidence rather than relying on parametric memory."
      },
      {
        q: "Benchmark contamination means:",
        options: [
          "The model output contains toxic language",
          "Test data appeared in training data, inflating scores",
          "The tokeniser failed",
          "The context window overflowed"
        ],
        answer: 1,
        explain: "If evaluation items were present during pretraining, the model may recall answers rather than demonstrate generalisation."
      },
      {
        q: "Which statement best describes hallucination?",
        options: [
          "The model refuses to answer.",
          "The model produces fluent output that is unsupported or false.",
          "The model outputs random characters.",
          "The model runs out of context."
        ],
        answer: 1,
        explain: "Hallucination is confident, well-formed language without factual grounding — the central reliability problem for knowledge work."
      },
      {
        q: "The most reliable way to evaluate a language model for your own task is to:",
        options: [
          "Trust its public benchmark score",
          "Build a task-specific test set with known answers",
          "Ask the model whether it is correct",
          "Measure response length"
        ],
        answer: 1,
        explain: "Public benchmarks are proxies. A small, carefully labelled evaluation set reflecting your real use case is far more informative."
      }
    ],
    articles: [
      {
        title: "Attention Is All You Need",
        source: "Vaswani et al., 2017",
        url: "https://arxiv.org/abs/1706.03762",
        note: "The original transformer paper; section 3 is the architecture you need."
      },
      {
        title: "Speech and Language Processing (3rd edition draft)",
        source: "Jurafsky & Martin",
        url: "https://web.stanford.edu/~jurafsky/slp3/",
        note: "Comprehensive, free textbook covering tokenisation through transformers."
      },
      {
        title: "Language Models are Few-Shot Learners (GPT-3)",
        source: "Brown et al., 2020",
        url: "https://arxiv.org/abs/2005.14165",
        note: "The paper that established in-context learning as a paradigm."
      },
      {
        title: "NIST AI Risk Management Framework",
        source: "NIST",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
        note: "Practical guidance on evaluating and governing generative systems."
      }
    ],
    videos: [
      {
        title: "Intro to Large Language Models",
        source: "Andrej Karpathy",
        url: "https://www.youtube.com/watch?v=zjkBMFhNj_g",
        note: "A one-hour, precise overview of how LLMs are trained and used."
      },
      {
        title: "Let's build GPT: from scratch, in code",
        source: "Andrej Karpathy",
        url: "https://www.youtube.com/watch?v=kCc8FmEb1nY",
        note: "Implements a transformer language model step by step — ideal after this lecture."
      }
    ]
  },

  {
    id: 8,
    title: "AI Ethics, Bias and Responsible Practice",
    subtitle: "Building systems that deserve to be deployed",
    duration: "90 min",
    level: "Core",
    image: "assets/img/ethics.jpg",
    icon: "shield",
    summary:
      "Technical capability does not answer the question of whether a system should be built or deployed. This lecture examines the main sources of harm in AI systems — biased data, opaque models, privacy violations and misaligned incentives — and the frameworks that governance bodies have developed in response. We pay particular attention to fairness as a set of competing mathematical definitions, to explainability as a spectrum, and to the responsible use of generative tools in academic research and teaching.",
    objectives: [
      "Identify the main sources of harm in AI systems and where they enter the pipeline.",
      "Compare competing definitions of fairness and explain why they conflict.",
      "Apply privacy principles including minimisation and purpose limitation.",
      "Distinguish transparency, interpretability and explainability.",
      "Use a practical checklist for responsible AI in research and teaching."
    ],
    outline: [
      { title: "Why ethics is engineering", detail: "Harm, stakeholders, and the cost of late discovery." },
      { title: "Bias and fairness", detail: "Sources of bias; demographic parity, equal opportunity, calibration." },
      { title: "Privacy", detail: "Minimisation, consent, anonymisation and re-identification risk." },
      { title: "Transparency", detail: "Interpretable models, post-hoc explanations, model cards." },
      { title: "Accountability", detail: "Governance, audit, redress and human oversight." },
      { title: "Regulation", detail: "EU AI Act, NIST AI RMF, UNESCO recommendation." },
      { title: "Academic integrity", detail: "Generative AI in research, writing and assessment." }
    ],
    keyTerms: [
      { term: "Algorithmic bias", def: "Systematic error that produces unfair outcomes for a group." },
      { term: "Demographic parity", def: "Equal positive prediction rates across groups." },
      { term: "Equal opportunity", def: "Equal true positive rates across groups." },
      { term: "Explainability", def: "The degree to which a human can understand the cause of a decision." },
      { term: "Model card", def: "Structured documentation of a model's purpose, data, metrics and limitations." },
      { term: "Human oversight", def: "A meaningful human role in reviewing or overriding automated decisions." }
    ],
    slides: [
      {
        kicker: "Lecture 8",
        title: "AI Ethics, Bias and Responsible Practice",
        bullets: [
          "Harm is a design outcome",
          "Fairness has incompatible definitions",
          "Transparency, accountability and law",
          "A checklist you can actually use"
        ],
        note: "Ethics is not a final chapter added to a technical course; it is a constraint on design."
      },
      {
        kicker: "8.1 Harm",
        title: "Where harm enters the pipeline",
        bullets: [
          "Problem framing: the target variable encodes a value judgement.",
          "Data collection: who is included, who is missing, who labelled it.",
          "Modelling: proxy variables reproduce protected attributes.",
          "Deployment: feedback loops amplify early errors.",
          "Governance: no route to appeal or correction."
        ],
        note: "Most failures are decided long before the model is trained."
      },
      {
        kicker: "8.2 Fairness",
        title: "Fairness is a choice among trade-offs",
        bullets: [
          "<strong>Demographic parity</strong> — equal positive rates across groups.",
          "<strong>Equal opportunity</strong> — equal true positive rates.",
          "<strong>Calibration</strong> — predicted probabilities mean the same thing for everyone.",
          "These cannot generally hold simultaneously when base rates differ.",
          "Choose the definition that matches the decision and document the choice."
        ],
        diagram: "fairness",
        note: "There is no purely technical answer. The choice is normative and must be justified publicly."
      },
      {
        kicker: "8.3 Privacy",
        title: "Data protection by design",
        bullets: [
          "Collect the minimum necessary; define a purpose and a retention period.",
          "Anonymisation is weaker than it sounds — linkage re-identifies records.",
          "Aggregate statistics can still leak individual information.",
          "Prefer on-device or federated processing where feasible.",
          "Model memorisation can reproduce training data verbatim."
        ],
        note: "Privacy is a property of the whole system, including logs, caches and third-party APIs."
      },
      {
        kicker: "8.4 Transparency",
        title: "Interpretability and explanation",
        bullets: [
          "Intrinsically interpretable models: linear models, shallow trees, rule lists.",
          "Post-hoc methods: feature importance, SHAP, LIME, counterfactuals.",
          "Explanations can be unfaithful — always validate them.",
          "Documentation: model cards, datasheets, system cards.",
          "Explainability is audience-dependent: engineers, regulators and users need different accounts."
        ],
        note: "An explanation that does not reflect the actual computation is worse than no explanation."
      },
      {
        kicker: "8.5 Accountability",
        title: "Who answers when it fails?",
        bullets: [
          "Assign a named owner for every deployed model.",
          "Maintain an audit trail: data version, model version, decisions.",
          "Provide a route to contest and correct automated decisions.",
          "Human oversight must be meaningful, not a rubber stamp.",
          "Monitor performance and disparate impact after deployment."
        ],
        note: "Accountability cannot be delegated to an algorithm."
      },
      {
        kicker: "8.6 Regulation",
        title: "The emerging legal landscape",
        bullets: [
          "<strong>EU AI Act</strong> — risk-tiered obligations, from transparency to prohibition.",
          "<strong>NIST AI RMF</strong> — voluntary framework: govern, map, measure, manage.",
          "<strong>UNESCO</strong> — recommendation on the ethics of AI adopted by member states.",
          "Sector rules still apply: health, finance, education, data protection.",
          "Compliance is a floor, not a definition of ethical practice."
        ],
        note: "Regulation is converging on documentation, risk assessment and post-market monitoring."
      },
      {
        kicker: "8.7 Academia",
        title: "Generative AI in research and teaching",
        bullets: [
          "Disclose tool use according to your institution's policy.",
          "Never list a tool as an author — it cannot take responsibility.",
          "Verify every citation; fabricated references are common.",
          "Do not upload confidential or personal data to third-party services.",
          "Use AI to accelerate, not to replace, verification and interpretation."
        ],
        diagram: "research",
        note: "The integrity question is not whether you used a tool, but whether the result is verifiable and honestly reported."
      },
      {
        kicker: "8.8 Checklist",
        title: "A practical responsible-AI checklist",
        bullets: [
          "Purpose: what decision does this support, and who is affected?",
          "Data: is it representative, lawful and minimally sufficient?",
          "Model: what are the failure modes and the measured error by group?",
          "Human: who reviews, who can override, who can appeal?",
          "Monitoring: what is logged, and what triggers a rollback?",
          "Documentation: can an outsider reproduce and audit the result?"
        ],
        note: "If you cannot answer these six questions, the system is not ready to be deployed."
      }
    ],
    quiz: [
      {
        q: "Algorithmic bias most often originates in:",
        options: [
          "The programming language used",
          "Data collection, labelling and problem framing",
          "The choice of cloud provider",
          "The size of the test set alone"
        ],
        answer: 1,
        explain: "Bias enters through who is represented, how labels are assigned and which target is chosen — long before model training."
      },
      {
        q: "Demographic parity requires:",
        options: [
          "Equal true positive rates across groups",
          "Equal positive prediction rates across groups",
          "Equal accuracy for every individual",
          "Equal numbers of features per group"
        ],
        answer: 1,
        explain: "Demographic parity compares the rate at which each group receives a positive prediction, regardless of the true label."
      },
      {
        q: "Equal opportunity requires:",
        options: [
          "Equal positive prediction rates",
          "Equal true positive rates across groups",
          "Equal calibration curves",
          "Equal training set sizes"
        ],
        answer: 1,
        explain: "Equal opportunity asks that qualified individuals have the same chance of being correctly identified, regardless of group."
      },
      {
        q: "Why can demographic parity and equal opportunity conflict?",
        options: [
          "They are mathematically identical.",
          "When base rates differ, equalising prediction rates generally changes true positive rates.",
          "Because one requires labels and the other does not.",
          "Because equal opportunity applies only to regression."
        ],
        answer: 1,
        explain: "With different prevalence across groups, satisfying one criterion typically violates the other — a provable impossibility result."
      },
      {
        q: "Anonymisation is often insufficient because:",
        options: [
          "It slows down the model",
          "Records can be re-identified by linking auxiliary data",
          "It removes all useful features",
          "It is illegal"
        ],
        answer: 1,
        explain: "Combining supposedly anonymous records with other datasets frequently re-identifies individuals."
      },
      {
        q: "A model card documents:",
        options: [
          "Only the accuracy score",
          "Intended use, training data, metrics and limitations",
          "The source code licence",
          "The hardware requirements"
        ],
        answer: 1,
        explain: "Model cards standardise transparency: what the model is for, what it was trained on, how it performs and where it fails."
      },
      {
        q: "A post-hoc explanation is trustworthy only if it:",
        options: [
          "Looks convincing to stakeholders",
          "Faithfully reflects the model's actual computation",
          "Uses a neural network",
          "Is generated automatically"
        ],
        answer: 1,
        explain: "Explanations can be plausible yet unfaithful. Fidelity to the underlying computation is the minimum requirement."
      },
      {
        q: "Meaningful human oversight means:",
        options: [
          "A human clicks approve on every case without review",
          "A human has the information, authority and time to override the system",
          "The system is never automated",
          "A manager signs a yearly form"
        ],
        answer: 1,
        explain: "Rubber-stamping is not oversight. Effective oversight requires context, competence and real authority to intervene."
      },
      {
        q: "The EU AI Act is best described as:",
        options: [
          "A voluntary code of conduct",
          "A risk-tiered regulation with obligations proportional to risk",
          "A ban on all generative AI",
          "A technical standard for model accuracy"
        ],
        answer: 1,
        explain: "It classifies systems by risk level and imposes transparency, documentation and conformity obligations accordingly, with prohibitions for unacceptable risk."
      },
      {
        q: "In academic work, the most serious integrity risk of using a generative model is:",
        options: [
          "It writes too quickly",
          "Fabricated citations and unverified claims presented as fact",
          "It uses too much electricity",
          "It cannot format references"
        ],
        answer: 1,
        explain: "Fluent fabrication is the core hazard: invented references and confident false statements can enter the record if not verified against primary sources."
      }
    ],
    articles: [
      {
        title: "NIST AI Risk Management Framework",
        source: "NIST, 2023",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
        note: "The govern–map–measure–manage structure is directly usable in projects."
      },
      {
        title: "The EU Artificial Intelligence Act",
        source: "European Commission",
        url: "https://artificialintelligenceact.eu/",
        note: "Plain-language overview of the risk tiers and obligations."
      },
      {
        title: "Recommendation on the Ethics of Artificial Intelligence",
        source: "UNESCO, 2021",
        url: "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics",
        note: "The first global standard-setting instrument on AI ethics."
      },
      {
        title: "Fairness and Machine Learning (free book)",
        source: "Barocas, Hardt & Narayanan",
        url: "https://fairmlbook.org/",
        note: "The rigorous treatment of competing fairness definitions and their limits."
      }
    ],
    videos: [
      {
        title: "Fairness in machine learning — lecture",
        source: "YouTube",
        url: "https://www.youtube.com/results?search_query=fairness+in+machine+learning+lecture+impossibility",
        note: "Search for lectures covering the impossibility results among fairness criteria."
      },
      {
        title: "Responsible AI — practitioner talks",
        source: "YouTube",
        url: "https://www.youtube.com/results?search_query=responsible+AI+model+cards+governance+lecture",
        note: "Short talks on model cards, documentation and deployment governance."
      }
    ]
  }
);

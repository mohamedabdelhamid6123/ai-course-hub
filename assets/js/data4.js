/* ============================================================
   Extended slide content — lectures 5 to 8
   Each row: [section, title, bullets[], diagram|null, note]
   ============================================================ */
(function () {
  "use strict";

  const EXTRA = {
    5: [
      ["Regression", "Linear regression: model and loss", [
        "ŷ = w·x + b",
        "Loss: mean squared error",
        "Closed-form solution: the normal equations",
        "Assumes linearity, independence and homoscedasticity"
      ], null, "Always plot the residuals before trusting a regression."],

      ["Regression", "Normal equation versus gradient descent", [
        "Normal equation: O(n³) in the number of features, no learning rate",
        "Gradient descent: scales to many features, needs tuning",
        "The normal equation fails when features are collinear",
        "Use gradient descent for large n, the closed form for small n"
      ], "gradient", "Collinearity makes the closed form numerically unstable."],

      ["Classification", "Logistic regression", [
        "Model: p = σ(w·x + b)",
        "σ(z) = 1 / (1 + e^(−z)) maps any score into (0, 1)",
        "Loss: binary cross-entropy, not mean squared error",
        "The decision boundary is linear in the feature space"
      ], null, "Logistic regression is the baseline every classifier must beat."],

      ["Classification", "Decision boundaries and margins", [
        "A boundary separates the predicted classes",
        "Margin: the distance from the boundary to the nearest points",
        "Larger margins generalise better",
        "Non-linear data needs feature expansion or kernels"
      ], null, "The margin idea leads directly to support vector machines."],

      ["Neighbours", "k-nearest neighbours", [
        "Predict by majority vote or average over the k closest points",
        "No training phase — all the cost is at prediction time",
        "Sensitive to feature scaling",
        "k controls the smoothness of the boundary"
      ], "knn", "k-NN is a strong baseline on small, low-dimensional datasets."],

      ["Neighbours", "Distance metrics and the curse of dimensionality", [
        "Euclidean, Manhattan and cosine distance",
        "In high dimensions distances concentrate and lose contrast",
        "Irrelevant features dominate the distance",
        "Fix with feature selection, weighting or dimensionality reduction"
      ], null, "k-NN degrades quietly as dimensions grow — check before trusting it."],

      ["Trees", "Entropy and information gain", [
        "Entropy H(S) = −Σ p log₂ p measures impurity",
        "Information gain = H(parent) − weighted H(children)",
        "Split on the feature with the highest gain",
        "Greedy, so the tree is not globally optimal"
      ], "tree-model", "Information gain is the ID3 / C4.5 splitting criterion."],

      ["Trees", "Gini impurity", [
        "Gini = 1 − Σ p²",
        "Cheaper to compute than entropy, behaves similarly",
        "Used by CART",
        "Both criteria often produce trees of similar accuracy"
      ], "tree-model", "The choice between Gini and entropy rarely matters in practice."],

      ["Trees", "Overfitting and pruning", [
        "Deep trees memorise the training set",
        "Pre-pruning: limit depth and minimum samples per leaf",
        "Post-pruning: grow the tree, then remove weak branches",
        "Cross-validate the depth"
      ], null, "An unpruned tree is a lookup table with a nice drawing."],

      ["Ensembles", "Bagging and random forests", [
        "Train many trees on bootstrap samples",
        "Randomise the feature subset considered at each split",
        "Average the predictions to cut variance",
        "Almost no tuning; a strong default for tabular data"
      ], null, "Random forests are the safest first model on tabular problems."],

      ["Ensembles", "Boosting and gradient boosting", [
        "Train models sequentially, each one fixing the previous errors",
        "Shrinkage and tree depth control overfitting",
        "XGBoost and LightGBM dominate tabular competitions",
        "More sensitive to hyperparameters than bagging"
      ], null, "Boosting reduces bias; bagging reduces variance."],

      ["Margins", "Support vector machines", [
        "Find the hyperplane with the maximum margin",
        "Support vectors are the points that define the boundary",
        "A soft margin with slack variables ξ handles noise",
        "C controls the margin–error trade-off"
      ], "svm", "SVMs are exact, convex and elegant — and slow on large n."],

      ["Margins", "The kernel trick", [
        "Replace dot products with a kernel function K(x, x')",
        "This implicitly maps the data into a higher-dimensional space",
        "The RBF kernel gives local, smooth boundaries",
        "Cost grows with the number of samples"
      ], null, "Kernels let a linear method solve non-linear problems without explicit expansion."],

      ["Selection", "Choosing an algorithm", [
        "Start with a baseline: logistic regression or a shallow tree",
        "Tabular data: gradient boosting",
        "Images: CNNs or pretrained backbones",
        "Text: transformers · small data: k-NN or linear models"
      ], null, "Model choice follows data type and data size, not fashion."],

      ["Selection", "Hyperparameter search", [
        "Grid search: exhaustive and expensive",
        "Random search: better coverage per unit of time",
        "Bayesian optimisation: model the response surface",
        "Always search on validation folds, never on the test set"
      ], null, "Random search beats grid search more often than people expect."],

      ["Review", "Lecture 5 in one page", [
        "Linear and logistic regression as baselines",
        "k-NN: simple, distance-based, scale-sensitive",
        "Trees: interpretable, greedy, need pruning",
        "Bagging cuts variance; boosting cuts bias",
        "SVMs: maximum margin plus kernels"
      ], "svm", "You should now be able to justify an algorithm choice in one sentence."]
    ],

    6: [
      ["Neurons", "The perceptron", [
        "Output = step(w·x + b)",
        "Learning rule: w ← w + η(y − ŷ)x",
        "Converges if the data is linearly separable",
        "Cannot represent XOR"
      ], "perceptron", "The perceptron is the historical root of every deep network."],

      ["Neurons", "Why XOR broke the first wave", [
        "XOR is not linearly separable",
        "A single layer cannot solve it",
        "Two layers with a hidden unit can",
        "Minsky and Papert's 1969 book stalled funding for a decade"
      ], null, "The fix was known; the funding was not."],

      ["Neurons", "Activation functions compared", [
        "Sigmoid: smooth, saturates, causes vanishing gradients",
        "Tanh: zero-centred, still saturates",
        "ReLU: cheap, sparse, can die",
        "GELU and Swish: smooth ReLU variants used in transformers"
      ], "mlp", "Default to ReLU for MLPs and GELU for transformers."],

      ["Networks", "A forward pass, worked", [
        "Input x = [1, 2]",
        "Hidden: z = Wx + b, then a = ReLU(z)",
        "Output: softmax over the class scores",
        "Each layer is one matrix multiply plus a non-linearity"
      ], "mlp", "If you can compute a forward pass by hand, backpropagation becomes readable."],

      ["Training", "Cross-entropy loss", [
        "L = −Σ y log ŷ",
        "Punishes confident wrong predictions heavily",
        "Pairs with softmax for classification",
        "Mean squared error is the regression counterpart"
      ], null, "Cross-entropy is the right loss whenever the output is a probability distribution."],

      ["Training", "Backpropagation in one idea", [
        "Compute the loss, then the gradient with respect to every weight",
        "Chain rule, applied layer by layer from the output backwards",
        "Autodiff libraries do this for you",
        "Cost is roughly twice a forward pass"
      ], "gradient", "Backpropagation is just the chain rule with good bookkeeping."],

      ["Training", "Vanishing and exploding gradients", [
        "Deep sigmoid stacks shrink gradients exponentially",
        "Exploding gradients produce NaN losses",
        "Fixes: ReLU, careful initialisation, normalisation, residual connections",
        "Gradient clipping for explosions"
      ], null, "Residual connections are the single most important fix for depth."],

      ["Training", "ReLU and dying neurons", [
        "A ReLU with negative input has zero gradient",
        "A permanently negative unit never recovers",
        "Leaky ReLU and GELU keep a small gradient",
        "Monitor the fraction of dead units"
      ], null, "A network with 60% dead units is not learning what you think."],

      ["Training", "Initialisation", [
        "Zero initialisation breaks symmetry — all units learn the same thing",
        "Xavier: scale by 1/fan-in for tanh",
        "He: scale by 2/fan-in for ReLU",
        "Bad initialisation alone can prevent training entirely"
      ], null, "Initialisation is a one-line change with an outsized effect."],

      ["Training", "Optimisers", [
        "SGD: simple, noisy, generalises well",
        "Momentum: accumulates velocity and smooths the path",
        "RMSProp and Adam: per-parameter adaptive step sizes",
        "Adam is the default; SGD with momentum sometimes generalises better"
      ], "gradient", "Optimiser choice changes the speed, not what the model can represent."],

      ["Regularisation", "Dropout and batch normalisation", [
        "Dropout randomly zeroes activations during training",
        "At inference, scale by the keep probability",
        "Batch norm normalises layer inputs per mini-batch",
        "Both act as regularisers and stabilisers"
      ], null, "Dropout is cheap insurance against co-adaptation."],

      ["Architectures", "Convolutional networks", [
        "Local filters shared across the spatial dimensions",
        "Far fewer parameters than a dense layer",
        "Pooling reduces resolution and adds invariance",
        "Stacking builds a hierarchy of features"
      ], "mlp", "Convolution encodes a prior: nearby pixels matter more."],

      ["Architectures", "Recurrent networks and LSTMs", [
        "Process a sequence one step at a time with a hidden state",
        "Vanilla RNNs forget long-range dependencies",
        "LSTM gates control what is kept, written and read",
        "Largely superseded by attention for language"
      ], null, "RNNs remain useful for streaming and small embedded models."],

      ["Practice", "The training loop", [
        "Forward pass, loss, backward pass, update",
        "Log train and validation loss every epoch",
        "Save the best checkpoint by validation metric",
        "Stop early when validation stops improving"
      ], null, "A training loop without validation logging is a blind experiment."],

      ["Practice", "Debugging a network that will not learn", [
        "Check the data pipeline first: shapes, labels, normalisation",
        "Try to overfit a batch of ten; if you cannot, the bug is structural",
        "Lower the learning rate, then check the initialisation",
        "Plot gradients and activations"
      ], null, "Almost every 'model does not learn' bug is in the data, not the architecture."],

      ["Review", "Lecture 6 in one page", [
        "Perceptron → MLP → deep networks",
        "Non-linearity is what buys expressiveness",
        "Backprop is the chain rule; optimisers accelerate it",
        "ReLU, initialisation, normalisation and residuals make depth trainable",
        "CNNs for images, attention for sequences"
      ], "mlp", "You now have the vocabulary to read any architecture paper."]
    ],

    7: [
      ["Text", "From raw text to tokens", [
        "Normalise, then split the text into tokens",
        "Subword tokenisation (BPE) balances vocabulary size and coverage",
        "Tokens are integers mapped to embeddings",
        "Tokenisation choices affect cost and multilingual quality"
      ], null, "Most 'the model cannot count letters' failures are tokenisation artefacts."],

      ["Text", "Word embeddings", [
        "Map words to dense vectors",
        "word2vec: predict the context (skip-gram) or the word (CBOW)",
        "Similar meanings end up close in vector space",
        "Static embeddings cannot disambiguate polysemy"
      ], null, "Contextual embeddings solved what static vectors could not."],

      ["Sequence", "Encoder–decoder and its bottleneck", [
        "The encoder compresses the input into a single vector",
        "The decoder generates the output from that vector",
        "One vector cannot hold a long sentence",
        "Attention removes the bottleneck"
      ], "attention", "The bottleneck is the reason attention was invented."],

      ["Attention", "Attention, formally", [
        "score(q, k) → weights via softmax",
        "output = Σ weightᵢ · valueᵢ",
        "Query asks, key matches, value carries the content",
        "Attention is a soft, differentiable lookup"
      ], "attention", "One equation explains most of modern NLP."],

      ["Attention", "Self-attention and QKV", [
        "Each token attends to every other token",
        "Q, K and V are learned linear projections of the same sequence",
        "Scaled dot-product: softmax(QKᵀ/√d)V",
        "Dividing by √d prevents saturation of the softmax"
      ], "transformer", "Self-attention lets a token use the whole sentence at once."],

      ["Attention", "Multi-head attention", [
        "Run several attention heads in parallel",
        "Each head can specialise — syntax, coreference, position",
        "Concatenate and project the outputs",
        "Cost grows linearly with the number of heads"
      ], "transformer", "Heads are not interpretable by default; do not over-read them."],

      ["Attention", "Positional information", [
        "Attention is permutation-invariant",
        "Positions must be injected explicitly",
        "Sinusoidal encodings or learned embeddings",
        "RoPE rotates queries and keys by position"
      ], null, "Without positional encoding, word order disappears."],

      ["Architecture", "The transformer block", [
        "Multi-head attention, then a feed-forward network",
        "A residual connection around each sub-layer",
        "Layer normalisation for stability",
        "Stack N identical blocks"
      ], "transformer", "The block is simple; the scale is what makes it powerful."],

      ["Pretraining", "Masked versus causal language modelling", [
        "MLM (BERT): predict masked tokens, bidirectional context",
        "CLM (GPT): predict the next token, left to right",
        "MLM suits understanding; CLM suits generation",
        "Both learn from unlabelled text at scale"
      ], null, "The objective decides what the model is good for."],

      ["Scaling", "Scaling laws", [
        "Loss falls as a power law in parameters, data and compute",
        "Chinchilla: balance parameters and training tokens",
        "Compute-optimal training beats brute-force size",
        "Emergent abilities are debated, but capability jumps are real"
      ], null, "Scaling laws are budgets, not guarantees."],

      ["Adaptation", "Fine-tuning, prompting and RAG", [
        "Prompting: no weight change, cheapest option",
        "Fine-tuning: change the weights on task data",
        "RAG: retrieve documents and place them in the context",
        "RAG fixes knowledge freshness; fine-tuning fixes behaviour"
      ], null, "Choose the cheapest intervention that solves the actual problem."],

      ["Generation", "Decoding strategies", [
        "Greedy: deterministic and repetitive",
        "Beam search: higher likelihood, blander text",
        "Temperature scales the logits",
        "Top-k and top-p truncate the distribution"
      ], null, "Most 'the model is boring' complaints are decoding settings."],

      ["Failure", "Why models hallucinate", [
        "The objective rewards plausible continuations, not truth",
        "No access to a verified knowledge base by default",
        "Confident tone is uncorrelated with correctness",
        "Mitigate with retrieval, citations and abstention training"
      ], null, "Hallucination is a property of the objective, not a bug to patch."],

      ["Evaluation", "How to evaluate an LLM", [
        "Perplexity measures fit to text, not usefulness",
        "Task benchmarks: accuracy, exact match, pass@k",
        "Human preference: pairwise comparison, Elo",
        "LLM-as-judge is cheap but biased toward verbosity"
      ], null, "No single number describes a language model."],

      ["Practice", "Prompt patterns that work", [
        "Give the role, the task and the constraints explicitly",
        "Provide one or two examples (few-shot)",
        "Ask for structured output, such as a JSON schema",
        "Ask the model to state its uncertainty"
      ], null, "Precision in the prompt buys precision in the output."],

      ["Review", "Lecture 7 in one page", [
        "Tokens → embeddings → attention → transformer blocks",
        "Self-attention removes the sequential bottleneck",
        "The pretraining objective shapes the capability",
        "Prompt, fine-tune or retrieve — cheapest first",
        "Hallucination follows from next-token prediction"
      ], "transformer", "You can now read a model card and understand every term in it."]
    ],

    8: [
      ["Ethics", "Why ethics is an engineering discipline", [
        "Every design choice distributes benefit and harm",
        "Metrics encode values; choosing a metric is a moral act",
        "Ethics is testable: define the harms, then measure them",
        "Ignoring ethics is also a design decision"
      ], null, "If it is not in the acceptance criteria, it will not be built."],

      ["Bias", "Where bias enters", [
        "Data: who was sampled, and who was missed",
        "Labels: human judgement encoded as ground truth",
        "Features: proxies for protected attributes",
        "Deployment: a model used outside its training distribution"
      ], "fairness", "Bias is a pipeline property, not a single bug."],

      ["Bias", "Documented cases", [
        "COMPAS: recidivism risk scores with disparate error rates",
        "Amazon's hiring model penalising women's CVs",
        "Facial recognition with higher error rates on darker skin",
        "Each failed at a different stage of the pipeline"
      ], null, "Case studies are more persuasive than abstractions in a review meeting."],

      ["Fairness", "Definitions of fairness", [
        "Demographic parity: equal positive rates across groups",
        "Equalised odds: equal true- and false-positive rates across groups",
        "Individual fairness: similar people treated similarly",
        "Calibration: scores mean the same thing across groups"
      ], "fairness", "The definition you pick determines which harms you can see."],

      ["Fairness", "The impossibility result", [
        "Calibration and equalised odds cannot both hold when base rates differ",
        "Any claim of fairness must name the criterion",
        "Stakeholders must choose the trade-off explicitly",
        "Document the choice and its justification"
      ], null, "There is no neutral model; there is only a documented choice."],

      ["Privacy", "Anonymisation is harder than it looks", [
        "Removing names is not anonymisation",
        "Re-identification from quasi-identifiers is routine",
        "k-anonymity, l-diversity, differential privacy",
        "Differential privacy gives a formal guarantee"
      ], null, "Aggregate statistics can leak individual records."],

      ["Privacy", "Data minimisation and consent", [
        "Collect only what the task actually requires",
        "Consent must be informed, specific and revocable",
        "Retention limits reduce the impact of a breach",
        "Deletion must propagate to models and backups"
      ], null, "Data you never collected cannot be leaked."],

      ["Explainability", "Interpretability versus explanation", [
        "Intrinsic: the model is readable (linear, shallow tree)",
        "Post-hoc: explain a black box after the fact",
        "Global explanations describe the model; local ones describe a prediction",
        "Explanations can be unfaithful to the actual computation"
      ], null, "An explanation that is not faithful is worse than none."],

      ["Explainability", "SHAP and LIME", [
        "SHAP: Shapley values, additive feature attributions",
        "LIME: a local surrogate model around one prediction",
        "Both are approximations with sampling variance",
        "Use them to debug, not to certify"
      ], null, "Attribution shows correlation with the output, not causation."],

      ["Governance", "Accountability and audit trails", [
        "Name an owner for every deployed model",
        "Log inputs, outputs, versions and decisions",
        "Keep a model card: data, metrics, limits, intended use",
        "Make rollback possible"
      ], null, "If you cannot reconstruct a decision, you cannot defend it."],

      ["Regulation", "The EU AI Act, in outline", [
        "Risk tiers: unacceptable, high, limited, minimal",
        "High-risk systems require documentation, logging and human oversight",
        "Prohibited uses include social scoring and some biometric categorisation",
        "Obligations fall on providers and deployers differently"
      ], null, "Regulation turns ethics into checklists — imperfect, but enforceable."],

      ["Governance", "The NIST AI Risk Management Framework", [
        "Four functions: govern, map, measure, manage",
        "Map: context and affected stakeholders",
        "Measure: test for accuracy, bias and robustness",
        "Manage: prioritise, respond and monitor"
      ], "research", "The framework is a process, not a certificate."],

      ["Impact", "Environmental cost", [
        "Training and inference consume energy and water",
        "Cost scales with model size and query volume",
        "Efficiency is an ethical as well as an economic goal",
        "Report cost per query, not just the total"
      ], null, "Sustainability is a design constraint, not a press release."],

      ["Impact", "Labour and automation", [
        "Automation shifts tasks before it removes jobs",
        "Augmentation is the realistic near-term pattern",
        "Hidden labour: annotation, moderation, evaluation",
        "Ask who bears the cost of errors"
      ], null, "The distributional question matters more than the aggregate one."],

      ["Practice", "An ethics checklist for your project", [
        "Who is affected, and who is not in the room?",
        "What is the cost of a false positive versus a false negative?",
        "Which groups are underrepresented in the data?",
        "What happens when the model is wrong?",
        "Can a user contest a decision?"
      ], "fairness", "Five questions catch most of what a review board will ask."],

      ["Review", "Lecture 8 in one page", [
        "Bias enters at data, labels, features and deployment",
        "Fairness definitions conflict; document the choice",
        "Privacy needs minimisation and formal guarantees",
        "Explainability must be faithful",
        "Governance = owner + log + model card + rollback"
      ], "research", "Ethics is the last lecture but the first requirement."]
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

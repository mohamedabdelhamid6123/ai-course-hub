/* ============================================================
   Diagram library — inline SVG, no external dependencies
   Each diagram is a function returning an <svg> string.
   Palette tuned to read on the dark slide stage.
   ============================================================ */
(function () {
  const T = '#2BD9C6';   // teal
  const I = '#8B8CF0';   // indigo
  const G = '#E8B44A';   // gold
  const W = 'rgba(255,255,255,.82)';
  const M = 'rgba(255,255,255,.5)';
  const D = 'rgba(255,255,255,.12)';

  const svg = (inner, vb = '0 0 400 300') =>
    `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="diagram">
      <defs>
        <linearGradient id="gT" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${T}" stop-opacity=".9"/><stop offset="1" stop-color="${I}" stop-opacity=".9"/>
        </linearGradient>
        <marker id="arw" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
          <path d="M0,0 L9,4.5 L0,9 z" fill="${M}"/>
        </marker>
      </defs>${inner}</svg>`;

  const label = (x, y, txt, size = 12, fill = W, anchor = 'middle', weight = 500) =>
    `<text x="${x}" y="${y}" font-family="Inter,system-ui,sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${txt}</text>`;

  const box = (x, y, w, h, txt, opts = {}) => {
    const { fill = 'rgba(255,255,255,.05)', stroke = D, color = W, size = 12, rx = 8, sub = '' } = opts;
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
      ${label(x + w / 2, y + h / 2 + (sub ? -3 : 4), txt, size, color, 'middle', 600)}
      ${sub ? label(x + w / 2, y + h / 2 + 14, sub, 9.5, M) : ''}`;
  };

  const arrow = (x1, y1, x2, y2, color = M) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.4" marker-end="url(#arw)"/>`;

  const D_ = {};

  /* ---------- AI / ML / DL ---------- */
  D_['ai-venn'] = () => svg(`
    <circle cx="185" cy="150" r="108" fill="rgba(139,140,240,.12)" stroke="${I}" stroke-width="1.6"/>
    <circle cx="215" cy="150" r="76" fill="rgba(43,217,198,.13)" stroke="${T}" stroke-width="1.6"/>
    <circle cx="238" cy="150" r="44" fill="rgba(232,180,74,.16)" stroke="${G}" stroke-width="1.6"/>
    ${label(112, 78, 'Artificial Intelligence', 12, I)}
    ${label(205, 108, 'Machine Learning', 11.5, T)}
    ${label(238, 153, 'Deep', 10, G)}
    ${label(238, 166, 'Learning', 10, G)}
    ${label(200, 275, 'Rules → learn from data → learn representations', 10, M)}`);

  /* ---------- Timeline ---------- */
  D_['timeline'] = () => {
    const pts = [
      [45, '1950', 'Turing test'],
      [125, '1956', 'Dartmouth'],
      [205, '1980s', 'Expert systems'],
      [285, '2012', 'Deep learning'],
      [355, '2022', 'Foundation models']
    ];
    return svg(`
      <line x1="30" y1="170" x2="375" y2="170" stroke="${D}" stroke-width="2"/>
      ${pts.map(([x, y, t], i) => `
        <circle cx="${x}" cy="170" r="6" fill="${i > 3 ? T : I}"/>
        ${label(x, 152, y, 11, W, 'middle', 600)}
        ${label(x, 194, t, 9.5, M)}
        ${i % 2 ? `<line x1="${x}" y1="164" x2="${x}" y2="118" stroke="${D}"/>` : ''}
      `).join('')}
      ${label(200, 240, 'Two winters, then exponential growth in compute and data', 10, M)}`);
  };

  /* ---------- Agent loop ---------- */
  D_['agent-loop'] = () => svg(`
    ${box(140, 110, 120, 70, 'AGENT', { fill: 'rgba(43,217,198,.14)', stroke: T, size: 13, sub: 'policy + model' })}
    ${box(20, 110, 88, 70, 'ENVIRONMENT', { size: 10.5, sub: 'world state' })}
    ${box(292, 110, 88, 70, 'PERFORMANCE', { size: 10.5, sub: 'measure' })}
    <path d="M108 132 H138" stroke="${T}" stroke-width="1.6" marker-end="url(#arw)"/>
    ${label(122, 124, 'percepts', 9.5, T)}
    <path d="M138 160 H110" stroke="${I}" stroke-width="1.6" marker-end="url(#arw)"/>
    ${label(122, 178, 'actions', 9.5, I)}
    ${arrow(262, 145, 290, 145)}
    ${label(276, 136, 'outcome', 9.5, M)}
    <path d="M336 182 C336 240 200 250 200 184" fill="none" stroke="${D}" stroke-dasharray="4 4"/>
    ${label(268, 252, 'feedback / learning', 9.5, M)}
    ${label(200, 62, 'Agent = Architecture + Program', 12, W, 'middle', 600)}`);

  /* ---------- PEAS ---------- */
  D_['peas'] = () => svg(`
    ${box(24, 60, 168, 62, 'P — Performance', { sub: 'accuracy, cost, safety', stroke: T })}
    ${box(208, 60, 168, 62, 'E — Environment', { sub: 'campus, web, road', stroke: I })}
    ${box(24, 138, 168, 62, 'A — Actuators', { sub: 'speech, wheels, API calls', stroke: G })}
    ${box(208, 138, 168, 62, 'S — Sensors', { sub: 'camera, text, logs', stroke: M })}
    ${label(200, 240, 'Describe the task before choosing an algorithm', 10.5, M)}`);

  /* ---------- Search tree ---------- */
  D_['search-tree'] = () => {
    const n = (x, y, t, hot) => `<circle cx="${x}" cy="${y}" r="15" fill="${hot ? 'rgba(43,217,198,.22)' : 'rgba(255,255,255,.06)'}" stroke="${hot ? T : D}" stroke-width="1.4"/>${label(x, y + 4, t, 11, hot ? T : W, 'middle', 600)}`;
    return svg(`
      ${n(200, 40, 'S', 1)}
      ${n(120, 105, 'A')}${n(280, 105, 'B')}
      ${n(70, 170, 'C')}${n(170, 170, 'D')}${n(230, 170, 'E')}${n(330, 170, 'F')}
      ${n(40, 235, 'G', 1)}${n(120, 235, 'H')}
      <line x1="192" y1="52" x2="130" y2="93" stroke="${D}"/><line x1="208" y1="52" x2="270" y2="93" stroke="${D}"/>
      <line x1="112" y1="117" x2="78" y2="158" stroke="${D}"/><line x1="128" y1="117" x2="162" y2="158" stroke="${D}"/>
      <line x1="272" y1="117" x2="238" y2="158" stroke="${D}"/><line x1="288" y1="117" x2="322" y2="158" stroke="${D}"/>
      <line x1="62" y1="182" x2="46" y2="222" stroke="${D}"/><line x1="78" y1="182" x2="112" y2="222" stroke="${D}"/>
      <path d="M200 40 L120 105 L70 170 L40 235" fill="none" stroke="${T}" stroke-width="2" stroke-dasharray="5 4"/>
      ${label(200, 280, 'Frontier expands until a goal node is reached', 10, M)}`);
  };

  /* ---------- ML pipeline ---------- */
  D_['ml-pipeline'] = () => svg(`
    ${box(14, 118, 74, 56, 'Data', { size: 11, stroke: I })}
    ${box(102, 118, 74, 56, 'Clean &', { size: 10, sub: 'features', stroke: I })}
    ${box(190, 118, 74, 56, 'Train', { size: 11, stroke: T })}
    ${box(278, 118, 74, 56, 'Evaluate', { size: 10.5, stroke: T })}
    ${box(150, 28, 100, 46, 'Deploy', { size: 11, stroke: G })}
    ${arrow(88, 146, 100, 146)}${arrow(176, 146, 188, 146)}${arrow(264, 146, 276, 146)}
    <path d="M315 118 V80 H250" fill="none" stroke="${M}" stroke-width="1.4" marker-end="url(#arw)"/>
    <path d="M200 74 V96" fill="none" stroke="${M}" stroke-width="1.4" marker-end="url(#arw)"/>
    ${label(200, 210, 'Split before you clean — never let test data leak into training', 10, M)}
    ${label(200, 236, 'Monitor drift after deployment and retrain', 10, M)}`);

  /* ---------- Bias–variance ---------- */
  D_['bias-variance'] = () => svg(`
    <line x1="50" y1="240" x2="370" y2="240" stroke="${D}"/>
    <line x1="50" y1="240" x2="50" y2="40" stroke="${D}"/>
    ${label(210, 268, 'Model complexity →', 10.5, M)}
    ${label(26, 140, 'Error', 10.5, M, 'middle')}
    <path d="M60 70 C130 150 180 205 350 218" fill="none" stroke="${I}" stroke-width="2.2"/>
    <path d="M60 225 C150 200 220 120 350 55" fill="none" stroke="${T}" stroke-width="2.2"/>
    <path d="M60 120 C140 160 210 155 350 150" fill="none" stroke="${G}" stroke-width="2.4" stroke-dasharray="6 4"/>
    ${label(96, 84, 'Bias', 11, I, 'start', 600)}
    ${label(316, 66, 'Variance', 11, T, 'end', 600)}
    ${label(300, 140, 'Total error', 10.5, G, 'end', 600)}
    <line x1="232" y1="60" x2="232" y2="240" stroke="rgba(255,255,255,.25)" stroke-dasharray="3 4"/>
    ${label(232, 52, 'sweet spot', 9.5, W)}`);

  /* ---------- Confusion matrix ---------- */
  D_['confusion'] = () => {
    const cell = (x, y, t, sub, fill, color) => `
      <rect x="${x}" y="${y}" width="86" height="70" rx="7" fill="${fill}" stroke="${D}"/>
      ${label(x + 43, y + 30, t, 17, color, 'middle', 700)}
      ${label(x + 43, y + 50, sub, 9, M)}`;
    return svg(`
      ${label(200, 34, 'Predicted', 11, M)}
      ${label(96, 56, 'Positive', 10, M)}${label(182, 56, 'Negative', 10, M)}
      ${label(38, 118, 'Actual', 10.5, M)}${label(38, 134, 'Positive', 10.5, M)}
      ${label(38, 188, 'Negative', 10.5, M)}
      ${cell(54, 66, 'TP', 'correct hit', 'rgba(30,158,106,.18)', '#5BE3A6')}
      ${cell(140, 66, 'FN', 'missed', 'rgba(214,69,69,.15)', '#FF9B9B')}
      ${cell(54, 136, 'FP', 'false alarm', 'rgba(214,69,69,.15)', '#FF9B9B')}
      ${cell(140, 136, 'TN', 'correct reject', 'rgba(30,158,106,.18)', '#5BE3A6')}
      ${label(200, 240, 'Precision = TP/(TP+FP)   Recall = TP/(TP+FN)', 10, W)}
      ${label(200, 262, 'Accuracy hides class imbalance — always report more than one metric', 9.5, M)}`);
  };

  /* ---------- Perceptron ---------- */
  D_['perceptron'] = () => svg(`
    ${[0, 1, 2].map((i) => `<circle cx="60" cy="${80 + i * 65}" r="17" fill="rgba(139,140,240,.16)" stroke="${I}"/>${label(60, 84 + i * 65, 'x' + (i + 1), 10, W)}`).join('')}
    <circle cx="215" cy="145" r="34" fill="rgba(43,217,198,.16)" stroke="${T}" stroke-width="1.6"/>
    ${label(215, 142, 'Σ', 20, T, 'middle', 700)}${label(215, 160, 'f(·)', 10, M)}
    ${[0, 1, 2].map((i) => `<line x1="78" y1="${80 + i * 65}" x2="182" y2="${145 + (i - 1) * 12}" stroke="${D}" stroke-width="1.3"/>`).join('')}
    ${[0, 1, 2].map((i) => label(126, 96 + i * 65 - 4, ['w₁', 'w₂', 'w₃'][i], 9.5, M)).join('')}
    ${arrow(249, 145, 300, 145)}
    ${box(302, 122, 74, 46, 'output', { size: 10.5, stroke: G })}
    ${label(215, 230, 'y = f( Σ wᵢxᵢ + b )', 12, W)}
    ${label(215, 256, 'A single neuron is a weighted vote plus a threshold', 9.5, M)}`);

  /* ---------- MLP ---------- */
  D_['mlp'] = () => {
    const layer = (x, n, color) => Array.from({ length: n }, (_, i) =>
      `<circle cx="${x}" cy="${150 + (i - (n - 1) / 2) * 42}" r="13" fill="rgba(255,255,255,.06)" stroke="${color}" stroke-width="1.3"/>`).join('');
    const conn = (x1, n1, x2, n2) => {
      let s = '';
      for (let i = 0; i < n1; i++) for (let j = 0; j < n2; j++) {
        s += `<line x1="${x1}" y1="${150 + (i - (n1 - 1) / 2) * 42}" x2="${x2}" y2="${150 + (j - (n2 - 1) / 2) * 42}" stroke="rgba(255,255,255,.13)" stroke-width=".8"/>`;
      }
      return s;
    };
    return svg(`
      ${conn(70, 3, 160, 4)}${conn(160, 4, 250, 4)}${conn(250, 4, 335, 2)}
      ${layer(70, 3, I)}${layer(160, 4, T)}${layer(250, 4, T)}${layer(335, 2, G)}
      ${label(70, 258, 'input', 9.5, M)}${label(160, 258, 'hidden 1', 9.5, M)}${label(250, 258, 'hidden 2', 9.5, M)}${label(335, 258, 'output', 9.5, M)}
      ${label(200, 36, 'Depth + non-linearity = learned representations', 11, W, 'middle', 600)}`);
  };

  /* ---------- Gradient descent ---------- */
  D_['gradient'] = () => svg(`
    <path d="M40 70 C120 240 260 240 360 80" fill="none" stroke="${D}" stroke-width="2"/>
    <circle cx="86" cy="98" r="6" fill="${I}"/>
    <circle cx="130" cy="160" r="6" fill="${I}"/>
    <circle cx="172" cy="190" r="6" fill="${T}"/>
    <circle cx="206" cy="200" r="6" fill="${T}"/>
    <circle cx="200" cy="205" r="9" fill="none" stroke="${G}" stroke-width="1.6"/>
    ${label(200, 60, 'Loss surface', 10.5, M)}
    ${label(86, 86, 'start', 9.5, M)}
    ${label(214, 228, 'minimum', 9.5, G)}
    ${label(200, 272, 'θ ← θ − η · ∇L(θ)     η = learning rate', 11, W)}`);

  /* ---------- kNN ---------- */
  D_['knn'] = () => {
    const pts = [[80, 90, I], [110, 130, I], [60, 160, I], [140, 70, I], [300, 200, T], [330, 160, T], [280, 240, T], [340, 230, T]];
    return svg(`
      ${pts.map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="7" fill="${c}" opacity=".85"/>`).join('')}
      <circle cx="200" cy="150" r="10" fill="none" stroke="${G}" stroke-width="2"/>
      <circle cx="200" cy="150" r="4" fill="${G}"/>
      <circle cx="200" cy="150" r="62" fill="none" stroke="${G}" stroke-width="1.2" stroke-dasharray="4 4"/>
      ${label(200, 40, 'k = 3 → majority vote', 11, W, 'middle', 600)}
      ${label(200, 285, 'Distance metric and k decide the boundary', 9.5, M)}`);
  };

  /* ---------- Decision tree ---------- */
  D_['tree-model'] = () => svg(`
    ${box(148, 30, 104, 40, 'Age > 30?', { size: 10.5, stroke: T })}
    ${box(58, 110, 104, 40, 'Income?', { size: 10.5, stroke: I })}
    ${box(238, 110, 104, 40, 'Student?', { size: 10.5, stroke: I })}
    ${box(18, 190, 84, 38, 'No', { size: 10.5, stroke: M })}
    ${box(112, 190, 84, 38, 'Yes', { size: 10.5, stroke: M })}
    ${box(196, 190, 84, 38, 'No', { size: 10.5, stroke: M })}
    ${box(290, 190, 84, 38, 'Yes', { size: 10.5, stroke: M })}
    <line x1="180" y1="70" x2="120" y2="108" stroke="${D}"/><line x1="220" y1="70" x2="280" y2="108" stroke="${D}"/>
    <line x1="100" y1="150" x2="70" y2="188" stroke="${D}"/><line x1="120" y1="150" x2="150" y2="188" stroke="${D}"/>
    <line x1="280" y1="150" x2="240" y2="188" stroke="${D}"/><line x1="300" y1="150" x2="330" y2="188" stroke="${D}"/>
    ${label(200, 258, 'Splits chosen by information gain / Gini impurity', 10, M)}`);

  /* ---------- SVM ---------- */
  D_['svm'] = () => svg(`
    <line x1="40" y1="230" x2="370" y2="60" stroke="${T}" stroke-width="2"/>
    <line x1="70" y1="250" x2="395" y2="80" stroke="${D}" stroke-dasharray="5 4"/>
    <line x1="10" y1="210" x2="345" y2="40" stroke="${D}" stroke-dasharray="5 4"/>
    ${[[70, 190], [110, 215], [150, 175], [95, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${I}"/>`).join('')}
    ${[[250, 120], [300, 145], [330, 100], [280, 80]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${T}"/>`).join('')}
    ${label(200, 275, 'Maximise the margin between classes', 10, M)}
    ${label(300, 60, 'support vectors', 9.5, W)}`);

  /* ---------- Transformer ---------- */
  D_['transformer'] = () => svg(`
    ${box(140, 20, 120, 40, 'Output tokens', { size: 10, stroke: G })}
    ${box(140, 82, 120, 44, 'Feed-forward', { size: 10.5, stroke: I })}
    ${box(140, 146, 120, 44, 'Self-attention', { size: 10.5, stroke: T, sub: 'context mixing' })}
    ${box(140, 210, 120, 44, 'Embeddings + pos.', { size: 9.5, stroke: M })}
    ${arrow(200, 210, 200, 192)}${arrow(200, 146, 200, 128)}${arrow(200, 82, 200, 62)}
    ${[0, 1, 2].map((i) => `<rect x="${20 + i * 26}" y="230" width="20" height="24" rx="4" fill="rgba(139,140,240,.2)" stroke="${I}"/>`).join('')}
    ${arrow(96, 242, 136, 232)}
    ${label(200, 285, 'Attention lets every token look at every other token', 9.5, M)}`);

  /* ---------- Attention ---------- */
  D_['attention'] = () => {
    const words = ['The', 'cat', 'sat', 'on', 'the', 'mat'];
    return svg(`
      ${words.map((w, i) => label(60 + i * 58, 250, w, 11, W)).join('')}
      ${words.map((w, i) => `<line x1="${60 + i * 58}" y1="240" x2="${60 + i * 58}" y2="60" stroke="rgba(255,255,255,.08)"/>`).join('')}
      <path d="M118 240 C118 130 176 120 176 60" fill="none" stroke="${T}" stroke-width="2" opacity=".9"/>
      <path d="M176 240 C176 140 118 130 118 60" fill="none" stroke="${T}" stroke-width="2" opacity=".5"/>
      <path d="M118 240 C118 180 234 170 234 60" fill="none" stroke="${I}" stroke-width="1.6" opacity=".55"/>
      ${label(200, 36, '“cat” attends to “sat” and “mat”', 11, W, 'middle', 600)}
      ${label(200, 280, 'Weights are learned, not hand-coded', 9.5, M)}`);
  };

  /* ---------- LLM lifecycle ---------- */
  D_['llm-life'] = () => svg(`
    ${box(16, 100, 88, 64, 'Pretrain', { size: 10.5, sub: 'next token', stroke: I })}
    ${box(114, 100, 88, 64, 'SFT', { size: 10.5, sub: 'instructions', stroke: T })}
    ${box(212, 100, 88, 64, 'RLHF / DPO', { size: 9.5, sub: 'preferences', stroke: T })}
    ${box(310, 100, 76, 64, 'Deploy', { size: 10, sub: 'guardrails', stroke: G })}
    ${arrow(104, 132, 112, 132)}${arrow(202, 132, 210, 132)}${arrow(300, 132, 308, 132)}
    ${label(200, 52, 'Scale → align → serve', 12, W, 'middle', 600)}
    ${label(200, 210, 'Alignment changes behaviour, not knowledge', 10, M)}
    ${label(200, 236, 'Evaluate on your own tasks before trusting a benchmark', 10, M)}`);

  /* ---------- Fairness ---------- */
  D_['fairness'] = () => svg(`
    <line x1="200" y1="60" x2="200" y2="220" stroke="${M}" stroke-width="2"/>
    <line x1="90" y1="90" x2="310" y2="90" stroke="${M}" stroke-width="2"/>
    <circle cx="200" cy="60" r="7" fill="${G}"/>
    <path d="M90 90 V130" stroke="${D}"/><path d="M310 90 V130" stroke="${D}"/>
    <path d="M60 130 H120 L90 168 Z" fill="rgba(43,217,198,.2)" stroke="${T}"/>
    <path d="M280 130 H340 L310 168 Z" fill="rgba(214,69,69,.18)" stroke="#FF9B9B"/>
    ${label(90, 192, 'benefit', 9.5, T)}${label(310, 192, 'burden', 9.5, '#FF9B9B')}
    ${label(200, 250, 'Who is helped, who is harmed, who decides?', 10.5, W)}
    ${label(200, 275, 'Fairness is a choice among competing definitions', 9.5, M)}`);

  /* ---------- Research workflow ---------- */
  D_['research'] = () => svg(`
    ${box(20, 40, 110, 52, 'Literature', { size: 10.5, stroke: I })}
    ${box(150, 40, 110, 52, 'Hypothesis', { size: 10.5, stroke: I })}
    ${box(280, 40, 100, 52, 'Experiment', { size: 10.5, stroke: T })}
    ${box(280, 130, 100, 52, 'Analysis', { size: 10.5, stroke: T })}
    ${box(150, 130, 110, 52, 'Writing', { size: 10.5, stroke: G })}
    ${box(20, 130, 110, 52, 'Peer review', { size: 10, stroke: G })}
    ${arrow(130, 66, 148, 66)}${arrow(260, 66, 278, 66)}${arrow(330, 92, 330, 128)}${arrow(278, 156, 262, 156)}${arrow(148, 156, 132, 156)}
    ${label(200, 230, 'AI accelerates each step — verification stays human', 10.5, W)}
    ${label(200, 256, 'Keep a record of prompts, models and versions', 9.5, M)}`);

  /* ---------- Regularization ---------- */
  D_['regularization'] = () => svg(`
    <line x1="50" y1="230" x2="360" y2="230" stroke="${D}"/>
    <line x1="50" y1="230" x2="50" y2="50" stroke="${D}"/>
    <path d="M60 200 C120 90 200 70 350 60" fill="none" stroke="${I}" stroke-width="2"/>
    <path d="M60 205 C150 150 230 140 350 145" fill="none" stroke="${T}" stroke-width="2"/>
    ${label(300, 52, 'training error', 10, I, 'end')}
    ${label(300, 162, 'validation error', 10, T, 'end')}
    ${label(200, 262, 'Stop when validation stops improving', 10, M)}`);

  window.DIAGRAMS = D_;
})();

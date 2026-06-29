(function() {
  'use strict';

  const sidebar = document.getElementById('sidebar');
  const sidebarNav = document.getElementById('sidebarNav');
  const contentArea = document.getElementById('contentArea');
  const breadcrumb = document.getElementById('breadcrumb');
  const searchInput = document.getElementById('searchInput');
  const themeToggle = document.getElementById('themeToggle');
  const mobileOverlay = document.getElementById('mobileOverlay');

  let currentTopic = null;
  let currentSection = 0;

  // ============================================================
  // PROGRESS MANAGER
  // ============================================================
  const Prog = {
    KEY: 'js-prep-progress',

    load() {
      try {
        return JSON.parse(localStorage.getItem(this.KEY)) || {};
      } catch { return {}; }
    },

    save(data) {
      localStorage.setItem(this.KEY, JSON.stringify(data));
    },

    getAll() {
      return this.load();
    },

    getTopic(name) {
      const data = this.load();
      return data[name] || { status: 'not-started', score: null, mcqCorrect: 0, mcqTotal: 0 };
    },

    updateTopic(name, patch) {
      const data = this.load();
      data[name] = { ...this.getTopic(name), ...patch };
      this.save(data);
    },

    markComplete(name) {
      const t = this.getTopic(name);
      const next = t.status === 'completed' ? 'not-started' : 'completed';
      this.updateTopic(name, { status: next });
      return next;
    },

    markPerfect(name) {
      this.updateTopic(name, { status: 'perfect' });
    },

    markProgress(name) {
      const t = this.getTopic(name);
      if (t.status === 'not-started') {
        this.updateTopic(name, { status: 'in-progress' });
      }
    },

    saveMCQScore(name, correct, total) {
      const t = this.getTopic(name);
      const newPct = total > 0 ? Math.round((correct / total) * 100) : 0;
      const oldScore = t.score || 0;

      this.updateTopic(name, {
        mcqCorrect: correct,
        mcqTotal: total,
        score: Math.max(newPct, oldScore)
      });

      if (correct === total) {
        this.updateTopic(name, { status: 'perfect' });
      } else if (newPct >= 80 && t.status !== 'perfect') {
        this.updateTopic(name, { status: 'completed' });
      }
    },

    domainStats(domainName) {
      const data = this.load();
      const domain = DOMAINS.find(d => d.name === domainName);
      if (!domain) return { total: 0, completed: 0, inProgress: 0, notStarted: 0, pct: 0 };

      let completed = 0, inProgress = 0;
      for (const t of domain.topics) {
        const info = data[t];
        if (!info) { continue; }
        if (info.status === 'completed' || info.status === 'perfect') completed++;
        else if (info.status === 'in-progress') inProgress++;
      }
      const total = domain.topics.length;
      return {
        total,
        completed,
        inProgress,
        notStarted: total - completed - inProgress,
        pct: total ? Math.round((completed / total) * 100) : 0
      };
    },

    overallStats() {
      let total = 0, completed = 0, inProgress = 0;
      const data = this.load();
      for (const domain of DOMAINS) {
        for (const t of domain.topics) {
          total++;
          const info = data[t];
          if (!info) continue;
          if (info.status === 'completed' || info.status === 'perfect') completed++;
          else if (info.status === 'in-progress') inProgress++;
        }
      }
      return { total, completed, inProgress, notStarted: total - completed - inProgress, pct: total ? Math.round((completed / total) * 100) : 0 };
    },

    reset() {
      localStorage.removeItem(this.KEY);
    }
  };

  // ============================================================
  // THEME
  // ============================================================
  const savedTheme = localStorage.getItem('js-prep-theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeToggle.textContent = savedTheme === 'dark' ? '☀️ Light' : '🌙 Dark';

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('js-prep-theme', next);
    themeToggle.textContent = next === 'dark' ? '☀️ Light' : '🌙 Dark';
  });

  // ============================================================
  // SIDEBAR NAV
  // ============================================================
  function renderSidebar() {
    sidebarNav.innerHTML = '';
    DOMAINS.forEach((domain, di) => {
      const domainEl = document.createElement('div');
      domainEl.className = 'nav-domain';
      domainEl.innerHTML = `<span class="arrow">▼</span> ${domain.name}`;
      domainEl.dataset.domainIndex = di;

      const stats = Prog.domainStats(domain.name);

      const progressWrap = document.createElement('div');
      progressWrap.className = 'domain-progress-wrap';
      progressWrap.innerHTML = `
        <div class="domain-progress-bar"><div class="domain-progress-fill" style="width:${stats.pct}%"></div></div>
        <span class="domain-progress-label">${stats.completed}/${stats.total}</span>
      `;

      const itemsEl = document.createElement('div');
      itemsEl.className = 'nav-items';

      domain.topics.forEach((topic) => {
        const info = Prog.getTopic(topic);
        const item = document.createElement('a');
        item.className = 'nav-item';
        item.dataset.topic = topic;

        const nameSpan = document.createElement('span');
        nameSpan.textContent = topic;

        const dot = document.createElement('span');
        dot.className = `p-dot ${info.status}`;

        const scoreSpan = document.createElement('span');
        scoreSpan.className = 'p-score';

        if (info.score !== null && info.score !== undefined) {
          scoreSpan.textContent = info.score + '%';
          item.appendChild(nameSpan);
          item.appendChild(scoreSpan);
        } else {
          item.appendChild(nameSpan);
          item.appendChild(dot);
        }

        item.href = `#${encodeURIComponent(topic)}`;
        item.addEventListener('click', (e) => {
          e.preventDefault();
          navigateTo(topic);
          if (window.innerWidth <= 768) {
            sidebar.classList.remove('open');
            mobileOverlay.classList.remove('show');
          }
        });
        itemsEl.appendChild(item);
      });

      domainEl.addEventListener('click', () => {
        domainEl.classList.toggle('collapsed');
      });

      sidebarNav.appendChild(domainEl);
      sidebarNav.appendChild(progressWrap);
      sidebarNav.appendChild(itemsEl);
    });
  }

  function refreshSidebar() {
    renderSidebar();
    updateSidebarActive(currentTopic);
    scrollSidebarToTopic(currentTopic);
    // Re-bind hamburger since renderSidebar destroys it
  }

  function updateSidebarActive(topicName) {
    document.querySelectorAll('.nav-item').forEach(el => {
      el.classList.toggle('active', el.dataset.topic === topicName);
    });
  }

  function scrollSidebarToTopic(topicName) {
    const el = document.querySelector(`.nav-item[data-topic="${topicName}"]`);
    if (el) {
      el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  // ============================================================
  // ROUTER
  // ============================================================
  function navigateTo(topicName, section) {
    if (!topicName) return;
    currentTopic = topicName;
    currentSection = section || 0;
    window.location.hash = `#${encodeURIComponent(topicName)}`;
    Prog.markProgress(topicName);
    renderTopic(topicName, section);
    updateSidebarActive(topicName);
    scrollSidebarToTopic(topicName);
    document.getElementById('contentArea').scrollTop = 0;
    window.scrollTo({ top: 0 });
  }

  function navigateToDashboard() {
    currentTopic = null;
    window.location.hash = '#dashboard';
    renderDashboard();
  }

  function getTopicFromHash() {
    const hash = window.location.hash.slice(1);
    if (!hash) return null;
    try {
      return decodeURIComponent(hash);
    } catch {
      return null;
    }
  }

  function handleHashChange() {
    const hash = window.location.hash.slice(1);
    if (!hash || hash === 'dashboard') {
      renderDashboard();
      return;
    }
    const topic = getTopicFromHash();
    if (topic && TOPIC_DATA[topic]) {
      navigateTo(topic);
    } else if (DOMAINS.length > 0 && DOMAINS[0].topics.length > 0) {
      navigateTo(DOMAINS[0].topics[0]);
    }
  }

  window.addEventListener('hashchange', handleHashChange);

  // ============================================================
  // DASHBOARD VIEW
  // ============================================================
  function renderDashboard() {
    const overall = Prog.overallStats();
    const totalTopics = overall.total;

    breadcrumb.innerHTML = '<span>📊 Progress Dashboard</span>';

    let html = `<div class="dashboard-view fade-in">
      <div class="dashboard-header">
        <h2>📊 Progress Dashboard</h2>
        <p style="color:var(--text-3);font-size:.875rem;margin-top:.25rem">Track your learning across all topics.</p>
      </div>

      <div class="dashboard-stats">
        <div class="dashboard-stat">
          <div class="num">${overall.pct}%</div>
          <div class="label">Overall Progress</div>
          <div class="sub">${overall.completed} of ${totalTopics} topics</div>
        </div>
        <div class="dashboard-stat">
          <div class="num">${overall.completed}</div>
          <div class="label">Completed</div>
          <div class="sub" style="color:var(--success)">✅ Mastered</div>
        </div>
        <div class="dashboard-stat">
          <div class="num">${overall.inProgress}</div>
          <div class="label">In Progress</div>
          <div class="sub" style="color:var(--accent)">🔄 Started</div>
        </div>
        <div class="dashboard-stat">
          <div class="num">${overall.notStarted}</div>
          <div class="label">Not Started</div>
          <div class="sub" style="color:var(--text-3)">⏳ Pending</div>
        </div>
      </div>`;

    DOMAINS.forEach(domain => {
      const ds = Prog.domainStats(domain.name);
      if (ds.total === 0) return;
      html += `<div class="dashboard-domain">
        <div class="dashboard-domain-header">
          <h3>${domain.name}</h3>
          <span class="dd-count">${ds.completed}/${ds.total} (${ds.pct}%)</span>
        </div>
        <div class="domain-progress-wrap" style="margin:0 0 .75rem">
          <div class="domain-progress-bar"><div class="domain-progress-fill" style="width:${ds.pct}%"></div></div>
        </div>`;

      domain.topics.forEach(t => {
        const info = Prog.getTopic(t);
        let dotClass = 'dt-not-started';
        if (info.status === 'in-progress') dotClass = 'dt-in-progress';
        else if (info.status === 'completed' || info.status === 'perfect') dotClass = 'dt-completed';

        const scoreDisplay = info.score !== null ? `<span class="dt-score">${info.score}%</span>` : '';

        html += `<div class="dashboard-topic-row" data-topic="${t}">
          <span class="dt-dot ${dotClass}"></span>
          <span class="dt-name">${t}</span>
          ${scoreDisplay}
        </div>`;
      });

      html += `</div>`;
    });

    html += `<button class="reset-progress-btn" id="resetProgress">🗑️ Reset All Progress</button>`;
    html += `</div>`;

    contentArea.innerHTML = html;

    // Bind topic row clicks
    document.querySelectorAll('.dashboard-topic-row').forEach(el => {
      el.addEventListener('click', () => {
        navigateTo(el.dataset.topic);
      });
    });

    // Bind reset
    document.getElementById('resetProgress')?.addEventListener('click', () => {
      if (confirm('Are you sure? This will erase ALL progress data.')) {
        Prog.reset();
        renderDashboard();
        refreshSidebar();
      }
    });
  }

  // ============================================================
  // RENDER TOPIC
  // ============================================================
  function renderTopic(topicName, scrollToSection) {
    const data = TOPIC_DATA[topicName];
    if (!data) {
      contentArea.innerHTML = `<p>Topic "${topicName}" not found.</p>`;
      return;
    }

    const domain = getDomainForTopic(topicName);
    const info = Prog.getTopic(topicName);
    const isMarked = info.status === 'completed' || info.status === 'perfect';

    breadcrumb.innerHTML = `<a href="#dashboard" style="color:var(--text-3);text-decoration:none">📊</a> &rsaquo;
      <span>${domain}</span> &rsaquo; ${topicName}`;

    const sections = [
      { id: 'tldr', label: '0', title: 'TL;DR', badge: '0' },
      { id: 'nontech', label: '1', title: 'Non-Technical', badge: '1' },
      { id: 'technical', label: '2', title: 'Technical Deep Dive', badge: '2' },
      { id: 'interview', label: '3', title: 'Interview Q&A', badge: '3' },
      { id: 'graph', label: '4', title: 'Visual Graph', badge: '4' },
      { id: 'code', label: '5', title: 'Code Snippets', badge: '5' },
      { id: 'mcq', label: '6', title: 'Assessment', badge: '6' }
    ];

    let html = '';
    html += `<div class="topic-header fade-in">
      <span class="domain-badge">${domain}</span>
      <h2>${topicName}</h2>
      <div class="topic-status-bar">
        <span class="topic-status-badge ${info.status}">
          ${info.status === 'perfect' ? '🏆' : ''}
          ${info.status === 'completed' ? '✅' : ''}
          ${info.status === 'in-progress' ? '🔄' : ''}
          ${info.status === 'not-started' ? '⏳' : ''}
          ${info.status === 'perfect' ? 'Mastered' : info.status === 'completed' ? 'Completed' : info.status === 'in-progress' ? 'In Progress' : 'Not Started'}
        </span>
        ${info.score !== null ? `<span style="font-size:.75rem;color:var(--text-3)">Best Score: ${info.score}%</span>` : ''}
        <button class="topic-mark-btn ${isMarked ? 'marked' : ''}" id="markCompleteBtn">
          ${isMarked ? '✓ Marked Complete' : '○ Mark Complete'}
        </button>
      </div>
    </div>`;

    html += `<div class="topic-nav" id="topicNav">`;
    sections.forEach((s, i) => {
      html += `<a href="#" data-section="${i}" class="${i === 0 ? 'active' : ''}">${s.badge}. ${s.title}</a>`;
    });
    html += `</div>`;

    // Section 0: TLDR
    html += `<div class="section" data-section="0" id="sec-tldr">
      <div class="section-title"><span class="badge">0</span> TL;DR — Quick Revision</div>
      <div class="tldr-card">${data.tldr}</div>
    </div>`;

    // Section 1: Non-technical
    html += `<div class="section" data-section="1" id="sec-nontech" style="display:none">
      <div class="section-title"><span class="badge">1</span> Non-Technical Definition</div>
      <div class="nontech-card">${data.nonTechnical}</div>
    </div>`;

    // Section 2: Technical deep dive
    html += `<div class="section" data-section="2" id="sec-technical" style="display:none">
      <div class="section-title"><span class="badge">2</span> Technical Deep Dive</div>
      <div class="tech-content">${data.technical}</div>
      <div class="answer-box">
        <div class="answer-box-label">📋 Interview Answer</div>
        <div class="answer-box-content">${data.interviewAnswer}</div>
      </div>
    </div>`;

    // Section 3: Interview Q&A
    html += `<div class="section" data-section="3" id="sec-interview" style="display:none">
      <div class="section-title"><span class="badge">3</span> Interview Questions & Answers</div>`;
    data.interviewQA.forEach((qa, i) => {
      html += `<div class="qa-item">
        <div class="qa-question">
          <span><span class="q-num">${i + 1}</span> ${qa.q}</span>
          <span class="q-arrow">▼</span>
        </div>
        <div class="qa-answer">${qa.a}</div>
      </div>`;
    });
    html += `</div>`;

    // Section 4: Visual Graph
    html += `<div class="section" data-section="4" id="sec-graph" style="display:none">
      <div class="section-title"><span class="badge">4</span> Visual Diagram</div>
      <div class="graph-container" id="graphContainer"></div>
    </div>`;

    // Section 5: Code Snippets
    html += `<div class="section" data-section="5" id="sec-code" style="display:none">
      <div class="section-title"><span class="badge">5</span> Code Examples</div>`;
    if (data.codeSnippets.length > 0) {
      html += `<div class="code-tabs" id="codeTabs">`;
      data.codeSnippets.forEach((s, i) => {
        html += `<button class="code-tab ${i === 0 ? 'active' : ''}" data-tab="${i}">${s.title}</button>`;
      });
      html += `</div>`;
      data.codeSnippets.forEach((s, i) => {
        html += `<div class="code-block ${i === 0 ? 'active' : ''}" data-code="${i}">
          <div class="code-header">
            <span class="code-title">${s.title}</span>
            <button class="code-copy" onclick="copyCode(this)">📋 Copy</button>
          </div>
          <pre>${highlightCode(s.code)}</pre>
        </div>`;
      });
    }
    html += `</div>`;

    // Section 6: MCQ
    html += `<div class="section" data-section="6" id="sec-mcq" style="display:none">
      <div class="section-title"><span class="badge">6</span> MCQ Assessment</div>
      <div class="mcq-score" id="mcqScore">Answer the questions and click Submit to check your understanding.</div>`;
    data.mcqs.forEach((mcq, i) => {
      html += `<div class="mcq-item" data-mcq="${i}">
        <div class="mcq-question"><span class="mcq-qnum">${i + 1}</span> ${mcq.q}</div>
        <div class="mcq-options">`;
      mcq.opts.forEach((opt, oi) => {
        html += `<label class="mcq-option">
          <input type="radio" name="mcq_${i}" value="${oi}">
          <span>${opt}</span>
        </label>`;
      });
      html += `</div>
        <div class="mcq-feedback" id="mcqFeedback_${i}"></div>
        <button class="mcq-submit" data-mcq="${i}">Submit Answer</button>
      </div>`;
    });
    html += `</div>`;

    // Section nav arrows
    html += `<div class="section-nav" id="sectionNav">
      <a href="#" id="prevSection">← Previous</a>
      <a href="#" id="nextSection">Next →</a>
    </div>`;

    contentArea.innerHTML = html;

    // Post-render setup
    setupTopicInteractions(data, topicName);
    if (scrollToSection !== undefined) {
      showSection(scrollToSection);
    } else {
      showSection(0);
    }
    renderGraph(topicName);
  }

  // ============================================================
  // SECTION NAVIGATION
  // ============================================================
  function showSection(index) {
    document.querySelectorAll('.section').forEach(el => {
      el.style.display = 'none';
    });
    document.querySelectorAll('.topic-nav a').forEach(el => {
      el.classList.remove('active');
    });

    const target = document.querySelector(`.section[data-section="${index}"]`);
    if (target) {
      target.style.display = 'block';
    }

    const navLink = document.querySelector(`.topic-nav a[data-section="${index}"]`);
    if (navLink) {
      navLink.classList.add('active');
    }

    currentSection = index;
    updateSectionNav(index);
  }

  function updateSectionNav(index) {
    const prev = document.getElementById('prevSection');
    const next = document.getElementById('nextSection');
    if (prev) prev.style.visibility = index <= 0 ? 'hidden' : 'visible';
    if (next) {
      const maxSection = 6;
      next.style.visibility = index >= maxSection ? 'hidden' : 'visible';
    }
  }

  function setupTopicInteractions(data, topicName) {
    // Topic nav click
    document.querySelectorAll('.topic-nav a').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        const idx = parseInt(el.dataset.section);
        showSection(idx);
      });
    });

    // Prev/Next
    document.getElementById('prevSection').addEventListener('click', (e) => {
      e.preventDefault();
      if (currentSection > 0) showSection(currentSection - 1);
    });
    document.getElementById('nextSection').addEventListener('click', (e) => {
      e.preventDefault();
      if (currentSection < 6) showSection(currentSection + 1);
    });

    // Mark Complete button
    document.getElementById('markCompleteBtn')?.addEventListener('click', function() {
      const newStatus = Prog.markComplete(topicName);
      const isMarked = newStatus === 'completed';
      this.textContent = isMarked ? '✓ Marked Complete' : '○ Mark Complete';
      this.classList.toggle('marked', isMarked);

      const badge = document.querySelector('.topic-status-badge');
      if (badge) {
        badge.className = `topic-status-badge ${newStatus}`;
        badge.innerHTML = isMarked ? '✅ Completed' : '⏳ Not Started';
      }

      refreshSidebar();
    });

    // Interview Q&A accordion
    document.querySelectorAll('.qa-item').forEach(el => {
      el.addEventListener('click', () => {
        el.classList.toggle('open');
      });
    });

    // Code tabs
    document.querySelectorAll('.code-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const idx = tab.dataset.tab;
        document.querySelectorAll('.code-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        document.querySelectorAll('.code-block').forEach(b => b.classList.remove('active'));
        document.querySelector(`.code-block[data-code="${idx}"]`).classList.add('active');
      });
    });

    // MCQ
    document.querySelectorAll('.mcq-submit').forEach(btn => {
      btn.addEventListener('click', function() {
        const idx = parseInt(this.dataset.mcq);
        const mcq = data.mcqs[idx];
        const selected = document.querySelector(`input[name="mcq_${idx}"]:checked`);
        const feedback = document.getElementById(`mcqFeedback_${idx}`);
        const options = document.querySelectorAll(`.mcq-item[data-mcq="${idx}"] .mcq-option`);

        if (!selected) {
          feedback.textContent = 'Please select an answer.';
          feedback.className = 'mcq-feedback show wrong';
          return;
        }

        const userAns = parseInt(selected.value);
        const isCorrect = userAns === mcq.ans;

        options.forEach((opt, oi) => {
          opt.classList.add('disabled');
          if (oi === mcq.ans) opt.classList.add('correct');
          if (oi === userAns && !isCorrect) opt.classList.add('wrong');
        });

        this.disabled = true;

        if (isCorrect) {
          feedback.textContent = '✅ Correct! Well done.';
          feedback.className = 'mcq-feedback show correct';
        } else {
          feedback.textContent = `❌ Incorrect. The correct answer was: "${mcq.opts[mcq.ans]}"`;
          feedback.className = 'mcq-feedback show wrong';
        }

        updateMCQScore(data.mcqs.length, topicName);
      });
    });
  }

  function updateMCQScore(total, topicName) {
    const answered = document.querySelectorAll('.mcq-submit:disabled').length;
    const correct = document.querySelectorAll('.mcq-feedback.correct').length;
    const scoreEl = document.getElementById('mcqScore');
    if (answered === total) {
      const pct = Math.round((correct / total) * 100);
      let grade = 'Needs Improvement';
      if (pct >= 90) grade = 'Excellent! 🎉';
      else if (pct >= 70) grade = 'Good Job! 👍';
      else if (pct >= 50) grade = 'Keep Practicing 💪';
      scoreEl.textContent = `Score: ${correct}/${total} (${pct}%) — ${grade}`;

      // Save MCQ result to progress
      if (topicName) {
        Prog.saveMCQScore(topicName, correct, total);
        refreshSidebar();

        // Update status badge and button
        const info = Prog.getTopic(topicName);
        const badge = document.querySelector('.topic-status-badge');
        if (badge) {
          badge.className = `topic-status-badge ${info.status}`;
          let icon = '⏳';
          if (info.status === 'perfect') icon = '🏆';
          else if (info.status === 'completed') icon = '✅';
          else if (info.status === 'in-progress') icon = '🔄';
          badge.innerHTML = `${icon} ${info.status === 'perfect' ? 'Mastered' : info.status === 'completed' ? 'Completed' : info.status === 'in-progress' ? 'In Progress' : 'Not Started'}`;
        }

        const markBtn = document.getElementById('markCompleteBtn');
        if (markBtn && (info.status === 'completed' || info.status === 'perfect')) {
          markBtn.textContent = '✓ Marked Complete';
          markBtn.classList.add('marked');
        }
      }
    } else {
      scoreEl.textContent = `Answered: ${answered}/${total} | Correct: ${correct}`;
    }
  }

  // ============================================================
  // GRAPH RENDERER
  // ============================================================
  function renderGraph(topicName) {
    const container = document.getElementById('graphContainer');
    if (!container) return;
    const data = TOPIC_DATA[topicName];
    if (!data) return;
    const graphKey = data.graph || 'default';
    generateGraphSVG(graphKey, container);
  }

  // ============================================================
  // CODE HIGHLIGHTING
  // ============================================================
  function highlightCode(code) {
    const escape = (s) => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const lines = code.split('\n');
    const highlighted = lines.map(line => {
      let escaped = escape(line);
      escaped = escaped.replace(/\/\/.*/g, m => `<span class="c">${m}</span>`);
      escaped = escaped.replace(/"([^"]*)"/g, '<span class="s">"$1"</span>');
      escaped = escaped.replace(/'([^']*)'/g, "<span class='s'>'$1'</span>");
      escaped = escaped.replace(/\`([^\`]*)\`/g, '<span class="s">`$1`</span>');
      const keywords = /\b(const|let|var|function|return|if|else|for|while|class|new|this|async|await|import|export|default|from|try|catch|throw|typeof|instanceof|of|in|switch|case|break|continue|console|log|error|null|undefined|true|false|Promise|setTimeout|setInterval|queueMicrotask|process)\b/g;
      escaped = escaped.replace(keywords, '<span class="kw">$1</span>');
      escaped = escaped.replace(/\b(\d+\.?\d*)\b/g, '<span class="m">$1</span>');
      escaped = escaped.replace(/\b([a-zA-Z_$]\w*)\s*\(/g, '<span class="f">$1</span>(');
      return escaped;
    });
    return highlighted.join('\n');
  }

  // ============================================================
  // COPY CODE
  // ============================================================
  window.copyCode = function(btn) {
    const pre = btn.closest('.code-block').querySelector('pre');
    const text = pre.textContent;
    navigator.clipboard.writeText(text).then(() => {
      btn.textContent = '✓ Copied!';
      setTimeout(() => { btn.textContent = '📋 Copy'; }, 2000);
    });
  };

  // ============================================================
  // SEARCH
  // ============================================================
  searchInput.addEventListener('input', function() {
    const q = this.value.toLowerCase().trim();

    document.querySelectorAll('.nav-domain').forEach(el => {
      el.style.display = q ? 'none' : '';
    });

    document.querySelectorAll('.domain-progress-wrap').forEach(el => {
      el.style.display = q ? 'none' : '';
    });

    document.querySelectorAll('.nav-items').forEach(el => {
      el.style.display = '';
    });

    document.querySelectorAll('.nav-item').forEach(el => {
      const topic = el.dataset.topic.toLowerCase();
      const matches = !q || topic.includes(q);
      el.style.display = matches ? '' : 'none';
    });

    if (q) {
      document.querySelectorAll('.nav-domain').forEach(el => {
        const next = el.nextElementSibling;
        // Skip progress wraps
        let sibling = next;
        while (sibling && sibling.classList.contains('domain-progress-wrap')) {
          sibling = sibling.nextElementSibling;
        }
        if (sibling && sibling.classList.contains('nav-items')) {
          const visible = Array.from(sibling.querySelectorAll('.nav-item')).some(item => item.style.display !== 'none');
          el.style.display = visible ? '' : 'none';
          if (visible) el.classList.remove('collapsed');
        }
      });
    }
  });

  // ============================================================
  // MOBILE SIDEBAR
  // ============================================================
  document.querySelector('.sidebar-toggle')?.addEventListener('click', () => {
    sidebar.classList.remove('open');
    mobileOverlay.classList.remove('show');
  });

  document.querySelector('.sidebar-header h1')?.addEventListener('click', () => {
    if (window.innerWidth <= 768) {
      sidebar.classList.toggle('open');
      mobileOverlay.classList.toggle('show');
    }
  });

  mobileOverlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    mobileOverlay.classList.remove('show');
  });

  // ============================================================
  // INIT
  // ============================================================
  renderSidebar();

  const initialHash = window.location.hash.slice(1);
  if (initialHash === 'dashboard') {
    renderDashboard();
  } else {
    const topic = getTopicFromHash();
    if (topic && TOPIC_DATA[topic]) {
      navigateTo(topic);
    } else if (DOMAINS.length > 0 && DOMAINS[0].topics.length > 0) {
      navigateTo(DOMAINS[0].topics[0]);
    }
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      if (currentSection < 6) showSection(currentSection + 1);
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (currentSection > 0) showSection(currentSection - 1);
    }
    if (e.key === '/' && !e.ctrlKey) {
      e.preventDefault();
      searchInput.focus();
    }
  });

  // Mobile hamburger
  const hamburger = document.createElement('button');
  hamburger.className = 'sidebar-toggle';
  hamburger.style.cssText = 'display:block;background:none;border:none;color:var(--text);font-size:1.25rem;cursor:pointer;padding:.25rem;margin-right:.5rem';
  hamburger.textContent = '☰';
  hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    mobileOverlay.classList.toggle('show');
  });

  const topBar = document.querySelector('.top-bar');
  topBar.insertBefore(hamburger, topBar.firstChild);

})();

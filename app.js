(() => {
  const STORAGE_KEY = 'oab48_trabalho_state_v1';

  const defaultState = {
    examDate: '2027-02-28',
    lastLocation: { view: 'pecas', questionIndex: 0, teseIndex: 0, praticaIndex: 0 },
    answeredQuestions: {},
    tesesHistory: {},
    praticaHistory: {},
    simuladoDraft: {
      durationMinutes: 300,
      remainingSeconds: 18000,
      pecaText: '',
      questoesText: {},
      rubricScores: {},
      questoesScores: {},
      lastFinalScore: null,
      history: []
    },
    dailyLog: {}
  };

  let state = loadState();
  let currentLevelFilter = 'todos';
  let currentModuloFilter = null;
  let qTimerInterval = null;
  let qElapsedSeconds = 0;
  let simTimerInterval = null;
  let simRunning = false;
  let newWorker = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        lastLocation: { ...defaultState.lastLocation, ...(parsed.lastLocation || {}) },
        simuladoDraft: { ...defaultState.simuladoDraft, ...(parsed.simuladoDraft || {}) }
      };
    } catch (e) {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Falha ao salvar no localStorage:', e);
    }
  }

  function todayISO() {
    return new Date().toISOString().slice(0, 10);
  }

  function switchView(viewName, saveLocation = true) {
    document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));

    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    const navBtn = document.querySelector(`.nav-item[data-view="${viewName}"]`);
    if (navBtn) navBtn.classList.add('active');

    if (saveLocation && viewName !== 'home' && viewName !== 'stats') {
      state.lastLocation.view = viewName;
      saveState();
    }

    stopQuestionTimer();

    if (viewName === 'home') renderHome();
    if (viewName === 'pecas') renderPecaQuestion();
    if (viewName === 'teses') renderTeseCase();
    if (viewName === 'pratica') renderPraticaPeca();
    if (viewName === 'simulado') renderSimulado();
    if (viewName === 'stats') renderStats();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderHome() {
    updateCountdown();

    const totalItems =
      window.OAB_QUESTOES_PECAS.length +
      window.OAB_CASOS_TESES.length +
      window.OAB_PECAS_PRATICAS.length;

    const doneItems =
      Object.keys(state.answeredQuestions).length +
      Object.keys(state.tesesHistory).length +
      Object.keys(state.praticaHistory).length;

    const pct = totalItems > 0 ? Math.min(100, Math.round((doneItems / totalItems) * 100)) : 0;
    document.getElementById('globalProgressText').textContent = `${pct}% concluído (${doneItems}/${totalItems})`;
    document.getElementById('globalProgressBar').style.width = `${pct}%`;

    const answers = Object.values(state.answeredQuestions);
    const totalAns = answers.length;
    const correctAns = answers.filter(a => a.correct).length;
    const acc = totalAns > 0 ? Math.round((correctAns / totalAns) * 100) : 0;
    const avgSec = totalAns > 0 ? Math.round(answers.reduce((s, a) => s + (a.timeSec || 0), 0) / totalAns) : 0;

    document.getElementById('kpiTotalAnswered').textContent = totalAns + Object.keys(state.praticaHistory).length;
    document.getElementById('kpiAccuracy').textContent = `${acc}%`;
    document.getElementById('kpiAvgTime').textContent = `${avgSec}s`;
    document.getElementById('kpiLastSimulado').textContent =
      state.simuladoDraft.lastFinalScore !== null ? `${state.simuladoDraft.lastFinalScore.toFixed(2)}` : '--';

    renderDifficulties();
    renderModulesGrid();
  }

  function updateCountdown() {
    const target = new Date(`${state.examDate}T13:00:00`);
    const now = new Date();
    const diffMs = target - now;
    const days = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));

    document.getElementById('countdownDays').textContent = `${days} dias`;
    const parts = state.examDate.split('-');
    document.getElementById('countdownDateLabel').textContent =
      parts.length === 3 ? `Prova: ${parts[2]}/${parts[1]}/${parts[0]}` : 'Definir data';
  }

  function renderDifficulties() {
    const container = document.getElementById('difficultiesContent');
    const wrongs = Object.values(state.answeredQuestions).filter(a => !a.correct);

    if (wrongs.length === 0) {
      container.innerHTML = `
        <p>Nenhum erro recorrente registrado até o momento. Continue treinando os casos de <strong>nível extremo</strong> para testar pegadinhas processuais e prazos recursais.</p>
      `;
      return;
    }

    const bySubject = {};
    wrongs.forEach(w => {
      const key = w.pecaTipo || w.materia || 'Geral';
      bySubject[key] = (bySubject[key] || 0) + 1;
    });

    const sorted = Object.entries(bySubject).sort((a, b) => b[1] - a[1]);
    const topWeak = sorted[0];

    container.innerHTML = `
      <div style="margin-bottom: 10px;">
        <strong style="color: #fca5a5;">Ponto de maior atenção:</strong> ${topWeak[0]} (${topWeak[1]} erro(s) registrado(s)).
      </div>
      <div style="display:flex; flex-direction:column; gap:8px;">
        ${sorted.slice(0, 3).map(([tema, count]) => `
          <div style="background: rgba(239,68,68,0.1); border:1px solid rgba(239,68,68,0.28); padding:10px 12px; border-radius:10px; display:flex; justify-content:space-between; align-items:center;">
            <span><strong>${tema}</strong> — Revisar fundamento legal e cabimento</span>
            <span class="badge badge-extremo">${count} erro(s)</span>
          </div>
        `).join('')}
      </div>
      <p style="margin-top:10px; font-size:0.8rem; color: var(--accent-purple-light);">
        Nota pedagógica: acertar o cabimento na múltipla escolha não substitui a redação integral da peça no modo Redação.
      </p>
    `;
  }

  function renderModulesGrid() {
    const grid = document.getElementById('modulesGrid');
    grid.innerHTML = window.OAB_MODULOS.map(mod => {
      const qCount = window.OAB_QUESTOES_PECAS.filter(q => q.moduloId === mod.id).length;
      const tCount = window.OAB_CASOS_TESES.filter(t => t.moduloId === mod.id).length;
      const pCount = window.OAB_PECAS_PRATICAS.filter(p => p.moduloId === mod.id).length;

      return `
        <div class="module-card" data-mod-id="${mod.id}">
          <div>
            <div class="module-num">${mod.categoria}</div>
            <div class="module-name">${mod.titulo}</div>
            <p style="font-size: 0.82rem; color: var(--text-secondary);">${mod.descricao}</p>
          </div>
          <div class="module-meta">
            <span>${qCount + tCount + pCount > 0 ? `${qCount} casos • ${tCount} teses • ${pCount} peças` : 'Trilha de estudo'}</span>
            <span style="color: var(--accent-purple-light); font-weight:700;">Abrir →</span>
          </div>
        </div>
      `;
    }).join('');

    grid.querySelectorAll('.module-card').forEach(card => {
      card.addEventListener('click', () => {
        const modId = Number(card.dataset.modId);
        if (modId === 14) return switchView('teses');
        if (modId === 15) return switchView('simulado');
        if (modId === 2 || modId === 3 || modId === 4) {
          const idx = window.OAB_PECAS_PRATICAS.findIndex(p => p.moduloId === modId);
          if (idx >= 0) {
            state.lastLocation.praticaIndex = idx;
            saveState();
            return switchView('pratica');
          }
        }
        currentModuloFilter = modId;
        const qIdx = window.OAB_QUESTOES_PECAS.findIndex(q => q.moduloId === modId);
        if (qIdx >= 0) {
          state.lastLocation.questionIndex = qIdx;
          saveState();
        }
        switchView('pecas');
      });
    });
  }

  function startQuestionTimer() {
    stopQuestionTimer();
    qElapsedSeconds = 0;
    updateTimerDisplay();
    qTimerInterval = setInterval(() => {
      qElapsedSeconds++;
      updateTimerDisplay();
    }, 1000);
  }

  function stopQuestionTimer() {
    if (qTimerInterval) clearInterval(qTimerInterval);
    qTimerInterval = null;
  }

  function updateTimerDisplay() {
    const mins = String(Math.floor(qElapsedSeconds / 60)).padStart(2, '0');
    const secs = String(qElapsedSeconds % 60).padStart(2, '0');
    const el = document.getElementById('questionTimer');
    if (el) el.textContent = `${mins}:${secs}`;
  }

  function getFilteredQuestions() {
    let list = window.OAB_QUESTOES_PECAS;
    if (currentLevelFilter !== 'todos') {
      list = list.filter(q => q.nivel === currentLevelFilter);
    }
    return list;
  }

  function renderPecaQuestion() {
    const container = document.getElementById('pecaQuestionContainer');
    const list = getFilteredQuestions();

    if (list.length === 0) {
      container.innerHTML = `<div class="card">Nenhuma questão encontrada para este filtro.</div>`;
      return;
    }

    if (state.lastLocation.questionIndex >= list.length) {
      state.lastLocation.questionIndex = 0;
    }

    const q = list[state.lastLocation.questionIndex];
    const saved = state.answeredQuestions[q.id];

    if (!saved) startQuestionTimer();
    else stopQuestionTimer();

    container.innerHTML = `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <span class="badge badge-${q.nivel}">Nível ${q.nivel}</span>
          <span style="font-size:0.8rem; color:var(--text-secondary);">Caso ${state.lastLocation.questionIndex + 1} de ${list.length} • ${q.materia}</span>
        </div>

        <div class="question-enunciado">${q.enunciado}</div>

        <div class="options-list" id="optionsList">
          ${q.alternativas.map(alt => {
            let cls = 'option-btn';
            if (saved) {
              if (alt.letra === q.correta) cls += ' correct';
              else if (alt.letra === saved.chosen) cls += ' wrong';
            }
            return `
              <button class="${cls}" data-letra="${alt.letra}" ${saved ? 'disabled' : ''} type="button">
                <span class="option-letter">${alt.letra})</span>
                <span>${alt.texto}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${saved ? renderPecaExplanation(q, saved) : ''}

        <div style="display:flex; justify-content:space-between; gap:10px; margin-top:16px;">
          <button class="btn btn-outline btn-sm" id="btnPrevQ" type="button">← Anterior</button>
          ${saved ? `<button class="btn btn-outline btn-sm" id="btnRetryQ" type="button">Refazer Caso</button>` : ''}
          <button class="btn btn-primary btn-sm" id="btnNextQ" type="button">Próximo Caso →</button>
        </div>
      </div>
    `;

    container.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.letra;
        const isCorrect = chosen === q.correta;
        stopQuestionTimer();

        state.answeredQuestions[q.id] = {
          correct: isCorrect,
          chosen,
          timeSec: qElapsedSeconds,
          materia: q.materia,
          pecaTipo: q.pecaTipo,
          teseChave: q.teseChave,
          date: todayISO()
        };

        const d = todayISO();
        if (!state.dailyLog[d]) state.dailyLog[d] = { answered: 0, correct: 0 };
        state.dailyLog[d].answered += 1;
        if (isCorrect) state.dailyLog[d].correct += 1;

        saveState();
        renderPecaQuestion();
      });
    });

    document.getElementById('btnPrevQ')?.addEventListener('click', () => {
      state.lastLocation.questionIndex = (state.lastLocation.questionIndex - 1 + list.length) % list.length;
      saveState();
      renderPecaQuestion();
    });

    document.getElementById('btnNextQ')?.addEventListener('click', () => {
      state.lastLocation.questionIndex = (state.lastLocation.questionIndex + 1) % list.length;
      saveState();
      renderPecaQuestion();
    });

    document.getElementById('btnRetryQ')?.addEventListener('click', () => {
      delete state.answeredQuestions[q.id];
      saveState();
      renderPecaQuestion();
    });
  }

  function renderPecaExplanation(q, saved) {
    const exp = q.explicacao;
    return `
      <div class="feedback-box">
        <div class="feedback-header" style="color: ${saved.correct ? 'var(--success)' : 'var(--danger)'};">
          ${saved.correct ? '✅ Resposta Correta!' : '❌ Resposta Incorreta — Analise os critérios da FGV:'}
        </div>
        <div class="feedback-grid">
          <div class="feedback-item">
            <strong>1. Peça Processual Correta</strong>
            ${exp.pecaCorreta}
          </div>
          <div class="feedback-item">
            <strong>2. Fato do Enunciado que Determina o Cabimento</strong>
            ${exp.fatoDeterminante}
          </div>
          <div class="feedback-item" style="white-space: pre-line;">
            <strong>3. Por que as outras três alternativas estão erradas</strong>
            ${exp.porQueErradas}
          </div>
          <div class="feedback-item">
            <strong>4. Fundamento Legal e Jurisprudencial</strong>
            ${exp.fundamentoLegal}
          </div>
          <div class="feedback-item">
            <strong>5. Prazo Aplicável</strong>
            ${exp.prazo}
          </div>
          <div class="feedback-item">
            <strong>6. Competência e Endereçamento</strong>
            ${exp.competenciaEnderecamento}
          </div>
          <div class="feedback-item">
            <strong>7. Requisitos Específicos da Peça</strong>
            ${exp.requisitosEspecificos}
          </div>
        </div>
      </div>
    `;
  }

  function renderTeseCase() {
    const container = document.getElementById('tesesContainer');
    const list = window.OAB_CASOS_TESES;
    const idx = state.lastLocation.teseIndex % list.length;
    const item = list[idx];
    const saved = state.tesesHistory[item.id];

    container.innerHTML = `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <span class="badge badge-${item.nivel}">Nível ${item.nivel}</span>
          <span style="font-size:0.8rem; color:var(--text-secondary);">Caso ${idx + 1} de ${list.length} • ${item.materia}</span>
        </div>
        <h3 style="margin-top:10px; font-size:1.02rem;">${item.titulo}</h3>
        <div class="question-enunciado">${item.enunciado}</div>

        <label class="field-label">1. Identifique o problema jurídico central:</label>
        <textarea class="legal-input" id="tese-f1" rows="2" placeholder="Qual a controvérsia jurídica posta no caso?">${saved?.answers?.f1 || ''}</textarea>

        <label class="field-label">2. Indique a tese jurídica adequada:</label>
        <textarea class="legal-input" id="tese-f2" rows="3" placeholder="Desenvolva o raciocínio jurídico aplicável...">${saved?.answers?.f2 || ''}</textarea>

        <label class="field-label">3. Fundamente com dispositivo legal, súmula ou OJ:</label>
        <input class="legal-input" id="tese-f3" type="text" placeholder="Ex: Art. 224, § 2º, CLT; Súmula 102, I, TST..." value="${saved?.answers?.f3 || ''}" />

        <label class="field-label">4. Apresente a consequência jurídica:</label>
        <textarea class="legal-input" id="tese-f4" rows="2" placeholder="O que decorre juridicamente da tese defendida?">${saved?.answers?.f4 || ''}</textarea>

        <label class="field-label">5. Formule o pedido correspondente:</label>
        <textarea class="legal-input" id="tese-f5" rows="2" placeholder="Como deve constar no rol de pedidos da peça?">${saved?.answers?.f5 || ''}</textarea>

        <div style="margin-top:14px; display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary" id="btnCorrigirTese" type="button">Submeter para Correção FGV</button>
          <button class="btn btn-outline btn-sm" id="btnNextTese" type="button">Próximo Caso →</button>
        </div>

        ${saved ? renderTeseCorrection(item, saved) : ''}
      </div>
    `;

    document.getElementById('btnCorrigirTese').addEventListener('click', () => {
      const answers = {
        f1: document.getElementById('tese-f1').value.trim(),
        f2: document.getElementById('tese-f2').value.trim(),
        f3: document.getElementById('tese-f3').value.trim(),
        f4: document.getElementById('tese-f4').value.trim(),
        f5: document.getElementById('tese-f5').value.trim()
      };

      const fullText = Object.values(answers).join(' ').toLowerCase();
      const matched = item.palavrasChave.filter(kw => fullText.includes(kw.toLowerCase()));
      const missing = item.palavrasChave.filter(kw => !fullText.includes(kw.toLowerCase()));
      const scorePct = Math.round((matched.length / item.palavrasChave.length) * 100);

      state.tesesHistory[item.id] = {
        answers,
        matched,
        missing,
        scorePct,
        date: todayISO()
      };
      saveState();
      renderTeseCase();
    });

    document.getElementById('btnNextTese').addEventListener('click', () => {
      state.lastLocation.teseIndex = (idx + 1) % list.length;
      saveState();
      renderTeseCase();
    });
  }

  function renderTeseCorrection(item, saved) {
    const g = item.gabarito;
    return `
      <div class="feedback-box">
        <div class="feedback-header" style="color: #fde047;">
          📋 Correção Analítica — Aderência ao Espelho: ${saved.scorePct}%
        </div>
        <div class="feedback-grid">
          <div class="feedback-item">
            <strong>Elementos-chave identificados na sua resposta</strong>
            ${saved.matched.length > 0 ? saved.matched.join(', ') : 'Nenhum termo técnico-chave detectado. Revise a fundamentação abaixo.'}
          </div>
          <div class="feedback-item">
            <strong>Pontos/Dispositivos possivelmente esquecidos</strong>
            ${saved.missing.length > 0 ? saved.missing.join(', ') : 'Excelente! Você abordou todos os núcleos esperados.'}
          </div>
          <div class="feedback-item">
            <strong>1. Problema Jurídico Esperado</strong>
            ${g.problemaJuridico}
          </div>
          <div class="feedback-item" style="white-space: pre-line;">
            <strong>2. Tese Jurídica Completa</strong>
            ${g.teseAdequada}
          </div>
          <div class="feedback-item">
            <strong>3. Fundamentação Legal e Sumular Obrigatória</strong>
            ${g.dispositivos}
          </div>
          <div class="feedback-item">
            <strong>4. Consequência Jurídica</strong>
            ${g.consequenciaJuridica}
          </div>
          <div class="feedback-item" style="white-space: pre-line;">
            <strong>5. Formulação Ideal do Pedido</strong>
            ${g.pedidos}
          </div>
          <div class="feedback-item" style="border-left: 3px solid var(--accent-gold);">
            <strong>💡 Como alcançar pontuação máxima na FGV</strong>
            ${g.dicaFGV}
          </div>
        </div>
      </div>
    `;
  }

  function renderPraticaPeca() {
    const container = document.getElementById('praticaPecasContainer');
    const list = window.OAB_PECAS_PRATICAS;
    const idx = state.lastLocation.praticaIndex % list.length;
    const peca = list[idx];
    const saved = state.praticaHistory[peca.id] || { text: '', rubricScores: {}, evaluated: false };

    container.innerHTML = `
      <div class="card">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <span class="badge badge-${peca.nivel}">Nível ${peca.nivel}</span>
          <span style="font-size:0.8rem; color:var(--text-secondary);">Proposta ${idx + 1} de ${list.length}</span>
        </div>
        <h3 style="margin-top:8px;">${peca.pecaNome}</h3>
        <div class="question-enunciado">${peca.enunciado}</div>

        <label class="field-label">Redija sua peça completa (Endereçamento, Qualificação, Fatos, Direito, Pedidos e Fechamento):</label>
        <textarea class="legal-input" id="praticaText" rows="12" placeholder="EXCELENTÍSSIMO SENHOR DOUTOR JUIZ DO TRABALHO DA...">${saved.text || ''}</textarea>

        <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary" id="btnAvaliarPeca" type="button">Liberar Espelho e Rubrica FGV (0 a 5,0)</button>
          <button class="btn btn-outline btn-sm" id="btnNextPratica" type="button">Próxima Peça →</button>
        </div>

        ${saved.evaluated ? renderPraticaRubric(peca, saved) : ''}
      </div>
    `;

    const textarea = document.getElementById('praticaText');
    textarea.addEventListener('input', () => {
      state.praticaHistory[peca.id] = {
        ...saved,
        text: textarea.value
      };
      saveState();
    });

    document.getElementById('btnAvaliarPeca').addEventListener('click', () => {
      state.praticaHistory[peca.id] = {
        ...saved,
        text: textarea.value,
        evaluated: true,
        date: todayISO()
      };
      saveState();
      renderPraticaPeca();
    });

    document.getElementById('btnNextPratica').addEventListener('click', () => {
      state.lastLocation.praticaIndex = (idx + 1) % list.length;
      saveState();
      renderPraticaPeca();
    });
  }

  function renderPraticaRubric(peca, saved) {
    let total = 0;
    peca.rubricaFGV.forEach(r => {
      total += Number(saved.rubricScores?.[r.id] || 0);
    });

    return `
      <div class="feedback-box">
        <div class="feedback-header" style="color: #fde047;">
          ⚖️ Espelho de Correção & Rubrica Oficial FGV — Nota: ${total.toFixed(2)} / 5,00
        </div>

        <div class="feedback-item" style="white-space: pre-line; margin-bottom:14px;">
          <strong>Gabarito Comentado da Banca</strong>
          ${peca.espelhoComentado}
        </div>

        <p style="font-size:0.84rem; color:var(--text-secondary); margin-bottom:10px;">
          Compare sua redação com cada item do espelho oficial e atribua sua pontuação conforme os critérios da FGV:
        </p>

        ${peca.rubricaFGV.map(r => {
          const val = Number(saved.rubricScores?.[r.id] || 0);
          return `
            <div class="rubric-row">
              <div class="rubric-info">${r.item} <strong>(Máx: ${r.max.toFixed(2)})</strong></div>
              <select class="rubric-score-select" data-rid="${r.id}">
                <option value="0" ${val === 0 ? 'selected' : ''}>0,00</option>
                <option value="${(r.max / 2).toFixed(2)}" ${val === Number((r.max / 2).toFixed(2)) ? 'selected' : ''}>${(r.max / 2).toFixed(2)}</option>
                <option value="${r.max.toFixed(2)}" ${val === r.max ? 'selected' : ''}>${r.max.toFixed(2)}</option>
              </select>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  document.addEventListener('change', (e) => {
    if (e.target.classList.contains('rubric-score-select')) {
      const rid = e.target.dataset.rid;
      const list = window.OAB_PECAS_PRATICAS;
      const idx = state.lastLocation.praticaIndex % list.length;
      const peca = list[idx];
      if (!state.praticaHistory[peca.id]) state.praticaHistory[peca.id] = { text: '', rubricScores: {}, evaluated: true };
      if (!state.praticaHistory[peca.id].rubricScores) state.praticaHistory[peca.id].rubricScores = {};
      state.praticaHistory[peca.id].rubricScores[rid] = Number(e.target.value);

      let total = 0;
      peca.rubricaFGV.forEach(r => total += Number(state.praticaHistory[peca.id].rubricScores[r.id] || 0));
      state.praticaHistory[peca.id].totalScore = total;
      saveState();
      renderPraticaPeca();
    }
  });

  function formatHMS(sec) {
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${h}:${m}:${s}`;
  }

  function renderSimulado() {
    const sim = window.OAB_SIMULADO_OFICIAL;
    const draft = state.simuladoDraft;
    document.getElementById('simuladoTimer').textContent = formatHMS(draft.remainingSeconds);

    const container = document.getElementById('simuladoContainer');
    container.innerHTML = `
      <div class="card">
        <h3>${sim.titulo}</h3>
        <p style="font-size:0.85rem; color:var(--text-secondary); margin: 6px 0 12px 0;">
          Estrutura oficial: 1 Peça Prático-Profissional (5,00 pts) + 4 Questões Discursivas (1,25 pt cada = 5,00 pts). Nota mínima para aprovação: <strong>6,00 pontos</strong>.
        </p>

        <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:14px;">
          <button class="btn btn-primary btn-sm" id="btnToggleSimTimer" type="button">
            ${simRunning ? '⏸ Pausar Cronômetro' : '▶ Iniciar / Retomar Prova'}
          </button>
          <select id="simDurationSelect" class="legal-input" style="width:auto; padding:7px 10px; font-size:0.84rem;">
            <option value="300" ${draft.durationMinutes === 300 ? 'selected' : ''}>Tempo Oficial: 5h (300 min)</option>
            <option value="240" ${draft.durationMinutes === 240 ? 'selected' : ''}>Treino Intensivo: 4h (240 min)</option>
            <option value="180" ${draft.durationMinutes === 180 ? 'selected' : ''}>Treino Rápido: 3h (180 min)</option>
          </select>
          <button class="btn btn-outline btn-sm" id="btnResetSim" type="button">Reiniciar Simulado</button>
        </div>

        <hr style="border:0; border-top:1px solid var(--border-color); margin:16px 0;" />

        <h4 style="color:#fde047;">${sim.peca.titulo}</h4>
        <div class="question-enunciado">${sim.peca.enunciado}</div>
        <textarea class="legal-input" id="simPecaInput" rows="10" placeholder="Redija aqui a peça prático-profissional completa...">${draft.pecaText || ''}</textarea>

        ${sim.questoes.map(q => `
          <div style="margin-top:20px;">
            <h4 style="color:var(--accent-purple-light);">${q.titulo}</h4>
            <div class="question-enunciado">${q.enunciado}</div>
            <textarea class="legal-input sim-q-input" data-qid="${q.id}" rows="5" placeholder="Responda de forma fundamentada (itens A e B)...">${draft.questoesText?.[q.id] || ''}</textarea>
          </div>
        `).join('')}

        <button class="btn btn-success btn-block" id="btnFinishSimulado" style="margin-top:20px;" type="button">
          Finalizar Simulado e Calcular Nota (0 a 10)
        </button>

        <div id="simResultArea"></div>
      </div>
    `;

    document.getElementById('btnToggleSimTimer').addEventListener('click', () => {
      if (simRunning) {
        clearInterval(simTimerInterval);
        simRunning = false;
      } else {
        simRunning = true;
        simTimerInterval = setInterval(() => {
          if (state.simuladoDraft.remainingSeconds > 0) {
            state.simuladoDraft.remainingSeconds--;
            document.getElementById('simuladoTimer').textContent = formatHMS(state.simuladoDraft.remainingSeconds);
            if (state.simuladoDraft.remainingSeconds % 10 === 0) saveState();
          } else {
            clearInterval(simTimerInterval);
            simRunning = false;
            alert('Tempo encerrado! Confira o espelho de correção abaixo.');
          }
        }, 1000);
      }
      renderSimulado();
    });

    document.getElementById('simDurationSelect').addEventListener('change', (e) => {
      const mins = Number(e.target.value);
      state.simuladoDraft.durationMinutes = mins;
      state.simuladoDraft.remainingSeconds = mins * 60;
      saveState();
      renderSimulado();
    });

    document.getElementById('btnResetSim').addEventListener('click', () => {
      clearInterval(simTimerInterval);
      simRunning = false;
      state.simuladoDraft.remainingSeconds = state.simuladoDraft.durationMinutes * 60;
      state.simuladoDraft.pecaText = '';
      state.simuladoDraft.questoesText = {};
      state.simuladoDraft.rubricScores = {};
      state.simuladoDraft.questoesScores = {};
      saveState();
      renderSimulado();
    });

    document.getElementById('simPecaInput').addEventListener('input', (e) => {
      state.simuladoDraft.pecaText = e.target.value;
      saveState();
    });

    container.querySelectorAll('.sim-q-input').forEach(el => {
      el.addEventListener('input', () => {
        if (!state.simuladoDraft.questoesText) state.simuladoDraft.questoesText = {};
        state.simuladoDraft.questoesText[el.dataset.qid] = el.value;
        saveState();
      });
    });

    document.getElementById('btnFinishSimulado').addEventListener('click', () => {
      clearInterval(simTimerInterval);
      simRunning = false;
      renderSimuladoCorrection();
    });

    if (draft.lastFinalScore !== null) {
      renderSimuladoCorrection();
    }
  }

  function renderSimuladoCorrection() {
    const sim = window.OAB_SIMULADO_OFICIAL;
    const draft = state.simuladoDraft;
    const area = document.getElementById('simResultArea');

    let pecaScore = 0;
    sim.peca.criterios.forEach(c => pecaScore += Number(draft.rubricScores?.[c.id] || 0));

    let qScore = 0;
    sim.questoes.forEach(q => qScore += Number(draft.questoesScores?.[q.id] || 0));

    const total = pecaScore + qScore;
    draft.lastFinalScore = total;
    saveState();

    const approved = total >= 6.0;

    area.innerHTML = `
      <div class="feedback-box" style="margin-top:20px;">
        <div class="feedback-header" style="color: ${approved ? 'var(--success)' : 'var(--warning)'};">
          ${approved ? '🎉 APROVADO NO SIMULADO!' : '⚠️ NOTA ABAIXO DE 6,00 — REVISE OS CRITÉRIOS'} • Nota Final: ${total.toFixed(2)} / 10,00
        </div>
        <p style="font-size:0.84rem; color:var(--text-secondary); margin-bottom:12px;">
          Peça: <strong>${pecaScore.toFixed(2)} / 5,00</strong> | Questões Discursivas: <strong>${qScore.toFixed(2)} / 5,00</strong>
        </p>

        <div class="feedback-item" style="margin-bottom:12px;">
          <strong>Espelho Oficial da Peça</strong>
          ${sim.peca.espelho}
        </div>

        ${sim.peca.criterios.map(c => {
          const val = Number(draft.rubricScores?.[c.id] || 0);
          return `
            <div class="rubric-row">
              <div class="rubric-info">${c.desc} (Máx: ${c.max.toFixed(2)})</div>
              <select class="rubric-score-select sim-peca-score" data-cid="${c.id}">
                <option value="0" ${val === 0 ? 'selected' : ''}>0,00</option>
                <option value="${(c.max / 2).toFixed(2)}" ${val === Number((c.max / 2).toFixed(2)) ? 'selected' : ''}>${(c.max / 2).toFixed(2)}</option>
                <option value="${c.max.toFixed(2)}" ${val === c.max ? 'selected' : ''}>${c.max.toFixed(2)}</option>
              </select>
            </div>
          `;
        }).join('')}

        <h4 style="margin:16px 0 8px 0; color:var(--accent-purple-light);">Espelho das Questões Discursivas</h4>
        ${sim.questoes.map(q => {
          const qVal = Number(draft.questoesScores?.[q.id] || 0);
          return `
            <div class="feedback-item" style="margin-bottom:10px; white-space:pre-line;">
              <strong>${q.titulo}</strong>
              ${q.espelho}
              <div style="margin-top:8px; display:flex; justify-content:space-between; align-items:center;">
                <span>Pontuação obtida:</span>
                <select class="rubric-score-select sim-q-score" data-qid="${q.id}">
                  <option value="0" ${qVal === 0 ? 'selected' : ''}>0,00</option>
                  <option value="0.60" ${qVal === 0.6 ? 'selected' : ''}>0,60</option>
                  <option value="0.65" ${qVal === 0.65 ? 'selected' : ''}>0,65</option>
                  <option value="1.25" ${qVal === 1.25 ? 'selected' : ''}>1,25</option>
                </select>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    area.querySelectorAll('.sim-peca-score').forEach(sel => {
      sel.addEventListener('change', () => {
        if (!state.simuladoDraft.rubricScores) state.simuladoDraft.rubricScores = {};
        state.simuladoDraft.rubricScores[sel.dataset.cid] = Number(sel.value);
        renderSimuladoCorrection();
      });
    });

    area.querySelectorAll('.sim-q-score').forEach(sel => {
      sel.addEventListener('change', () => {
        if (!state.simuladoDraft.questoesScores) state.simuladoDraft.questoesScores = {};
        state.simuladoDraft.questoesScores[sel.dataset.qid] = Number(sel.value);
        renderSimuladoCorrection();
      });
    });
  }

  function renderStats() {
    const container = document.getElementById('statsContainer');
    const answers = Object.values(state.answeredQuestions);

    const byMateria = {};
    const byPeca = {};

    answers.forEach(a => {
      if (!byMateria[a.materia]) byMateria[a.materia] = { total: 0, ok: 0 };
      byMateria[a.materia].total++;
      if (a.correct) byMateria[a.materia].ok++;

      if (a.pecaTipo) {
        if (!byPeca[a.pecaTipo]) byPeca[a.pecaTipo] = { total: 0, ok: 0 };
        byPeca[a.pecaTipo].total++;
        if (a.correct) byPeca[a.pecaTipo].ok++;
      }
    });

    const tesesRevisar = answers.filter(a => !a.correct).map(a => a.teseChave);
    const days = Object.entries(state.dailyLog).sort((a, b) => b[0].localeCompare(a[0]));

    container.innerHTML = `
      <div class="card">
        <h3 style="margin-bottom:12px;">Desempenho por Matéria</h3>
        ${Object.keys(byMateria).length === 0 ? '<p style="color:var(--text-secondary); font-size:0.86rem;">Nenhum dado registrado ainda.</p>' :
          Object.entries(byMateria).map(([mat, d]) => {
            const pct = Math.round((d.ok / d.total) * 100);
            return `
              <div class="stat-bar-row">
                <div class="stat-bar-label"><span>${mat}</span><strong>${pct}% (${d.ok}/${d.total})</strong></div>
                <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join('')
        }
      </div>

      <div class="card">
        <h3 style="margin-bottom:12px;">Desempenho por Tipo de Peça</h3>
        ${Object.keys(byPeca).length === 0 ? '<p style="color:var(--text-secondary); font-size:0.86rem;">Resolva casos no módulo Peças para acompanhar.</p>' :
          Object.entries(byPeca).map(([peca, d]) => {
            const pct = Math.round((d.ok / d.total) * 100);
            return `
              <div class="stat-bar-row">
                <div class="stat-bar-label"><span>${peca}</span><strong>${pct}% (${d.ok}/${d.total})</strong></div>
                <div class="progress-bar-bg"><div class="progress-bar-fill" style="width:${pct}%"></div></div>
              </div>
            `;
          }).join('')
        }
      </div>

      <div class="card">
        <h3 style="margin-bottom:10px;">📌 Teses que Preciso Revisar</h3>
        ${tesesRevisar.length === 0
          ? '<p style="color:var(--text-secondary); font-size:0.86rem;">Nenhuma tese pendente de revisão.</p>'
          : `<ul style="padding-left:18px; font-size:0.86rem; color:#fca5a5;">${tesesRevisar.map(t => `<li style="margin-bottom:6px;">${t}</li>`).join('')}</ul>`
        }
      </div>

      <div class="card">
        <h3 style="margin-bottom:10px;">📅 Evolução Diária</h3>
        ${days.length === 0
          ? '<p style="color:var(--text-secondary); font-size:0.86rem;">Inicie seus estudos hoje para registrar sua evolução.</p>'
          : days.map(([day, info]) => `
              <div style="display:flex; justify-content:space-between; padding:8px 0; border-bottom:1px solid var(--border-color); font-size:0.86rem;">
                <span>${day}</span>
                <span><strong>${info.correct}/${info.answered}</strong> acertos (${Math.round((info.correct / info.answered) * 100)}%)</span>
              </div>
            `).join('')
        }
      </div>
    `;
  }

  function openModal(html) {
    document.getElementById('modalContent').innerHTML = html;
    document.getElementById('appModal').classList.add('open');
  }

  function closeModal() {
    document.getElementById('appModal').classList.remove('open');
  }

  document.getElementById('appModal').addEventListener('click', (e) => {
    if (e.target.id === 'appModal') closeModal();
  });

  function openDateModal() {
    openModal(`
      <h3 style="margin-bottom:10px;">📅 Configurar Data da 2ª Fase (48º Exame)</h3>
      <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:12px;">
        Selecione a data oficial da prova prático-profissional para atualizar o contador regressivo.
      </p>
      <input type="date" id="inputExamDate" class="legal-input" value="${state.examDate}" />
      <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:16px;">
        <button class="btn btn-outline btn-sm" id="btnCloseModal" type="button">Cancelar</button>
        <button class="btn btn-primary btn-sm" id="btnSaveExamDate" type="button">Salvar Data</button>
      </div>
    `);

    document.getElementById('btnCloseModal').addEventListener('click', closeModal);
    document.getElementById('btnSaveExamDate').addEventListener('click', () => {
      const val = document.getElementById('inputExamDate').value;
      if (val) {
        state.examDate = val;
        saveState();
        updateCountdown();
      }
      closeModal();
    });
  }

  function openIphoneModal() {
    openModal(`
      <h3 style="margin-bottom:10px;">📲 Instalar no iPhone (Tela Cheia)</h3>
      <ol style="padding-left:18px; font-size:0.88rem; color:var(--text-secondary); line-height:1.6;">
        <li>Abra o link do aplicativo exclusivamente no navegador <strong>Safari</strong> do iPhone.</li>
        <li>Toque no ícone de <strong>Compartilhar</strong> (quadrado com seta para cima na barra inferior).</li>
        <li>Role as opções e toque em <strong>“Adicionar à Tela de Início”</strong>.</li>
        <li>Confirme o nome <strong>OAB Trabalho</strong> e toque em <strong>Adicionar</strong>.</li>
      </ol>
      <p style="font-size:0.82rem; color:var(--accent-purple-light); margin-top:10px;">
        Após o primeiro carregamento, todo o conteúdo funciona 100% offline e salva seu progresso automaticamente.
      </p>
      <button class="btn btn-primary btn-block" id="btnCloseIphoneModal" style="margin-top:14px;" type="button">Entendi</button>
    `);
    document.getElementById('btnCloseIphoneModal').addEventListener('click', closeModal);
  }

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.getElementById('btnStartStudy').addEventListener('click', () => switchView('pecas'));
  document.getElementById('btnContinueStudy').addEventListener('click', () => {
    switchView(state.lastLocation.view || 'pecas', false);
  });

  document.getElementById('btnOpenSettings').addEventListener('click', openDateModal);
  document.getElementById('countdownBox').addEventListener('click', openDateModal);
  document.getElementById('btnInstallHelp').addEventListener('click', openIphoneModal);

  document.querySelectorAll('#levelFilterBar .pill-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#levelFilterBar .pill-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLevelFilter = btn.dataset.level;
      state.lastLocation.questionIndex = 0;
      renderPecaQuestion();
    });
  });

  document.getElementById('btnResetProgress').addEventListener('click', () => {
    if (confirm('Deseja realmente apagar todo o seu histórico de estudo e notas?')) {
      localStorage.removeItem(STORAGE_KEY);
      state = structuredClone(defaultState);
      renderStats();
      alert('Dados zerados com sucesso.');
    }
  });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        reg.addEventListener('updatefound', () => {
          newWorker = reg.installing;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              document.getElementById('updateBanner').classList.add('visible');
            }
          });
        });
      }).catch(err => console.warn('SW erro:', err));
    });

    document.getElementById('btnApplyUpdate').addEventListener('click', () => {
      if (newWorker) newWorker.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    });
  }

  renderHome();
})();
const channels = ['Instagram', 'TikTok', 'YouTube', 'LinkedIn', 'Podcast'];
const formats = ['Reels', 'Carrossel', 'Shorts', 'Live', 'Newsletter'];

let ideas = [
  { id: 1, title: 'Bastidores da rotina de criação', channel: 'Instagram', format: 'Reels', status: 'Roteiro', score: 91 },
  { id: 2, title: 'Checklist para publicar sem ansiedade', channel: 'TikTok', format: 'Shorts', status: 'Gravar', score: 84 },
  { id: 3, title: 'Como transformar dúvidas em conteúdo', channel: 'YouTube', format: 'Live', status: 'Pesquisa', score: 78 },
];

const icons = {
  sparkles: '✦', plus: '+', wand: '✨', light: '💡', flame: '🔥', calendar: '🗓️', target: '🎯', chart: '📈', megaphone: '📣', check: '✅'
};

function metricData() {
  const avgScore = Math.round(ideas.reduce((sum, idea) => sum + idea.score, 0) / ideas.length);
  return [
    { label: 'Ideias ativas', value: ideas.length, icon: icons.light },
    { label: 'Potencial médio', value: `${avgScore}%`, icon: icons.flame },
    { label: 'Publicações/semana', value: 7, icon: icons.calendar },
  ];
}

function escapeHTML(value) {
  return value.replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;',
  })[character]);
}

function optionList(items) {
  return items.map((item) => `<option>${escapeHTML(item)}</option>`).join('');
}

function renderIdeas() {
  const ideaList = document.querySelector('[data-idea-list]');
  ideaList.innerHTML = ideas.map((idea) => `
    <article class="idea-card">
      <div>
        <h3>${escapeHTML(idea.title)}</h3>
        <p>${escapeHTML(idea.channel)} • ${escapeHTML(idea.format)} • ${escapeHTML(idea.status)}</p>
      </div>
      <span>${idea.score}%</span>
    </article>
  `).join('');
}

function renderMetrics() {
  const metricsGrid = document.querySelector('[data-metrics]');
  metricsGrid.innerHTML = metricData().map((metric) => `
    <article class="metric-card">
      <span class="metric-icon">${metric.icon}</span>
      <div>
        <strong>${metric.value}</strong>
        <span>${metric.label}</span>
      </div>
    </article>
  `).join('');
}

function renderApp() {
  document.querySelector('#root').innerHTML = `
    <main class="app-shell">
      <section class="hero-card">
        <div class="hero-copy">
          <p class="eyebrow"><span>${icons.sparkles}</span> CreatorFlow</p>
          <h1>Planeje, priorize e publique conteúdo com clareza.</h1>
          <p>Um painel simples para criadores acompanharem ideias, canais, formatos e próximos passos sem perder o ritmo de produção.</p>
          <div class="hero-actions">
            <a href="#nova-ideia" class="primary-action"><span>${icons.plus}</span> Nova ideia</a>
            <a href="#pipeline" class="secondary-action">Ver pipeline</a>
          </div>
        </div>
        <div class="spotlight-card">
          <span class="spotlight-icon">${icons.wand}</span>
          <span>Prompt rápido</span>
          <strong>“Crie 5 ganchos para ensinar meu público em 30 segundos.”</strong>
        </div>
      </section>

      <section class="metrics-grid" data-metrics aria-label="Métricas principais"></section>

      <section class="workspace-grid">
        <form class="idea-form" id="nova-ideia">
          <div>
            <p class="section-label"><span>${icons.target}</span> Captura de ideias</p>
            <h2>Adicione uma pauta nova</h2>
          </div>
          <label>Ideia de conteúdo
            <input name="title" placeholder="Ex.: 3 erros comuns ao começar no nicho" />
          </label>
          <div class="form-row">
            <label>Canal
              <select name="channel">${optionList(channels)}</select>
            </label>
            <label>Formato
              <select name="format">${optionList(formats)}</select>
            </label>
          </div>
          <button type="submit"><span>${icons.plus}</span> Adicionar ao calendário</button>
        </form>

        <section class="pipeline" id="pipeline">
          <div class="pipeline-header">
            <div>
              <p class="section-label"><span>${icons.chart}</span> Pipeline criativo</p>
              <h2>Próximos conteúdos</h2>
            </div>
            <span class="badge"><span>${icons.megaphone}</span> pronto para publicar</span>
          </div>
          <div class="idea-list" data-idea-list></div>
        </section>
      </section>

      <section class="planner-card">
        <span class="planner-icon">${icons.check}</span>
        <div>
          <h2>Ritual semanal sugerido</h2>
          <p>Reserve 45 minutos na segunda-feira para escolher 3 ideias, escrever ganchos e transformar cada pauta em uma tarefa clara de gravação ou design.</p>
        </div>
      </section>
    </main>
  `;

  document.querySelector('#nova-ideia').addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const title = form.title.value.trim();
    if (!title) return;

    ideas = [{
      id: Date.now(),
      title,
      channel: form.channel.value,
      format: form.format.value,
      status: 'Planejar',
      score: Math.floor(Math.random() * 16) + 80,
    }, ...ideas];

    form.reset();
    renderMetrics();
    renderIdeas();
  });

  renderMetrics();
  renderIdeas();
}

renderApp();

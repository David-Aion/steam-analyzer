let currentTab = 'market';
let gameData = null;
let marketAnalysis = '';
let marketingAnalysis = '';

document.getElementById('searchInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') runSearch();
});

function fmt(n) {
  if (!n) return 'N/A';
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(0) + 'K';
  return n.toString();
}

function setBtn(label) {
  document.getElementById('searchBtn').textContent = label;
  document.getElementById('searchBtn').disabled = label !== 'Analyze';
}

function showError(msg) {
  const el = document.getElementById('errorBox');
  el.textContent = '⚠️ ' + msg;
  el.style.display = 'block';
}

function hideError() {
  document.getElementById('errorBox').style.display = 'none';
}

function scoreColor(v) {
  return v >= 80 ? '#4ade80' : v >= 60 ? '#facc15' : '#f87171';
}

function renderTabs() {
  return `
    <div class="tabs">
      <button class="tab ${currentTab === 'market' ? 'active' : ''}" onclick="switchTab('market')">📊 Market Data</button>
      <button class="tab ${currentTab === 'analysis' ? 'active' : ''}" onclick="switchTab('analysis')">🧠 Market Analysis</button>
      <button class="tab ${currentTab === 'marketing' ? 'active' : ''}" onclick="switchTab('marketing')">📣 Marketing Strategy</button>
    </div>
  `;
}

function renderMarketTab(g, r, s) {
  const total = r?.total_reviews || 0;
  const pos = r?.total_positive || 0;
  const pct = total ? Math.round((pos / total) * 100) : 0;

  return `
    <div class="grid">
      <div class="stat"><div class="stat-label">Price at launch</div><div class="stat-value">${g.price_overview?.final_formatted || 'Free'}</div></div>
      <div class="stat"><div class="stat-label">Total Reviews</div><div class="stat-value">${fmt(total)}</div></div>
      <div class="stat"><div class="stat-label">Steam Score</div><div class="stat-value" style="color:${scoreColor(pct)}">${pct ? pct + '%' : 'N/A'}</div></div>
      <div class="stat"><div class="stat-label">Est. Sales (low)</div><div class="stat-value">${fmt(s.low)}</div></div>
      <div class="stat"><div class="stat-label">Est. Sales (mid)</div><div class="stat-value" style="color:#60a5fa">${fmt(s.mid)}</div></div>
      <div class="stat"><div class="stat-label">Est. Sales (high)</div><div class="stat-value">${fmt(s.high)}</div></div>
    </div>

    <div class="section">
      <div class="section-title">Review Scores</div>
      <div class="card">
        <div class="score-row">
          <div class="score-label">Steam (${fmt(total)} reviews)</div>
          <div class="bar-wrap">
            <div class="bar-bg"><div class="bar-fill" style="width:${pct}%;background:${scoreColor(pct)}"></div></div>
            <span class="bar-pct" style="color:${scoreColor(pct)}">${pct}%</span>
          </div>
        </div>
        <div style="color:#64748b;font-size:12px;margin-top:4px">${r?.review_score_desc || ''}</div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Tags & Genres</div>
      <div class="tags">
        ${(g.genres || []).map(t => `<span class="tag">${t.description}</span>`).join('')}
        ${(g.categories || []).slice(0, 12).map(c => `<span class="tag">${c.description}</span>`).join('')}
      </div>
    </div>
  `;
}

function renderAnalysisTab() {
  if (!marketAnalysis) return `<div class="loading">Loading analysis...</div>`;
  return `<div class="card analysis-text">${marketAnalysis.split('\n\n').map(p => `<p>${p}</p>`).join('')}</div>`;
}

function renderMarketingTab() {
  if (!marketingAnalysis) return `<div class="loading" id="mktLoading">Loading marketing analysis...</div>`;
  const formatted = marketingAnalysis
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/#{1,3} (.+)/g, '<strong>$1</strong>');
  return `<div class="card analysis-text">${formatted.split('\n\n').map(p => `<p>${p}</p>`).join('')}</div>`;
}

function render() {
  if (!gameData) return;
  const { g, r, s } = gameData;
  const total = r?.total_reviews || 0;
  const pos = r?.total_positive || 0;
  const pct = total ? Math.round((pos / total) * 100) : 0;

  document.getElementById('result').style.display = 'block';
  document.getElementById('result').innerHTML = `
    <div class="game-header">
      ${g.header_image ? `<img src="${g.header_image}" alt="${g.name}" onerror="this.style.display='none'"/>` : ''}
      <div>
        <div class="game-title">${g.name}</div>
        <div class="game-meta">${(g.developers || []).join(', ')} · ${g.publishers?.[0] || ''} · ${g.release_date?.date || ''}</div>
        <div class="game-desc">${g.short_description || ''}</div>
      </div>
    </div>

    ${renderTabs()}
    <div id="tabContent">
      ${currentTab === 'market' ? renderMarketTab(g, r, s) : ''}
      ${currentTab === 'analysis' ? renderAnalysisTab() : ''}
      ${currentTab === 'marketing' ? renderMarketingTab() : ''}
    </div>

    <div class="steam-link"><a href="https://store.steampowered.com/app/${g.steam_appid}" target="_blank">View on Steam →</a></div>
  `;
}

function switchTab(tab) {
  currentTab = tab;
  render();
}

async function runSearch() {
  const q = document.getElementById('searchInput').value.trim();
  if (!q) return;

  hideError();
  marketAnalysis = '';
  marketingAnalysis = '';
  gameData = null;
  document.getElementById('result').style.display = 'none';

  setBtn('Searching...');

  try {
    // 1. Search
    const searchRes = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
    const found = await searchRes.json();
    if (!found) throw new Error('Game not found on Steam.');

    // 2. Details
    setBtn('Fetching data...');
    const detailsRes = await fetch(`/api/details?id=${found.id}`);
    const { details: g, reviews: r } = await detailsRes.json();
    if (!g) throw new Error('Could not fetch game details.');

    const s = {
      low: Math.round((r?.total_reviews || 0) * 25),
      mid: Math.round((r?.total_reviews || 0) * 37),
      high: Math.round((r?.total_reviews || 0) * 50),
    };

    gameData = { g, r, s };
    currentTab = 'market';
    setBtn('Analyze');
    render();

    // 3. Market analysis (AI)
    const total = r?.total_reviews || 0;
    const pos = r?.total_positive || 0;
    const pct = total ? Math.round((pos / total) * 100) : 0;
    const tags = (g.genres || []).map(t => t.description).join(', ');

    const aiRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{
          role: 'user',
          content: `You are a game market analyst. Analyze "${g.name}" by ${(g.developers||[]).join(', ')} in 3-4 concise paragraphs: why it succeeded or failed, what makes it stand out or weak in its genre, and key takeaways for indie devs. Data: release ${g.release_date?.date}, price ${g.price_overview?.final_formatted || 'Free'}, genres: ${tags}, ${total} reviews, ${pct}% positive, est. ${fmt(s.mid)} copies sold. Be direct and specific. English only.`
        }]
      })
    });
    const aiData = await aiRes.json();
    marketAnalysis = aiData.content?.find(b => b.type === 'text')?.text || '';
    if (currentTab === 'analysis') render();

    // 4. Marketing analysis (API route)
    const mktRes = await fetch('/api/marketing', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: g.name,
        developer: (g.developers || []).join(', '),
        publisher: (g.publishers || []).join(', '),
        release: g.release_date?.date,
        tags: [...(g.genres || []).map(t => t.description), ...(g.categories || []).map(c => c.description)].join(', '),
        reviews: total,
        score: pct,
        sales: fmt(s.mid)
      })
    });
    const mktData = await mktRes.json();
    marketingAnalysis = mktData.analysis || '';
    if (currentTab === 'marketing') render();

  } catch (e) {
    showError(e.message);
    setBtn('Analyze');
  }
}

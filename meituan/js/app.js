/* 换换 · 技能互换平台 */
(function () {
  const D = window.HUANHUAN_DATA;
  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem('huanhuan_' + key);
        return raw ? JSON.parse(raw) : fallback;
      } catch { return fallback; }
    },
    set(key, val) {
      localStorage.setItem('huanhuan_' + key, JSON.stringify(val));
    }
  };

  const state = {
    meId: store.get('meId', null),
    route: '#/',
    filterCat: 'all',
    search: '',
    matchTeach: [],
    matchLearn: [],
    matchSort: 'score',
    exTab: 'all',
    modal: null
  };

  // ---------- utils ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function skillOf(id) {
    return D.skills.find(s => s.id === id) || { id, name: id, cat: 'life' };
  }
  function catOf(id) {
    return D.categories.find(c => c.id === id) || D.categories[5];
  }
  function userOf(id) {
    return D.users.find(u => u.id === id);
  }
  function me() {
    return state.meId ? userOf(state.meId) : null;
  }

  function avatar(u, size = '') {
    return `<div class="avatar ${size}" style="background:${u.color}" aria-hidden="true">${esc(u.initial)}</div>`;
  }

  function teachTags(u, max = 3) {
    return u.teach.slice(0, max).map(t => {
      const s = skillOf(t.id);
      return `<span class="tag tag-teach">${esc(s.name)}<span class="lv">${esc(t.level)}</span></span>`;
    }).join('');
  }
  function learnTags(u, max = 3) {
    return u.learn.slice(0, max).map(t => {
      const s = skillOf(t.id);
      return `<span class="tag tag-learn">${esc(s.name)}<span class="lv">${esc(t.level)}</span></span>`;
    }).join('');
  }

  // ---------- 匹配算法 ----------
  function matchBetween(a, b) {
    const aTeach = new Set(a.teach.map(t => t.id));
    const aLearn = new Set(a.learn.map(t => t.id));
    const bTeach = new Set(b.teach.map(t => t.id));
    const bLearn = new Set(b.learn.map(t => t.id));

    const iTeachTheyWant = [...aTeach].filter(id => bLearn.has(id)).map(skillOf);
    const theyTeachIWant = [...bTeach].filter(id => aLearn.has(id)).map(skillOf);

    const mutual = iTeachTheyWant.length + theyTeachIWant.length;
    if (mutual === 0) return { score: 0, iTeachTheyWant, theyTeachIWant, mutual: 0 };

    // 双向互补是稀缺的，分给得更足
    const twoWay = iTeachTheyWant.length > 0 && theyTeachIWant.length > 0;
    let score = 42 + mutual * 16 + (twoWay ? 18 : 0);
    if (a.city === b.city) score += 8;
    score += (b.rating - 4) * 10;
    score = Math.min(99, Math.round(score));

    return { score, iTeachTheyWant, theyTeachIWant, mutual, twoWay, sameCity: a.city === b.city };
  }

  function scoreBadge(score, twoWay) {
    if (score >= 88) return { cls: 'badge-perfect', text: '完美互换' };
    if (twoWay || score >= 72) return { cls: 'badge-great', text: '双向互补' };
    return { cls: 'badge-good', text: '可以认识' };
  }

  function matchReason(a, b, m) {
    const parts = [];
    if (m.iTeachTheyWant.length) {
      parts.push(`你<strong>能教</strong>「${m.iTeachTheyWant.map(s => esc(s.name)).join('、')}」，正好是他<strong>想学</strong>的`);
    }
    if (m.theyTeachIWant.length) {
      parts.push(`他<strong>能教</strong>「${m.theyTeachIWant.map(s => esc(s.name)).join('、')}」，正好是你<strong>想学</strong>的`);
    }
    if (m.sameCity) parts.push(`你们都在<strong>${esc(a.city)}</strong>，约起来方便`);
    return parts.join('；') + '。';
  }

  function computeMatches() {
    const a = me();
    if (!a) return [];
    const teachSet = state.matchTeach.length
      ? new Set(state.matchTeach)
      : new Set(a.teach.map(t => t.id));
    const learnSet = state.matchLearn.length
      ? new Set(state.matchLearn)
      : new Set(a.learn.map(t => t.id));

    const ghost = { ...a, teach: [...teachSet].map(id => ({ id })), learn: [...learnSet].map(id => ({ id })) };

    return D.users
      .filter(u => u.id !== a.id)
      .map(u => ({ user: u, m: matchBetween(ghost, u) }))
      .filter(x => x.m.mutual > 0)
      .sort((x, y) => y.m.score - x.m.score);
  }

  // ---------- 互换数据 ----------
  function getExchanges() {
    const mine = store.get('exchanges', null);
    if (mine) return mine;
    return D.seedExchanges.slice();
  }
  function saveExchanges(list) {
    store.set('exchanges', list);
  }

  function exchangeStatusText(s) {
    return { pending: '待回应', accepted: '已接受', done: '已完成', rejected: '已婉拒' }[s] || s;
  }

  // ---------- Toast ----------
  function toast(msg) {
    let el = $('#toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2200);
  }

  // ---------- 图标 ----------
  const ico = {
    home: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5z"/></svg>`,
    spark: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>`,
    swap: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 7h11l-3-3"/><path d="M17 17H6l3 3"/><path d="M8 12h8"/></svg>`,
    user: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c1.5-3.5 4-5 7-5s5.5 1.5 7 5"/></svg>`,
    search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg>`
  };

  // ---------- 视图：登录 ----------
  function viewLogin() {
    const presets = ['u02', 'u01', 'u04', 'u09', 'u12'];
    const list = presets.map(id => userOf(id)).filter(Boolean);
    return `
      <div class="login-screen view-enter">
        <div class="login-kicker">HUANHUAN · SKILL EXCHANGE</div>
        <h1 class="login-title">以技换技，<br>把会的换成想学的。</h1>
        <p class="login-sub">选一个身份进入「换换」，体验完整的技能匹配与互换流程。数据只存在你的浏览器里。</p>
        <div class="person-list stagger" id="personList">
          ${list.map(u => `
            <button class="person" data-login="${u.id}">
              ${avatar(u, 'lg')}
              <div>
                <div class="person-name">${esc(u.name)}</div>
                <div class="person-bio">${esc(u.city)} · ${u.teach.map(t => skillOf(t.id).name).join(' / ')}</div>
              </div>
            </button>
          `).join('')}
        </div>
        <div class="login-go">
          <button class="btn btn-accent btn-block" id="loginGo">进入换换</button>
        </div>
      </div>
    `;
  }

  // ---------- 视图：发现 ----------
  function marqueeHTML() {
    const pairs = [
      ['摄影', '吉他'], ['Python', '烘焙'], ['日语', '滑板'], ['插画', '法语'],
      ['咖啡', '前端'], ['瑜伽', '剪辑'], ['钢琴', 'UI'], ['英语', '烹饪']
    ];
    const items = pairs.concat(pairs).map(([a, b]) =>
      `<span class="marquee-item"><b>${a}</b>⇄<b>${b}</b></span>`
    ).join('');
    return `<div class="marquee"><div class="marquee-track">${items}</div></div>`;
  }

  function viewHome() {
    const q = state.search.trim().toLowerCase();
    let users = D.users.filter(u => u.id !== state.meId);

    if (state.filterCat !== 'all') {
      users = users.filter(u =>
        u.teach.some(t => skillOf(t.id).cat === state.filterCat) ||
        u.learn.some(t => skillOf(t.id).cat === state.filterCat)
      );
    }
    if (q) {
      users = users.filter(u =>
        u.name.toLowerCase().includes(q) ||
        u.city.includes(q) ||
        u.bio.toLowerCase().includes(q) ||
        u.teach.some(t => skillOf(t.id).name.toLowerCase().includes(q)) ||
        u.learn.some(t => skillOf(t.id).name.toLowerCase().includes(q))
      );
    }

    return `
      <div class="view-enter">
        <section class="hero">
          <div class="hero-kicker">以技换技 · 不花学费</div>
          <h1 class="hero-title">把你<span class="hl">能教的</span>，<br>换成你<span class="hl">想学的</span>。</h1>
          <p class="hero-sub">摄影换吉他、Python 换烘焙、日语换滑板——找到那个「正好互补」的人，用技能付学费。</p>
          <div class="hero-stats">
            <div class="stat"><div class="stat-num">${D.users.length}</div><div class="stat-label">位换友</div></div>
            <div class="stat"><div class="stat-num">${D.skills.length}</div><div class="stat-label">项技能</div></div>
            <div class="stat"><div class="stat-num">7</div><div class="stat-label">个分类</div></div>
            <div class="stat"><div class="stat-num">126</div><div class="stat-label">次互换</div></div>
          </div>
          ${marqueeHTML()}
        </section>

        <div class="toolbar">
          <div class="search-wrap">
            <span class="icon">${ico.search}</span>
            <input class="search-input" id="searchInput" placeholder="搜技能、城市、名字…" value="${esc(state.search)}" />
          </div>
          <div class="chip-row" id="catRow">
            <button class="chip ${state.filterCat === 'all' ? 'active' : ''}" data-cat="all">全部</button>
            ${D.categories.map(c => `
              <button class="chip ${state.filterCat === c.id ? 'active' : ''}" data-cat="${c.id}">${esc(c.name)}</button>
            `).join('')}
          </div>
        </div>

        <div class="section-head">
          <h2 class="section-title"><span class="idx">01</span>换友广场</h2>
          <span class="section-more">${users.length} 人在线</span>
        </div>

        <div class="grid stagger" id="userGrid">
          ${users.length ? users.map(userCard).join('') : `
            <div class="empty-state" style="grid-column:1/-1">
              <div class="big">没有找到相关换友</div>
              <p>试试换个关键词或分类</p>
            </div>
          `}
        </div>
      </div>
    `;
  }

  function userCard(u) {
    return `
      <article class="card" data-open-user="${u.id}" style="cursor:pointer">
        <div class="card-top">
          ${avatar(u)}
          <div class="card-id">
            <div class="card-name">${esc(u.name)}</div>
            <div class="card-meta">
              <span>${esc(u.city)}</span>
              <span class="dot"></span>
              <span>互换 ${u.done} 次</span>
            </div>
          </div>
          <div class="rating">★ ${u.rating.toFixed(1)}</div>
        </div>
        <p class="card-bio">${esc(u.bio)}</p>
        <div class="skill-group">
          <div class="skill-label">我能教</div>
          <div class="skill-tags">${teachTags(u)}</div>
        </div>
        <div class="skill-group">
          <div class="skill-label">我想学</div>
          <div class="skill-tags">${learnTags(u)}</div>
        </div>
        <div class="card-foot">
          <span class="avail">${esc(u.avail)}</span>
          <button class="btn btn-ghost btn-sm" data-open-user="${u.id}">看主页</button>
        </div>
      </article>
    `;
  }

  // ---------- 视图：匹配 ----------
  function viewMatch() {
    const a = me();
    if (!a) return viewLogin();

    const results = computeMatches();
    const teachPool = D.skills;
    const learnPool = D.skills;

    return `
      <div class="match-page view-enter">
        <div class="match-hero">
          <div class="hero-kicker">CORE · 智能匹配</div>
          <h1>选好「能教」和「想学」，<br>马上找到互补的人。</h1>
          <p>匹配分 = 你能教 ∩ 他想学 + 你想学 ∩ 他能教，再加同城与评价分。理由写在卡片里，一眼看懂为什么。</p>
        </div>

        <div class="match-panel">
          <h2><span class="num">1</span> 我能教的</h2>
          <div class="skill-picker" id="teachPicker">
            ${teachPool.map(s => `
              <button class="pick ${state.matchTeach.includes(s.id) ? 'on-teach' : ''}" data-teach="${s.id}">${esc(s.name)}</button>
            `).join('')}
          </div>
        </div>

        <div class="match-panel">
          <h2><span class="num">2</span> 我想学的</h2>
          <div class="skill-picker" id="learnPicker">
            ${learnPool.map(s => `
              <button class="pick ${state.matchLearn.includes(s.id) ? 'on-learn' : ''}" data-learn="${s.id}">${esc(s.name)}</button>
            `).join('')}
          </div>
          <div class="match-controls">
            <div class="mode-toggle">
              <button class="mode-btn active" data-sort="score">按匹配度</button>
              <button class="mode-btn" data-sort="city">按同城</button>
              <button class="mode-btn" data-sort="rating">按评价</button>
            </div>
            <button class="btn btn-ghost btn-sm" id="resetMatch">重置</button>
            <button class="btn btn-primary btn-sm" id="useMyProfile">用我的画像</button>
          </div>
        </div>

        <div class="section-head">
          <h2 class="section-title"><span class="idx">03</span>为你推荐</h2>
          <span class="section-more">${results.length} 个匹配</span>
        </div>

        <div class="match-results stagger" id="matchResults">
          ${results.length ? results.map((r, i) => matchCard(a, r.user, r.m, i + 1)).join('') : `
            <div class="empty-state">
              <div class="big">还没有匹配到人</div>
              <p>试着少选几个技能，或点「用我的画像」</p>
            </div>
          `}
        </div>
      </div>
    `;
  }

  function matchCard(a, b, m, rank) {
    const badge = scoreBadge(m.score, m.twoWay);
    return `
      <article class="match-card">
        <div class="match-card-side"></div>
        <div class="match-card-body">
          <div class="match-head">
            ${avatar(b, 'lg')}
            <div>
              <div class="card-name">${esc(b.name)}</div>
              <div class="card-meta">
                <span>${esc(b.city)}</span>
                <span class="dot"></span>
                <span>★ ${b.rating.toFixed(1)}</span>
                <span class="dot"></span>
                <span>#${rank}</span>
              </div>
            </div>
            <div class="match-score-wrap">
              <div class="match-score">${m.score}<small>%</small></div>
              <div class="score-bar"><i data-score="${m.score}"></i></div>
              <div class="match-badge ${badge.cls}">${badge.text}</div>
            </div>
          </div>

          <div class="match-reason">${matchReason(a, b, m)}</div>

          <div class="match-skills">
            <div class="match-skill-block">
              <h4>你给他的</h4>
              <div class="skill-tags">
                ${m.iTeachTheyWant.length
                  ? m.iTeachTheyWant.map(s => `<span class="tag tag-teach">${esc(s.name)}</span>`).join('')
                  : '<span class="tag tag-learn" style="opacity:.6">暂无</span>'}
              </div>
            </div>
            <div class="match-skill-block">
              <h4>他给你的</h4>
              <div class="skill-tags">
                ${m.theyTeachIWant.length
                  ? m.theyTeachIWant.map(s => `<span class="tag tag-learn">${esc(s.name)}</span>`).join('')
                  : '<span class="tag tag-teach" style="opacity:.6">暂无</span>'}
              </div>
            </div>
          </div>

          <div class="match-actions">
            <button class="btn btn-accent" data-propose="${b.id}"
              data-offer="${m.iTeachTheyWant[0] ? m.iTeachTheyWant[0].id : (a.teach[0] ? a.teach[0].id : '')}"
              data-want="${m.theyTeachIWant[0] ? m.theyTeachIWant[0].id : (b.teach[0] ? b.teach[0].id : '')}">
              发起互换
            </button>
            <button class="btn btn-ghost" data-open-user="${b.id}">看主页</button>
          </div>
        </div>
      </article>
    `;
  }

  // ---------- 视图：互换 ----------
  function viewExchange() {
    const a = me();
    if (!a) return viewLogin();
    const all = getExchanges();
    const mine = all.filter(e => e.from === a.id || e.to === a.id);
    const filtered = state.exTab === 'all' ? mine : mine.filter(e => e.status === state.exTab);

    const tabs = [
      ['all', '全部'],
      ['pending', '待回应'],
      ['accepted', '已接受'],
      ['done', '已完成'],
      ['rejected', '已婉拒']
    ];

    return `
      <div class="view-enter">
        <div class="section-head" style="margin-bottom:18px">
          <h2 class="section-title"><span class="idx">04</span>我的互换</h2>
          <a class="section-more" href="#/match">去找匹配 →</a>
        </div>

        <div class="tabs" id="exTabs">
          ${tabs.map(([k, label]) => `
            <button class="tab ${state.exTab === k ? 'active' : ''}" data-extab="${k}">
              ${label}${k !== 'all' ? ` (${mine.filter(e => e.status === k).length})` : ` (${mine.length})`}
            </button>
          `).join('')}
        </div>

        <div class="ex-list stagger">
          ${filtered.length ? filtered.map(e => exItem(e, a.id)).join('') : `
            <div class="empty-state">
              <div class="big">这里还空着</div>
              <p>去匹配页发起一次互换吧</p>
            </div>
          `}
        </div>
      </div>
    `;
  }

  function exItem(e, myId) {
    const from = userOf(e.from) || { name: '我', initial: '我', color: '#2B2825' };
    const to = userOf(e.to) || { name: '对方', initial: 'TA', color: '#8B8580' };
    const offerS = skillOf(e.offer);
    const wantS = skillOf(e.want);
    const isIncoming = e.to === myId && e.from !== myId;

    return `
      <article class="ex-item">
        <div class="ex-row">
          ${avatar(from, 'sm')}
          <strong style="font-family:var(--serif)">${esc(from.name)}</strong>
          <span class="ex-swap">
            <span class="tag tag-teach">${esc(offerS.name)}</span>
            <span class="ex-arrow">⇄</span>
            <span class="tag tag-learn">${esc(wantS.name)}</span>
          </span>
          <strong style="font-family:var(--serif)">${esc(to.name)}</strong>
          ${avatar(to, 'sm')}
          <span class="status status-${e.status}" style="margin-left:auto">${exchangeStatusText(e.status)}</span>
        </div>
        ${e.note ? `<div class="ex-note">${esc(e.note)}</div>` : ''}
        ${e.review ? `<div class="ex-note" style="font-family:var(--serif);font-style:italic">「${esc(e.review)}」 ${e.rating ? '★'.repeat(e.rating) : ''}</div>` : ''}
        <div class="ex-actions">
          ${isIncoming && e.status === 'pending' ? `
            <button class="btn btn-primary btn-sm" data-ex-accept="${e.id}">接受</button>
            <button class="btn btn-ghost btn-sm" data-ex-reject="${e.id}">婉拒</button>
          ` : ''}
          ${e.status === 'accepted' ? `
            <button class="btn btn-primary btn-sm" data-ex-done="${e.id}">标记完成</button>
          ` : ''}
          ${e.status === 'done' && !e.review && e.from === myId ? `
            <button class="btn btn-accent btn-sm" data-ex-review="${e.id}">写评价</button>
          ` : ''}
          <button class="btn btn-ghost btn-sm" data-open-user="${isIncoming ? e.from : e.to}">看对方主页</button>
        </div>
      </article>
    `;
  }

  // ---------- 视图：我的 ----------
  function viewMe() {
    const a = me();
    if (!a) return viewLogin();
    const all = getExchanges().filter(e => e.from === a.id || e.to === a.id);
    const doneCount = all.filter(e => e.status === 'done').length;
    const reviews = all.filter(e => e.review && e.to === a.id);

    return `
      <div class="view-enter">
        <section class="profile-hero">
          <div class="profile-top">
            ${avatar(a, 'xl')}
            <div>
              <div class="profile-name">${esc(a.name)}</div>
              <div class="profile-city">${esc(a.city)} · ${esc(a.avail)}</div>
            </div>
          </div>
          <p class="profile-bio">${esc(a.bio)}</p>
          <div class="profile-stats">
            <div class="pstat"><div class="pstat-num">${a.done}</div><div class="pstat-label">累计互换</div></div>
            <div class="pstat"><div class="pstat-num">★ ${a.rating.toFixed(1)}</div><div class="pstat-label">评价</div></div>
            <div class="pstat"><div class="pstat-num">${doneCount}</div><div class="pstat-label">本机完成</div></div>
            <div class="pstat"><div class="pstat-num">${a.teach.length}</div><div class="pstat-label">可教技能</div></div>
          </div>
        </section>

        <div class="section-head"><h2 class="section-title"><span class="idx">01</span>技能画像</h2></div>
        <div class="match-panel">
          <h2>我能教</h2>
          <div class="skill-tags">${teachTags(a, 9)}</div>
          <h2 style="margin-top:18px">我想学</h2>
          <div class="skill-tags">${learnTags(a, 9)}</div>
        </div>

        <div class="section-head" style="margin-top:28px">
          <h2 class="section-title"><span class="idx">02</span>收到的评价</h2>
          <span class="section-more">${reviews.length} 条</span>
        </div>
        <div class="review-list">
          ${reviews.length ? reviews.map(r => {
            const from = userOf(r.from);
            return `
              <div class="review">
                <div class="review-head">
                  ${avatar(from, 'sm')}
                  <strong style="font-family:var(--serif)">${esc(from.name)}</strong>
                  <span class="rating" style="margin-left:auto">${'★'.repeat(r.rating || 5)}</span>
                </div>
                <div class="review-text">「${esc(r.review)}」</div>
                <div class="review-date">${esc(r.createdAt)}</div>
              </div>
            `;
          }).join('') : `
            <div class="empty-state">
              <div class="big">还没有评价</div>
              <p>完成一次互换后，让对方写一句吧</p>
            </div>
          `}
        </div>

        <div style="margin-top:28px">
          <button class="btn btn-ghost btn-block" id="switchUser">切换体验身份</button>
        </div>
      </div>
    `;
  }

  // ---------- 视图：用户主页 ----------
  function viewUser(id) {
    const u = userOf(id);
    if (!u) return `<div class="empty-state"><div class="big">找不到这个人</div></div>`;
    const a = me();
    const m = a && a.id !== u.id ? matchBetween(a, u) : null;

    return `
      <div class="view-enter">
        <a href="#/" class="section-more" style="display:inline-block;margin-bottom:16px">← 返回广场</a>
        <section class="profile-hero">
          <div class="profile-top">
            ${avatar(u, 'xl')}
            <div>
              <div class="profile-name">${esc(u.name)}</div>
              <div class="profile-city">${esc(u.city)} · ${esc(u.avail)} · 互换 ${u.done} 次</div>
              ${m && m.mutual > 0 ? `
                <div class="match-badge ${scoreBadge(m.score, m.twoWay).cls}" style="margin-top:8px">
                  与你匹配度 ${m.score}% · ${scoreBadge(m.score, m.twoWay).text}
                </div>
              ` : ''}
            </div>
          </div>
          <p class="profile-bio">${esc(u.bio)}</p>
          <div class="profile-stats">
            <div class="pstat"><div class="pstat-num">★ ${u.rating.toFixed(1)}</div><div class="pstat-label">评价</div></div>
            <div class="pstat"><div class="pstat-num">${u.done}</div><div class="pstat-label">完成互换</div></div>
            <div class="pstat"><div class="pstat-num">${u.teach.length}</div><div class="pstat-label">可教</div></div>
            <div class="pstat"><div class="pstat-num">${u.learn.length}</div><div class="pstat-label">想学</div></div>
          </div>
        </section>

        <div class="match-panel">
          <h2>能教的</h2>
          <div class="skill-tags">${teachTags(u, 9)}</div>
          <h2 style="margin-top:18px">想学的</h2>
          <div class="skill-tags">${learnTags(u, 9)}</div>
        </div>

        ${m ? `<div class="match-reason" style="margin:20px 0">${matchReason(a, u, m)}</div>` : ''}

        ${a && a.id !== u.id ? `
          <button class="btn btn-accent btn-block" style="margin-top:8px"
            data-propose="${u.id}"
            data-offer="${m && m.iTeachTheyWant[0] ? m.iTeachTheyWant[0].id : (a.teach[0] ? a.teach[0].id : '')}"
            data-want="${m && m.theyTeachIWant[0] ? m.theyTeachIWant[0].id : (u.teach[0] ? u.teach[0].id : '')}">
            发起互换
          </button>
        ` : ''}
      </div>
    `;
  }

  // ---------- 弹层：发起互换 ----------
  function openProposeModal(targetId, offerId, wantId) {
    const a = me();
    const b = userOf(targetId);
    if (!a || !b) return;
    const offer = offerId || (a.teach[0] && a.teach[0].id);
    const want = wantId || (b.teach[0] && b.teach[0].id);

    state.modal = { type: 'propose', targetId, offer, want };
    renderModal();
  }

  function renderModal() {
    let mask = $('#modalMask');
    if (!state.modal) {
      if (mask) mask.remove();
      return;
    }
    const a = me();
    const m = state.modal;

    if (m.type === 'propose') {
      const b = userOf(m.targetId);
      const html = `
        <div class="modal-mask" id="modalMask">
          <div class="modal">
            <div class="modal-title">发起互换</div>
            <div class="modal-sub">和 ${esc(b.name)} 交换技能。说一句你的想法，通过率更高。</div>
            <div class="form-group">
              <label class="form-label">你提供</label>
              <div class="skill-picker">
                ${a.teach.map(t => `
                  <button class="pick ${m.offer === t.id ? 'on-teach' : ''}" data-modal-offer="${t.id}">${esc(skillOf(t.id).name)}</button>
                `).join('')}
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">你想要</label>
              <div class="skill-picker">
                ${b.teach.map(t => `
                  <button class="pick ${m.want === t.id ? 'on-learn' : ''}" data-modal-want="${t.id}">${esc(skillOf(t.id).name)}</button>
                `).join('')}
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">留言（可选）</label>
              <textarea class="form-textarea" id="proposeNote" placeholder="例如：想拍一组街头人像，顺便把吉他捡起来…"></textarea>
            </div>
            <div class="modal-actions">
              <button class="btn btn-ghost" data-close-modal>再想想</button>
              <button class="btn btn-accent" id="submitPropose">发出邀请</button>
            </div>
          </div>
        </div>
      `;
      if (mask) mask.remove();
      document.body.insertAdjacentHTML('beforeend', html);
    }

    if (m.type === 'review') {
      const ex = getExchanges().find(e => e.id === m.exId);
      const html = `
        <div class="modal-mask" id="modalMask">
          <div class="modal">
            <div class="modal-title">写一句评价</div>
            <div class="modal-sub">帮助更多换友做出选择。</div>
            <div class="form-group">
              <label class="form-label">打分</label>
              <div class="skill-picker" id="ratingPick">
                ${[1, 2, 3, 4, 5].map(n => `
                  <button class="pick ${n === 5 ? 'on-teach' : ''}" data-rating="${n}">${'★'.repeat(n)}</button>
                `).join('')}
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">评价</label>
              <textarea class="form-textarea" id="reviewText" placeholder="这次互换体验如何？"></textarea>
            </div>
            <div class="modal-actions">
              <button class="btn btn-ghost" data-close-modal>取消</button>
              <button class="btn btn-accent" id="submitReview" data-ex="${m.exId}">提交评价</button>
            </div>
          </div>
        </div>
      `;
      if (mask) mask.remove();
      document.body.insertAdjacentHTML('beforeend', html);
      state.modal.rating = 5;
    }
  }

  // ---------- 导航壳 ----------
  function navItems() {
    return [
      { href: '#/', label: '发现', ico: ico.home, key: 'home' },
      { href: '#/match', label: '匹配', ico: ico.spark, key: 'match' },
      { href: '#/exchange', label: '互换', ico: ico.swap, key: 'exchange' },
      { href: '#/me', label: '我的', ico: ico.user, key: 'me' }
    ];
  }

  function currentKey() {
    const r = state.route;
    if (r.startsWith('#/match')) return 'match';
    if (r.startsWith('#/exchange')) return 'exchange';
    if (r.startsWith('#/me')) return 'me';
    return 'home';
  }

  function renderShell(content) {
    const u = me();
    const key = currentKey();
    const items = navItems();
    const pending = u ? getExchanges().filter(e => e.to === u.id && e.status === 'pending').length : 0;

    $('#app').innerHTML = `
      <header class="site-header">
        <div class="inner">
          <a href="#/" class="brand">
            <span class="brand-glyph">换</span>
            <span class="brand-text">
              <span class="brand-name">换换</span>
              <span class="brand-sub">Skill Exchange</span>
            </span>
          </a>
          <nav class="nav-desktop">
            ${items.map(it => `
              <a class="nav-link ${key === it.key ? 'active' : ''}" href="${it.href}">${it.label}</a>
            `).join('')}
          </nav>
          <div class="header-actions">
            ${u ? `
              <a class="avatar-chip" href="#/me">
                ${avatar(u, 'sm')}
                <span class="name">${esc(u.name)}</span>
              </a>
            ` : ''}
          </div>
        </div>
      </header>
      <main class="main" id="main">${content}</main>
      <nav class="tab-bar">
        ${items.map(it => `
          <a class="tab-item ${key === it.key ? 'active' : ''}" href="${it.href}">
            <span class="ico">${it.ico}</span>
            <span>${it.label}</span>
            ${it.key === 'exchange' && pending ? `<span class="dot"></span>` : ''}
          </a>
        `).join('')}
      </nav>
    `;
  }

  // ---------- 动效 ----------
  function animateScores() {
    requestAnimationFrame(() => {
      $$('.score-bar > i').forEach((bar, i) => {
        const v = Number(bar.dataset.score || 0);
        bar.style.width = '0%';
        setTimeout(() => { bar.style.width = v + '%'; }, 80 + i * 90);
      });
    });
  }

  function bindHeaderScroll() {
    const header = $('.site-header');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    onScroll();
    window.removeEventListener('scroll', bindHeaderScroll._fn || (() => {}));
    bindHeaderScroll._fn = onScroll;
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---------- 路由 ----------
  function parseRoute() {
    const hash = location.hash || '#/';
    state.route = hash;
  }

  function render() {
    parseRoute();
    const r = state.route;
    let html = '';

    if (!state.meId && r !== '#/login' && !r.startsWith('#/u/')) {
      // 未登录引导
      html = viewLogin();
      renderShell(html);
      // 登录页不显示外壳导航更沉浸 — 重写
      $('#app').innerHTML = html;
      return;
    }

    if (r === '#/match' || r.startsWith('#/match')) html = viewMatch();
    else if (r === '#/exchange' || r.startsWith('#/exchange')) html = viewExchange();
    else if (r === '#/me' || r.startsWith('#/me')) html = viewMe();
    else if (r.startsWith('#/u/')) html = viewUser(r.slice(4));
    else html = viewHome();

    renderShell(html);
    renderModal();
    animateScores();
    bindHeaderScroll();
  }

  // ---------- 事件 ----------
  function onClick(e) {
    const t = e.target.closest('[data-login],[data-open-user],[data-cat],[data-teach],[data-learn],[data-sort],[data-propose],[data-close-modal],[data-modal-offer],[data-modal-want],[data-extab],[data-ex-accept],[data-ex-reject],[data-ex-done],[data-ex-review],[data-rating],#loginGo,#resetMatch,#useMyProfile,#submitPropose,#submitReview,#switchUser');
    if (!t) return;

    // 登录
    if (t.dataset.login) {
      $$('.person').forEach(p => p.classList.remove('on'));
      t.classList.add('on');
      state._pendingLogin = t.dataset.login;
      return;
    }
    if (t.id === 'loginGo') {
      const id = state._pendingLogin || 'u02';
      state.meId = id;
      store.set('meId', id);
      toast(`欢迎，${userOf(id).name}`);
      location.hash = '#/';
      render();
      return;
    }
    if (t.id === 'switchUser') {
      state.meId = null;
      store.set('meId', null);
      render();
      return;
    }

    // 打开用户
    if (t.dataset.openUser) {
      e.preventDefault();
      e.stopPropagation();
      location.hash = '#/u/' + t.dataset.openUser;
      return;
    }

    // 分类筛选
    if (t.dataset.cat) {
      state.filterCat = t.dataset.cat;
      render();
      return;
    }

    // 匹配选择
    if (t.dataset.teach) {
      const id = t.dataset.teach;
      const i = state.matchTeach.indexOf(id);
      if (i >= 0) state.matchTeach.splice(i, 1);
      else state.matchTeach.push(id);
      render();
      return;
    }
    if (t.dataset.learn) {
      const id = t.dataset.learn;
      const i = state.matchLearn.indexOf(id);
      if (i >= 0) state.matchLearn.splice(i, 1);
      else state.matchLearn.push(id);
      render();
      return;
    }
    if (t.dataset.sort) {
      state.matchSort = t.dataset.sort;
      const results = computeMatches();
      if (state.matchSort === 'city') results.sort((x, y) => (y.m.sameCity ? 1 : 0) - (x.m.sameCity ? 1 : 0) || y.m.score - x.m.score);
      if (state.matchSort === 'rating') results.sort((x, y) => y.user.rating - x.user.rating);
      const a = me();
      const box = $('#matchResults');
      if (box) {
        box.innerHTML = results.map((r, i) => matchCard(a, r.user, r.m, i + 1)).join('') ||
          `<div class="empty-state"><div class="big">还没有匹配到人</div><p>试着少选几个技能</p></div>`;
        animateScores();
      }
      $$('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.sort === state.matchSort));
      return;
    }
    if (t.id === 'resetMatch') {
      state.matchTeach = [];
      state.matchLearn = [];
      render();
      return;
    }
    if (t.id === 'useMyProfile') {
      const a = me();
      state.matchTeach = a.teach.map(x => x.id);
      state.matchLearn = a.learn.map(x => x.id);
      render();
      return;
    }

    // 发起互换
    if (t.dataset.propose) {
      openProposeModal(t.dataset.propose, t.dataset.offer, t.dataset.want);
      return;
    }
    if (t.dataset.modalOffer) {
      state.modal.offer = t.dataset.modalOffer;
      renderModal();
      return;
    }
    if (t.dataset.modalWant) {
      state.modal.want = t.dataset.modalWant;
      renderModal();
      return;
    }
    if (t.hasAttribute('data-close-modal')) {
      state.modal = null;
      renderModal();
      return;
    }
    if (t.id === 'submitPropose') {
      const a = me();
      const m = state.modal;
      const note = ($('#proposeNote') || {}).value || '';
      const list = getExchanges();
      list.unshift({
        id: 'e' + Date.now(),
        from: a.id,
        to: m.targetId,
        offer: m.offer,
        want: m.want,
        status: 'pending',
        note,
        createdAt: new Date().toISOString().slice(0, 10),
        rating: null,
        review: null
      });
      saveExchanges(list);
      state.modal = null;
      renderModal();
      toast('邀请已发出');
      location.hash = '#/exchange';
      return;
    }

    // 互换操作
    if (t.dataset.extab) {
      state.exTab = t.dataset.extab;
      render();
      return;
    }
    if (t.dataset.exAccept || t.dataset.exReject || t.dataset.exDone) {
      const id = t.dataset.exAccept || t.dataset.exReject || t.dataset.exDone;
      const list = getExchanges();
      const ex = list.find(x => x.id === id);
      if (ex) {
        if (t.dataset.exAccept) ex.status = 'accepted';
        if (t.dataset.exReject) ex.status = 'rejected';
        if (t.dataset.exDone) ex.status = 'done';
        saveExchanges(list);
        toast(t.dataset.exAccept ? '已接受互换' : t.dataset.exReject ? '已婉拒' : '已标记完成');
        render();
      }
      return;
    }
    if (t.dataset.exReview) {
      state.modal = { type: 'review', exId: t.dataset.exReview, rating: 5 };
      renderModal();
      return;
    }
    if (t.dataset.rating) {
      state.modal.rating = Number(t.dataset.rating);
      $$('[data-rating]').forEach(b => b.classList.toggle('on-teach', Number(b.dataset.rating) === state.modal.rating));
      return;
    }
    if (t.id === 'submitReview') {
      const exId = t.dataset.ex;
      const text = ($('#reviewText') || {}).value || '';
      if (!text.trim()) { toast('写一句再发吧'); return; }
      const list = getExchanges();
      const ex = list.find(x => x.id === exId);
      if (ex) {
        ex.review = text.trim();
        ex.rating = state.modal.rating;
        saveExchanges(list);
      }
      state.modal = null;
      renderModal();
      toast('评价已提交');
      render();
      return;
    }
  }

  function onInput(e) {
    if (e.target.id === 'searchInput') {
      state.search = e.target.value;
      clearTimeout(onInput._t);
      onInput._t = setTimeout(() => {
        const grid = $('#userGrid');
        if (!grid) return;
        const q = state.search.trim().toLowerCase();
        let users = D.users.filter(u => u.id !== state.meId);
        if (state.filterCat !== 'all') {
          users = users.filter(u =>
            u.teach.some(t => skillOf(t.id).cat === state.filterCat) ||
            u.learn.some(t => skillOf(t.id).cat === state.filterCat)
          );
        }
        if (q) {
          users = users.filter(u =>
            u.name.toLowerCase().includes(q) || u.city.includes(q) ||
            u.bio.toLowerCase().includes(q) ||
            u.teach.some(t => skillOf(t.id).name.toLowerCase().includes(q)) ||
            u.learn.some(t => skillOf(t.id).name.toLowerCase().includes(q))
          );
        }
        grid.innerHTML = users.length ? users.map(userCard).join('') :
          `<div class="empty-state" style="grid-column:1/-1"><div class="big">没有找到</div><p>换个关键词试试</p></div>`;
      }, 160);
    }
  }

  // ---------- init ----------
  function init() {
    window.addEventListener('hashchange', render);
    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

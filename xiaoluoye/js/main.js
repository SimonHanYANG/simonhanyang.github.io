/* ============================================================
   小落叶 · 交互脚本
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.SITE_DATA;
  var $ = function (sel) { return document.querySelector(sel); };
  var DAY = 86400000;

  /* ---------------- 工具函数 ---------------- */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  /** 取下一个「月-日」的日期（含今天零点） */
  function nextOccurrence(month, day) {
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var target = new Date(today.getFullYear(), month - 1, day);
    if (target < today) target = new Date(today.getFullYear() + 1, month - 1, day);
    return target;
  }

  /** 距离某天还有多少天（今天 = 0） */
  function daysUntil(target) {
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.round((target - today) / DAY);
  }

  /** 解析 "MM-DD" */
  function parseMD(md) {
    var p = md.split('-');
    return { month: parseInt(p[0], 10), day: parseInt(p[1], 10) };
  }

  function parseISO(iso) {
    var p = iso.split('-');
    return new Date(parseInt(p[0], 10), parseInt(p[1], 10) - 1, parseInt(p[2], 10));
  }

  /* ---------------- 农历生日倒计时（每年农历 M-D 自动换算公历） ---------------- */
  var LUNAR_MONTH_CHARS = { 1: '正', 2: '二', 3: '三', 4: '四', 5: '五', 6: '六', 7: '七', 8: '八', 9: '九', 10: '十', 11: '冬', 12: '腊' };

  /** 农历 lunarYear 年 M 月 D 日 → 本地公历 Date（lunarToSolar 返回 UTC 零点，转成当地日期） */
  function lunarLocalDate(lunarYear, month, day) {
    var u = Lunar.lunarToSolar(lunarYear, month, day, false);
    if (!u || isNaN(u.getTime())) return null;
    return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate());
  }

  /** 农历 M 月 D 日 下一次出现的公历日期（今天也算；找不到返回 null） */
  function nextLunarOccurrence(month, day) {
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var tl = Lunar.solarToLunar(today);
    var best = null;
    for (var ly = tl.year - 1; ly <= tl.year + 2; ly++) {
      var d = lunarLocalDate(ly, month, day);
      if (d && d >= today && (!best || d < best)) best = d;
    }
    return best;
  }

  /** 某个公历年里，农历 M 月 D 日 对应的公历日期（日历打点用） */
  function lunarOccurrenceInYear(month, day, year) {
    for (var ly = year - 2; ly <= year + 2; ly++) {
      var d = lunarLocalDate(ly, month, day);
      if (d && d.getFullYear() === year) return d;
    }
    return null;
  }

  /** 农历 M 月 D 日的中文写法，如「腊月十七」 */
  function lunarMDLabel(month, day) {
    return (LUNAR_MONTH_CHARS[month] || month) + '月' + (Lunar.dayName(day) || day);
  }

  /** 在一起的精确时刻（含时刻） */
  function togetherStart() {
    var d = parseISO(DATA.couple.togetherDate);
    var t = (DATA.couple.togetherTime || '00:00').split(':');
    d.setHours(parseInt(t[0], 10) || 0, parseInt(t[1], 10) || 0, 0, 0);
    return d;
  }

  /* ---------------- 飘落的花瓣 ---------------- */
  function initPetals() {
    var box = $('#petals');
    if (!box) return;
    var count = window.innerWidth < 640 ? 8 : 15;
    for (var i = 0; i < count; i++) {
      var p = document.createElement('div');
      p.className = 'petal';
      var size = 8 + Math.random() * 12;
      p.style.left = (Math.random() * 100) + 'vw';
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.opacity = (0.28 + Math.random() * 0.35).toFixed(2);
      p.style.animationDuration = (11 + Math.random() * 14).toFixed(1) + 's';
      p.style.animationDelay = (-Math.random() * 20).toFixed(1) + 's';
      p.style.setProperty('--sway', (Math.random() * 160 - 80).toFixed(0) + 'px');
      box.appendChild(p);
    }
  }

  /* ---------------- 首屏实时计时 ---------------- */
  function initHeroCounter() {
    var start = togetherStart();
    var el = {
      d: $('#cDays'), h: $('#cHours'), m: $('#cMins'), s: $('#cSecs')
    };
    if (!el.d) return;
    function tick() {
      var diff = Math.max(0, Date.now() - start.getTime());
      var days = Math.floor(diff / DAY);
      var hours = Math.floor(diff % DAY / 3600000);
      var mins = Math.floor(diff % 3600000 / 60000);
      var secs = Math.floor(diff % 60000 / 1000);
      el.d.textContent = days;
      el.h.textContent = pad(hours);
      el.m.textContent = pad(mins);
      el.s.textContent = pad(secs);
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ============================================================
     照片墙排布 ·「凌乱美」
     ------------------------------------------------------------
     · 略显凌乱、略微遮盖：聚簇散点 + 轻微叠压 + 随机歪斜
     · 数量自适应（三级）：
       1) 照片少   → 放大、更散、叠压更明显
       2) 照片多   → 自动缩小，保证每张只被遮住小角
       3) 非常多   → 超出容量时每次打开随机抽一组轮换展示
     ============================================================ */
  function initWall() {
    var wall = $('#photoWall');
    if (!wall || !DATA.photos) return;

    // 固定种子的伪随机：同一次打开布局一致
    var seed = 20261016;
    function rnd() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }

    var rect = wall.getBoundingClientRect();
    var W = rect.width || 1200, H = rect.height || 560;
    var usableH = H - 58;                     // 底部留给滚动寄语

    // 墙上两张纸的位置（百分比），照片中心避开
    var reserved = [
      { x1: 1, x2: 20, y1: 1, y2: 30 },       // 左上：纪念日倒计时
      { x1: 76, x2: 99, y1: 1, y2: 44 }       // 右上：日历
    ];
    function inReserved(xPct, yPct) {
      for (var k = 0; k < reserved.length; k++) {
        var r = reserved[k];
        if (xPct >= r.x1 && xPct <= r.x2 && yPct >= r.y1 && yPct <= r.y2) return true;
      }
      return false;
    }

    // —— 数量自适应 ——
    function capacityFor(w) {
      var h = w * 1.28 + 14;
      return Math.floor((W * usableH * 0.62) / (w * h * 0.78));
    }
    var W_MIN = 118, W_MAX = 205;

    var N = DATA.photos.length;
    var cap = capacityFor(W_MIN);
    var M = Math.min(N, cap);            // 墙上同时展示的张数

    // 二级：数量越多照片越小（保证只被遮住小角）
    var wPx = Math.sqrt((W * usableH * 0.62) / (M * 0.96));
    wPx = Math.min(W_MAX, Math.max(W_MIN, wPx));
    var hPx = wPx * 1.28 + 14;

    // 展示顺序：固定洗牌（每次打开都是同一组）；点按钮才换下一组
    var order = DATA.photos.map(function (_, i) { return i; });
    var oSeed = 987654321;
    function ornd() {
      oSeed = (oSeed * 1664525 + 1013904223) % 4294967296;
      return oSeed / 4294967296;
    }
    for (var s = order.length - 1; s > 0; s--) {
      var q = Math.floor(ornd() * (s + 1));
      var tmp = order[s]; order[s] = order[q]; order[q] = tmp;
    }
    var cursor = 0;
    function currentSet() {
      var set = [];
      for (var i = 0; i < M; i++) set.push(order[(cursor + i) % N]);
      return set;
    }

    var halfWPct = (wPx / 2 / W) * 100 + 1.5;
    var halfHPct = (hPx / 2 / H) * 100 + 1.5;

    // 聚簇中心：凌乱美的来源（有的地方密、有的地方留白）
    var clusters = [];
    for (var c = 0; c < 4; c++) clusters.push([14 + rnd() * 72, 14 + rnd() * 62]);

    // 椭圆最小间距：相邻允许轻微叠压（≈20%）
    var placed = [];
    var minDx = wPx * 0.8, minDy = hPx * 0.74;

    function tryPlace() {
      for (var t = 0; t < 400; t++) {
        var xPct, yPct;
        if (rnd() < 0.62) {
          var cl = clusters[Math.floor(rnd() * clusters.length)];
          xPct = cl[0] + (rnd() * 22 - 11);
          yPct = cl[1] + (rnd() * 24 - 12);
        } else {
          xPct = halfWPct + rnd() * (98 - 2 * halfWPct);
          yPct = halfHPct + rnd() * (88 - 2 * halfHPct);
        }
        if (xPct < halfWPct || xPct > 99 - halfWPct) continue;
        if (yPct < halfHPct || yPct > 92 - halfHPct) continue;
        if (inReserved(xPct, yPct)) continue;
        var x = xPct / 100 * W, y = yPct / 100 * H;
        var okAll = true;
        for (var p = 0; p < placed.length; p++) {
          var dx = (x - placed[p][0]) / minDx, dy = (y - placed[p][1]) / minDy;
          if (dx * dx + dy * dy < 1) { okAll = false; break; }
        }
        if (okAll) { placed.push([x, y]); return [xPct, yPct]; }
      }
      return null;
    }

    var pinColors = [
      ['#9c8467', '#f0e9dd', '#6a5339'],      // 木色
      ['#8c8a86', '#f2f0ec', '#5c5a56'],      // 灰
      ['#b08d57', '#f5e6c8', '#7a5c33'],      // 黄铜
      ['#a5727a', '#f4dfe1', '#6e444c']       // 藕粉
    ];
    var ratios = ['4 / 5', '1 / 1', '5 / 4', '4 / 5', '3 / 4'];

    /** 把一组照片钉上墙 */
    function layoutWall(indices) {
      wall.innerHTML = '';
      placed = [];
      minDx = wPx * 0.8; minDy = hPx * 0.74;

      indices.forEach(function (pi, i) {
        var item = document.createElement('article');
        item.className = 'photo-item';
        item.setAttribute('data-index', pi);

        var pos = tryPlace();
        while (!pos && minDx > wPx * 0.5) {      // 放不下时逐步放松间距
          minDx *= 0.88; minDy *= 0.88;
          pos = tryPlace();
        }
        if (!pos) pos = [20 + rnd() * 60, 20 + rnd() * 50];

        var pin = pinColors[i % pinColors.length];
        item.style.setProperty('--x', pos[0].toFixed(2) + '%');
        item.style.setProperty('--y', pos[1].toFixed(2) + '%');
        item.style.setProperty('--w', ((wPx * (0.9 + rnd() * 0.2)) / W * 100).toFixed(2) + '%');
        item.style.setProperty('--tilt', (rnd() * 8 - 4).toFixed(1) + 'deg');
        item.style.setProperty('--ar', ratios[pi % ratios.length]);
        item.style.setProperty('--pin', pin[0]);
        item.style.setProperty('--pin-hi', pin[1]);
        item.style.setProperty('--pin-dark', pin[2]);
        item.style.setProperty('--pin-x', (32 + rnd() * 36).toFixed(0) + '%');
        item.style.setProperty('--z', String(3 + Math.floor(rnd() * 9)));

        // 每张照片浮动节奏不同，像真的钉着轻轻晃
        item.style.setProperty('--fdur', (5.5 + rnd() * 4).toFixed(1) + 's');
        item.style.setProperty('--fdelay', (-rnd() * 6).toFixed(1) + 's');
        item.style.setProperty('--fr', (0.3 + rnd() * 0.5).toFixed(2) + 'deg');
        item.style.setProperty('--fx', (rnd() * 3 - 1.5).toFixed(1) + 'px');
        item.style.setProperty('--fy', (-3 - rnd() * 4).toFixed(1) + 'px');

        item.innerHTML =
          '<figure class="polaroid">' +
            '<div class="polaroid-photo"><img src="' + DATA.photos[pi].src + '" alt="" loading="lazy"></div>' +
          '</figure>';
        item.addEventListener('click', function () { openStory(pi); });
        wall.appendChild(item);
      });

      // 进入视口时的浮现动画（带兜底，保证照片一定显示）
      var all = Array.prototype.slice.call(wall.children);
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              setTimeout(function () { e.target.classList.add('in-view'); }, (all.indexOf(e.target) % 4) * 90);
              io.unobserve(e.target);
            }
          });
        }, { threshold: 0.05 });
        all.forEach(function (el) { io.observe(el); });
      }
      setTimeout(function () { all.forEach(function (el) { el.classList.add('in-view'); }); }, 1000);
    }

    // 「换一组照片」：照片超出容量时才出现，点击换下一组（轮完一圈才重复）
    var refreshBtn = $('#refreshPhotos');
    if (refreshBtn) {
      if (N > M) refreshBtn.hidden = false;
      refreshBtn.addEventListener('click', function () {
        cursor = (cursor + M) % N;
        layoutWall(currentSet());
      });
    }

    layoutWall(currentSet());
  }

  /* ---------------- 照片故事弹窗 ---------------- */
  var storyIndex = 0;

  function renderStory(i) {
    var p = DATA.photos[i];
    if (!p) return;
    storyIndex = i;
    $('#storyImg').src = p.src;
    $('#storyImg').alt = p.title;
    $('#storyCaption').textContent = p.caption || '';
    $('#storyTag').textContent = p.tag || '';
    $('#storyTitle').textContent = p.title || '';
    $('#storyDate').textContent = p.date || '';
    var body = $('#storyBody');
    body.innerHTML = '';
    (p.story || []).forEach(function (para) {
      var el = document.createElement('p');
      el.textContent = para;
      body.appendChild(el);
    });
    $('#storyCard').scrollTop = 0;
  }

  function openStory(i) {
    renderStory(i);
    var overlay = $('#storyOverlay');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    spawnHearts();
  }

  function closeStory() {
    var overlay = $('#storyOverlay');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function stepStory(dir) {
    var n = DATA.photos.length;
    renderStory((storyIndex + dir + n) % n);
    spawnHearts();
  }

  function spawnHearts() {
    var box = document.querySelector('.story-hearts');
    if (!box) return;
    box.innerHTML = '';
    for (var i = 0; i < 9; i++) {
      var h = document.createElement('i');
      h.className = 'story-leaf';
      h.style.left = (Math.random() * 100) + '%';
      h.style.animationDuration = (8 + Math.random() * 7).toFixed(1) + 's';
      h.style.animationDelay = (Math.random() * 4).toFixed(1) + 's';
      var s = (8 + Math.random() * 7).toFixed(0);
      h.style.width = s + 'px';
      h.style.height = s + 'px';
      box.appendChild(h);
    }
  }

  function initStory() {
    if (!DATA.photos || !DATA.photos.length) return;
    $('#storyClose').addEventListener('click', closeStory);
    $('#storyPrev').addEventListener('click', function () { stepStory(-1); });
    $('#storyNext').addEventListener('click', function () { stepStory(1); });
    $('#storyOverlay').addEventListener('click', function (e) {
      if (e.target === e.currentTarget) closeStory();
    });
    document.addEventListener('keydown', function (e) {
      if (!$('#storyOverlay').classList.contains('open')) return;
      if (e.key === 'Escape') closeStory();
      if (e.key === 'ArrowLeft') stepStory(-1);
      if (e.key === 'ArrowRight') stepStory(1);
    });
  }

  /* ---------------- 倒计时卡片 ---------------- */
  function buildCountdowns() {
    var box = $('#countdowns');
    if (!box) return;

    var together = parseISO(DATA.couple.togetherDate);
    var items = [];

    // 1) 下一个纪念日（10-16）
    var mdA = parseMD(DATA.couple.togetherDate.slice(5, 10));
    var anniv = nextOccurrence(mdA.month, mdA.day);
    var annivNum = anniv.getFullYear() - together.getFullYear();
    items.push({
      title: '在一起纪念日',
      date: '每年 ' + mdA.month + ' 月 ' + mdA.day + ' 日',
      main: daysUntil(anniv),
      unit: '天',
      sub: anniv.getFullYear() + ' 年的这一天，是我们的 ' + annivNum + ' 周年'
    });

    // 2) 生日倒计时
    //    · 写了 countdownLunar 的按「农历 M-D」每年换算（如 思思：腊月十七）
    //    · 没写的按「solar 阳历 M-D」（如 涵涵：9-17）
    DATA.birthdays.forEach(function (b) {
      var d, dateLine;
      if (b.countdownLunar) {
        var lmd = parseMD(b.countdownLunar);
        d = nextLunarOccurrence(lmd.month, lmd.day);
        dateLine = '农历' + lunarMDLabel(lmd.month, lmd.day) +
          (d ? ' · ' + d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日' : '');
        if (!d) { // 兜底：换算不了就退回阳历
          var fm = parseMD(b.solar);
          d = nextOccurrence(fm.month, fm.day);
        }
      } else {
        var md = parseMD(b.solar);
        d = nextOccurrence(md.month, md.day);
        dateLine = b.lunarLabel + ' · ' + b.solarLabel;
      }
      items.push({
        title: (b.displayName || b.name) + '的生日',
        date: dateLine,
        main: daysUntil(d),
        unit: '天',
        sub: b.wish || '生日那天，要许一个关于我们的愿望'
      });
    });

    box.innerHTML = items.map(function (it) {
      return '<article class="count-card">' +
        '<div class="count-info">' +
          '<h3 class="count-title">' + it.title + '</h3>' +
          '<p class="count-date">' + it.date + '</p>' +
        '</div>' +
        '<div class="count-main"><b>' + it.main + '</b><i>' + it.unit + '</i></div>' +
        '</article>';
    }).join('');
  }

  /* ---------------- 日历 ---------------- */
  var calYear, calMonth;

  /** 特殊日子：返回 [{month, day, type, title, desc}]（year 决定农历生日落在哪天） */
  function specialDays(year) {
    var list = [];
    var together = parseISO(DATA.couple.togetherDate);
    list.push({
      month: together.getMonth() + 1, day: together.getDate(),
      type: 'love', title: '在一起纪念日',
      desc: '我们在一起的日子，永远的起点'
    });
    DATA.birthdays.forEach(function (b) {
      if (b.countdownLunar) {
        var lmd = parseMD(b.countdownLunar);
        var d = lunarOccurrenceInYear(lmd.month, lmd.day, year || new Date().getFullYear());
        if (d) {
          list.push({
            month: d.getMonth() + 1, day: d.getDate(),
            type: 'birthday', title: (b.displayName || b.name) + '的生日',
            desc: '农历' + lunarMDLabel(lmd.month, lmd.day) + ' · ' + b.solarLabel
          });
        }
        return;
      }
      var md = parseMD(b.solar);
      list.push({
        month: md.month, day: md.day,
        type: 'birthday', title: (b.displayName || b.name) + '的生日',
        desc: b.lunarLabel + ' · ' + b.solarLabel
      });
    });
    return list;
  }

  function renderCalendar() {
    var grid = $('#calGrid');
    if (!grid) return;
    var specials = specialDays(calYear);
    var today = new Date();
    var first = new Date(calYear, calMonth - 1, 1);
    var startDow = first.getDay();
    var daysInMonth = new Date(calYear, calMonth, 0).getDate();

    $('#calMonth').textContent = calYear + ' 年 ' + calMonth + ' 月';

    var html = '';
    for (var i = 0; i < startDow; i++) html += '<div class="cal-day empty"></div>';

    for (var d = 1; d <= daysInMonth; d++) {
      var isToday = (today.getFullYear() === calYear && today.getMonth() + 1 === calMonth && today.getDate() === d);
      var cls = 'cal-day';
      var mark = '';
      var hit = null;
      specials.forEach(function (s) {
        if (s.month === calMonth && s.day === d) hit = s;
      });
      if (hit) {
        cls += ' marked ' + hit.type;
        mark = '<span class="mark"></span>';
      }
      // 每月 16 日：小小的月度纪念
      if (!hit && d === parseISO(DATA.couple.togetherDate).getDate()) {
        cls += ' marked love';
        mark = '<span class="mark"></span>';
      }
      if (isToday) cls += ' today';

      var lunarLabel = '';
      try {
        var l = Lunar.solarToLunar(new Date(calYear, calMonth - 1, d));
        lunarLabel = (l.day === 1) ? l.monthName : l.dayName;
      } catch (err) { /* 忽略 */ }

      html += '<div class="' + cls + '" data-day="' + d + '">' +
        mark +
        '<span class="day-num">' + d + '</span>' +
        '<span class="lunar">' + lunarLabel + '</span>' +
        '</div>';
    }
    grid.innerHTML = html;
  }

  function initCalendar() {
    if (!$('#calGrid')) return;
    var now = new Date();
    calYear = now.getFullYear();
    calMonth = now.getMonth() + 1;
    $('#calPrev').addEventListener('click', function () {
      calMonth--; if (calMonth < 1) { calMonth = 12; calYear--; }
      renderCalendar();
    });
    $('#calNext').addEventListener('click', function () {
      calMonth++; if (calMonth > 12) { calMonth = 1; calYear++; }
      renderCalendar();
    });
    renderCalendar();
    // 定时刷新倒计时与日历
    setInterval(function () {
      renderCalendar();
      buildCountdowns();
    }, 60000);
  }

  /* ---------------- 墙底滚动的寄语 ---------------- */
  function initMarquee() {
    var track = $('#marqueeTrack');
    if (!track) return;
    var parts = (DATA.letters || []).slice();
    if (DATA.couple.motto) parts.push(DATA.couple.motto);
    parts.push(DATA.couple.left.name + ' ❤ ' + DATA.couple.right.name);
    var text = parts.filter(Boolean).join('　·　') + '　·　';
    var span = '<span>' + text + '</span>';
    track.innerHTML = span + span;
  }

  /* ---------------- 启动 ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initPetals();
    initHeroCounter();
    initWall();
    initStory();
    buildCountdowns();
    initCalendar();
    initMarquee();
  });
})();

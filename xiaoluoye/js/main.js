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
    var start = parseISO(DATA.couple.togetherDate);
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

  /* ---------------- 照片墙（毛毡板散点钉排） ---------------- */
  function initWall() {
    var wall = $('#photoWall');
    if (!wall || !DATA.photos) return;
    var count = DATA.photos.length;
    var cols = Math.max(2, Math.round(Math.sqrt(count * 1.5)));
    var rows = Math.ceil(count / cols);

    // 固定种子的伪随机：每次打开布局一致
    var seed = 20261016;
    function rnd() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }
    var pinColors = [
      ['#9c8467', '#f0e9dd', '#6a5339'],   // 木色
      ['#8c8a86', '#f2f0ec', '#5c5a56'],   // 灰
      ['#b08d57', '#f5e6c8', '#7a5c33'],   // 黄铜
      ['#a5727a', '#f4dfe1', '#6e444c']    // 藕粉
    ];
    var ratios = ['4 / 5', '1 / 1', '5 / 4', '4 / 5', '3 / 4'];

    DATA.photos.forEach(function (photo, i) {
      var item = document.createElement('article');
      item.className = 'photo-item';
      item.setAttribute('data-index', i);

      var col = i % cols, row = Math.floor(i / cols);
      var w = 15 + rnd() * 6;                       // 照片宽 15%~21%
      var x = ((col + 0.5) / cols) * 100 + (rnd() * 9 - 4.5);
      var y = ((row + 0.5) / rows) * 100 + (rnd() * 8 - 4);
      x = Math.min(100 - w / 2 - 1, Math.max(w / 2 + 1, x));
      y = Math.min(96, Math.max(4, y));

      var pin = pinColors[i % pinColors.length];
      item.style.setProperty('--x', x.toFixed(2) + '%');
      item.style.setProperty('--y', y.toFixed(2) + '%');
      item.style.setProperty('--w', w.toFixed(2) + '%');
      item.style.setProperty('--tilt', (rnd() * 9 - 4.5).toFixed(1) + 'deg');
      item.style.setProperty('--ar', ratios[i % ratios.length]);
      item.style.setProperty('--pin', pin[0]);
      item.style.setProperty('--pin-hi', pin[1]);
      item.style.setProperty('--pin-dark', pin[2]);
      item.style.setProperty('--pin-x', (32 + rnd() * 36).toFixed(0) + '%');
      item.style.setProperty('--z', String(2 + (i % 5)));

      item.innerHTML =
        '<figure class="polaroid">' +
          '<div class="polaroid-photo"><img src="' + photo.src + '" alt="' + photo.title + '" loading="lazy"></div>' +
          '<figcaption class="polaroid-caption">' + (photo.caption || photo.title || '') + '</figcaption>' +
        '</figure>';
      item.addEventListener('click', function () { openStory(i); });
      wall.appendChild(item);
    });

    // 进入视口时的浮现动画
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            var el = e.target;
            setTimeout(function () { el.classList.add('in-view'); }, (Array.prototype.indexOf.call(wall.children, el) % 4) * 90);
            io.unobserve(el);
          }
        });
      }, { threshold: 0.15 });
      Array.prototype.forEach.call(wall.children, function (el) { io.observe(el); });
    } else {
      Array.prototype.forEach.call(wall.children, function (el) { el.classList.add('in-view'); });
    }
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
    var mdA = parseMD(DATA.couple.togetherDate.slice(5));
    var anniv = nextOccurrence(mdA.month, mdA.day);
    var annivNum = anniv.getFullYear() - together.getFullYear();
    items.push({
      chip: '纪念',
      title: '纪念日倒计时',
      date: '每年 ' + mdA.month + ' 月 ' + mdA.day + ' 日 · 在一起的日子',
      main: daysUntil(anniv),
      unit: '天',
      sub: anniv.getFullYear() + ' 年的这一天，是我们的 ' + annivNum + ' 周年',
      progress: yearProgress(mdA.month, mdA.day)
    });

    // 2) 生日倒计时
    DATA.birthdays.forEach(function (b) {
      var md = parseMD(b.solar);
      var d = nextOccurrence(md.month, md.day);
      items.push({
        chip: '生日',
        title: b.name + '的生日',
        date: b.lunarLabel + ' · ' + b.solarLabel,
        main: daysUntil(d),
        unit: '天',
        sub: b.wish || '生日那天，要许一个关于我们的愿望',
        progress: yearProgress(md.month, md.day)
      });
    });

    box.innerHTML = items.map(function (it) {
      return '<article class="count-card">' +
        '<div class="count-chip">' + it.chip + '</div>' +
        '<div class="count-info">' +
          '<h3 class="count-title">' + it.title + '</h3>' +
          '<p class="count-date">' + it.date + '</p>' +
          '<p class="count-sub">' + it.sub + '</p>' +
        '</div>' +
        '<div class="count-main"><b>' + it.main + '</b><i>' + it.unit + '</i></div>' +
        (it.progress !== null && it.progress !== undefined
          ? '<div class="count-progress"><span style="width:' + it.progress + '%"></span></div>'
          : '') +
        '</article>';
    }).join('');
  }

  /** 距离下个年度日子的进度（今年已经走了多少） */
  function yearProgress(month, day) {
    var now = new Date();
    var last = new Date(now.getFullYear(), month - 1, day);
    if (last > now) last = new Date(now.getFullYear() - 1, month - 1, day);
    var next = new Date(last.getFullYear() + 1, month - 1, day);
    return Math.min(100, Math.max(0, ((now - last) / (next - last)) * 100)).toFixed(1);
  }

  /* ---------------- 日历 ---------------- */
  var calYear, calMonth;

  /** 特殊日子：返回 [{month, day, type, title, desc}] */
  function specialDays() {
    var list = [];
    var together = parseISO(DATA.couple.togetherDate);
    list.push({
      month: together.getMonth() + 1, day: together.getDate(),
      type: 'love', title: '在一起纪念日',
      desc: '我们在一起的日子，永远的起点'
    });
    DATA.birthdays.forEach(function (b) {
      var md = parseMD(b.solar);
      list.push({
        month: md.month, day: md.day,
        type: 'birthday', title: b.name + '的生日',
        desc: b.lunarLabel + ' · ' + b.solarLabel
      });
    });
    return list;
  }

  function renderCalendar() {
    var grid = $('#calGrid');
    if (!grid) return;
    var specials = specialDays();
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
        mark = '<span class="mark">' + (hit.type === 'birthday' ? '★' : '❤') + '</span>';
      }
      // 每月 16 日：小小的月度纪念
      if (!hit && d === parseISO(DATA.couple.togetherDate).getDate()) {
        cls += ' marked love';
        mark = '<span class="mark">❤</span>';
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

  /* ---------------- 寄语轮播 ---------------- */
  function initLetters() {
    var quote = $('#lettersQuote');
    var dots = $('#lettersDots');
    if (!quote || !DATA.letters) return;
    var idx = 0;

    DATA.letters.forEach(function (_, i) {
      var d = document.createElement('i');
      if (i === 0) d.className = 'on';
      d.addEventListener('click', function () { show(i); });
      dots.appendChild(d);
    });

    function show(i) {
      idx = i;
      quote.style.opacity = 0;
      setTimeout(function () {
        quote.textContent = DATA.letters[i];
        quote.style.opacity = 1;
      }, 320);
      Array.prototype.forEach.call(dots.children, function (d, j) {
        d.className = (j === i) ? 'on' : '';
      });
    }
    setInterval(function () { show((idx + 1) % DATA.letters.length); }, 6500);
  }

  /* ---------------- 启动 ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initPetals();
    initHeroCounter();
    initWall();
    initStory();
    buildCountdowns();
    initCalendar();
    initLetters();
  });
})();

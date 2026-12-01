/* ============================================================
   小落叶 · 纪念相册（电子翻页相册）
   ------------------------------------------------------------
   · ALBUM_EXTRA：相册里新增的 21~40 张照片（把照片换成你们
     自己的即可，格式与 data.js 的 photos 相同）
   · 相册内容 = data.js 的 photos（前 20 张）+ 上面的新照片，
     中间穿插几句情话页，最后一页是「未完待续」
   ============================================================ */
window.ALBUM_EXTRA = [
  { src: 'photos/photo-21.jpg', title: '晚风', date: '2026 · 秋', caption: '风把你的头发吹乱了，我假装顺手帮你别好' },
  { src: 'photos/photo-22.jpg', title: '窗边', date: '2026 · 秋', caption: '你靠着窗，光落在你肩上' },
  { src: 'photos/photo-23.jpg', title: '灯火', date: '2026 · 冬', caption: '万家灯火，我只想回到有你的那一盏' },
  { src: 'photos/photo-24.jpg', title: '远山', date: '2026 · 冬', caption: '山的那边还是山，你的身边是我' },
  { src: 'photos/photo-25.jpg', title: '月色', date: '2026 · 冬', caption: '今晚月色真美' },
  { src: 'photos/photo-26.jpg', title: '归途', date: '2026 · 冬', caption: '所有的归途，都通向你' },
  { src: 'photos/photo-27.jpg', title: '晨光', date: '2027 · 春', caption: '早安吻比闹钟温柔' },
  { src: 'photos/photo-28.jpg', title: '街角', date: '2027 · 春', caption: '在这个街角牵住你，就牵住了全世界' },
  { src: 'photos/photo-29.jpg', title: '雪落', date: '2027 · 春', caption: '想和你看一场雪，一不小心就白了头' },
  { src: 'photos/photo-30.jpg', title: '春信', date: '2027 · 春', caption: '春天和你，都是如期而至' },
  { src: 'photos/photo-31.jpg', title: '夏夜', date: '2027 · 夏', caption: '晚风、蝉鸣，和你' },
  { src: 'photos/photo-32.jpg', title: '秋叶', date: '2027 · 秋', caption: '落叶归根，而我归你' },
  { src: 'photos/photo-33.jpg', title: '冬阳', date: '2027 · 冬', caption: '冬天很冷，可是你在就很暖' },
  { src: 'photos/photo-34.jpg', title: '海风', date: '2027 · 夏', caption: '把心事说给海听，海悄悄都告诉了你' },
  { src: 'photos/photo-35.jpg', title: '旧巷', date: '2027 · 秋', caption: '慢慢走，巷子不长，我们的一生很长' },
  { src: 'photos/photo-36.jpg', title: '星空', date: '2027 · 冬', caption: '你看星星的时候，我在看你' },
  { src: 'photos/photo-37.jpg', title: '花期', date: '2027 · 春', caption: '花会再开，我们会一直在' },
  { src: 'photos/photo-38.jpg', title: '远方', date: '2027 · 夏', caption: '远方不远，因为身边是你' },
  { src: 'photos/photo-39.jpg', title: '黄昏', date: '2027 · 秋', caption: '想和你浪费每一个黄昏' },
  { src: 'photos/photo-40.jpg', title: '日常', date: '2027 · 冬', caption: '最想要的，不过一屋两人三餐四季' }
];

/* 穿插在相册中间的情话页 */
window.ALBUM_QUOTES = [
  { text: '落叶归根，而我归你。', sign: '小落叶' },
  { text: '想把每一个有你的日子，都装订成册。', sign: '写在相册扉页' },
  { text: '世界很大，幸福很小，有你刚刚好。', sign: '写给你' },
  { text: '从前的日色变得慢，车、马、邮件都慢，一生只够爱一个人。', sign: '木心《从前慢》' },
  { text: '以后的每一页，都想和你一起写。', sign: '写在相册尾页' },
  { text: '我们的故事，未完待续。', sign: '杨涵 · 刘思雯' }
];

(function () {
  'use strict';

  var $ = function (sel) { return document.querySelector(sel); };

  /* ---------------- 组装相册内容 ---------------- */
  var basePhotos = (window.SITE_DATA && window.SITE_DATA.photos) || [];
  var photos = basePhotos.concat(window.ALBUM_EXTRA || []);
  var quotes = window.ALBUM_QUOTES || [];

  var sides = [{ type: 'cover' }];
  photos.forEach(function (p, i) {
    sides.push({ type: 'photo', photo: p, n: i + 1, total: photos.length });
    if ((i + 1) % 8 === 0) {
      var q = quotes[Math.floor((i + 1) / 8) - 1];
      if (q) sides.push({ type: 'quote', text: q.text, sign: q.sign });
    }
  });
  // 相册尾页再放一句情话，让封底正好落在叶子背面
  var tail = quotes[Math.floor(photos.length / 8)];
  if (tail) sides.push({ type: 'quote', text: tail.text, sign: tail.sign });

  sides.push({ type: 'back' });
  // 封底必须是最后一张叶子的背面（奇数下标）；否则在它前面补一页空白衬页
  if (sides.length % 2) sides.splice(sides.length - 1, 0, { type: 'blank' });

  var leafCount = sides.length / 2;

  /* ---------------- 页面 HTML ---------------- */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function photoPageHTML(side) {
    var p = side.photo;
    var tilt = ((side.n % 5) - 2) * 0.7; // 轻微歪斜，钉得随性一点
    return '' +
      '<div class="page-inner">' +
        '<figure class="alb-photo" style="--tilt:' + tilt.toFixed(1) + 'deg">' +
          '<i class="alb-tape" aria-hidden="true"></i>' +
          '<img src="' + esc(p.src) + '" alt="' + esc(p.title) + '" loading="lazy">' +
        '</figure>' +
        '<p class="alb-date">' + esc(p.date) + '</p>' +
        '<h2 class="alb-title">' + esc(p.title) + '</h2>' +
        '<p class="alb-caption">' + esc(p.caption) + '</p>' +
        '<p class="alb-pnum">' + side.n + ' / ' + side.total + '</p>' +
      '</div>';
  }

  function quotePageHTML(side) {
    return '' +
      '<div class="page-inner page-inner-quote">' +
        '<i class="alb-leaf-glyph" aria-hidden="true"></i>' +
        '<p class="alb-quote">' + esc(side.text) + '</p>' +
        '<p class="alb-quote-sign">' + esc(side.sign) + '</p>' +
      '</div>';
  }

  function coverHTML() {
    return '' +
      '<div class="page-inner page-inner-cover">' +
        '<div class="alb-cover-frame">' +
          '<p class="alb-cover-kicker">小落叶 · 电子纪念册</p>' +
          '<h1 class="alb-cover-title">我们的<br>纪念册</h1>' +
          '<i class="alb-cover-rule" aria-hidden="true"></i>' +
          '<p class="alb-cover-names">杨涵 <span class="heart">❤</span> 刘思雯</p>' +
          '<p class="alb-cover-date">2026.10.16 —— 至今</p>' +
        '</div>' +
        '<p class="alb-cover-hint">点击翻页 · 或按 → 键</p>' +
      '</div>';
  }

  function backHTML() {
    return '' +
      '<div class="page-inner page-inner-cover">' +
        '<div class="alb-cover-frame">' +
          '<i class="alb-leaf-glyph big" aria-hidden="true"></i>' +
          '<h1 class="alb-cover-title small">未完待续</h1>' +
          '<p class="alb-cover-date">我们的故事，还在继续。</p>' +
        '</div>' +
        '<p class="alb-cover-hint"><a class="alb-back-link" href="index.html">← 回到照片墙</a></p>' +
      '</div>';
  }

  function sideHTML(side) {
    if (!side || side.type === 'blank') return '';
    if (side.type === 'cover') return coverHTML();
    if (side.type === 'back') return backHTML();
    if (side.type === 'quote') return quotePageHTML(side);
    return photoPageHTML(side);
  }

  /* ---------------- 渲染叶子（每张叶子有正反两面） ---------------- */
  var book = $('#albumBook');
  if (!book) return;

  for (var k = 0; k < leafCount; k++) {
    var leaf = document.createElement('div');
    leaf.className = 'leaf';
    leaf.dataset.k = String(k);

    var s1 = sides[k * 2], s2 = sides[k * 2 + 1];

    var front = document.createElement('div');
    front.className = 'leaf-face leaf-front';
    front.innerHTML = '<div class="page page-front' + (s1 && s1.type === 'cover' ? ' page-cover' : '') + '">' +
      sideHTML(s1) + '</div>';

    var back = document.createElement('div');
    back.className = 'leaf-face leaf-back';
    back.innerHTML = '<div class="page page-back' + (s2 && s2.type === 'back' ? ' page-back-cover' : '') + '">' +
      sideHTML(s2) + '</div>';

    leaf.appendChild(front);
    leaf.appendChild(back);
    book.appendChild(leaf);
  }

  var leafEls = Array.prototype.slice.call(book.querySelectorAll('.leaf'));

  /* ---------------- 翻页逻辑 ---------------- */
  var current = 0; // 已经翻过去的叶子数
  var animating = 0;

  function applyState() {
    leafEls.forEach(function (leaf, k) {
      var flipped = k < current;
      leaf.classList.toggle('flipped', flipped);
      if (!leaf.dataset.animating) {
        leaf.style.zIndex = flipped ? String(k + 1) : String(leafCount - k);
      }
    });
    book.classList.toggle('opened', current > 0);
    book.classList.toggle('end', current >= leafCount);
    updateIndicator();
  }

  function updateIndicator() {
    var numEl = $('#pageNum');
    var totalEl = $('#pageTotal');
    var prevBtnEl = $('#prevPage');
    var nextBtnEl = $('#nextPage');
    if (prevBtnEl) prevBtnEl.disabled = current <= 0;
    if (nextBtnEl) nextBtnEl.disabled = current >= leafCount;
    if (!numEl) return;
    if (current === 0) {
      numEl.textContent = '封面';
    } else {
      var left = current * 2 - 1;
      var right = Math.min(current * 2, sides.length - 1);
      numEl.textContent = left === right ? ('第 ' + left + ' 页') : ('第 ' + left + '–' + right + ' 页');
    }
    if (totalEl) totalEl.textContent = String(sides.length - 1);
  }

  function turn(dir) {
    var target = current + dir;
    if (target < 0 || target > leafCount) return;
    var k = dir > 0 ? current : current - 1;
    var leaf = leafEls[k];
    if (!leaf) return;

    animating++;
    leaf.dataset.animating = '1';
    leaf.style.zIndex = '999';
    var done = function () {
      leaf.removeEventListener('transitionend', done);
      delete leaf.dataset.animating;
      leaf.style.zIndex = '';
      animating--;
      applyState();
    };
    leaf.addEventListener('transitionend', done);
    setTimeout(function () { if (leaf.dataset.animating) done(); }, 1200); // 兜底

    current = target;
    applyState();
    var hint = $('#albumHint');
    if (hint) hint.hidden = true;
  }

  /* ---------------- 交互 ---------------- */
  var prevBtn = $('#prevPage');
  var nextBtn = $('#nextPage');
  if (prevBtn) prevBtn.addEventListener('click', function () { turn(-1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { turn(1); });

  // 点击书页翻页：左半本往回翻，右半本往后翻（链接除外）
  book.addEventListener('click', function (e) {
    if (e.target.closest('a, button')) return;
    var box = book.getBoundingClientRect();
    turn(e.clientX - box.left < box.width / 2 ? -1 : 1);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
      e.preventDefault();
      turn(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      turn(-1);
    }
  });

  // 触屏滑动翻页
  var touchX = null;
  book.addEventListener('touchstart', function (e) {
    touchX = e.touches[0].clientX;
  }, { passive: true });
  book.addEventListener('touchend', function (e) {
    if (touchX == null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });

  /* ---------------- 飘落的落叶 ---------------- */
  (function initPetals() {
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
  })();

  applyState();
})();

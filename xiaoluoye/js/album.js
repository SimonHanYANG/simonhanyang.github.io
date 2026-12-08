/* ============================================================
   小落叶 · 纪念相册（album.html）—— 3D 时光空间
   ------------------------------------------------------------
   · ALBUM_EXTRA：相册里新增的 21~40 张照片（把照片换成你们
     自己的即可，格式与 data.js 的 photos 相同）
   · ALBUM_QUOTES：漂浮在 3D 空间里的情话卡片
   · 照片散布在一个 3D 空间里，滚动 / 拖动 / 滑动就能像飞行
     一样慢慢深入，靠近每一张照片；点照片看背后的故事
   · 底部是年份时间导航栏：每一年都是独立的一本相册，
     年份根据照片的 date 自动出现（写新的年份就会多一本）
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

/* 漂浮在 3D 空间里的情话卡片 */
window.ALBUM_QUOTES = [
  { text: '落叶归根，而我归你。', sign: '小落叶' },
  { text: '想把每一个有你的日子，都装订成册。', sign: '写在相册扉页' },
  { text: '世界很大，幸福很小，有你刚刚好。', sign: '写给你' },
  { text: '从前的日色变得慢，车、马、邮件都慢，一生只够爱一个人。', sign: '木心《从前慢》' },
  { text: '以后的每一页，都想和你一起写。', sign: '写在相册尾页' },
  { text: '我们的故事，未完待续。', sign: '杨涵 · 刘思雯' }
];

/* Downloads 里的真实照片：2026 年的日常（按拍摄日期排好）
   caption 留空 —— 以后想写故事，就在这里补上小字 */
window.ALBUM_REAL_2026 = [
  { src: 'photos/y2026-01.jpg', title: '10 月 12 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-02.jpg', title: '10 月 15 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-03.jpg', title: '10 月 18 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-04.jpg', title: '10 月 18 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-05.jpg', title: '10 月 26 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-06.jpg', title: '10 月 28 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-07.jpg', title: '10 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-08.jpg', title: '10 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-09.jpg', title: '10 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-10.jpg', title: '10 月 30 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-11.jpg', title: '10 月 30 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-12.jpg', title: '10 月 30 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-13.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-14.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-15.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-16.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-17.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-18.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-19.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-20.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-21.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-22.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-23.jpg', title: '10 月 31 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-24.jpg', title: '11 月 1 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-25.jpg', title: '11 月 1 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-26.jpg', title: '11 月 7 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-27.jpg', title: '11 月 7 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-28.jpg', title: '11 月 7 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-29.jpg', title: '11 月 7 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-30.jpg', title: '11 月 7 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-31.jpg', title: '11 月 16 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-32.jpg', title: '11 月 16 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-33.jpg', title: '11 月 16 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-34.jpg', title: '11 月 17 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-35.jpg', title: '11 月 18 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-36.jpg', title: '11 月 18 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-37.jpg', title: '11 月 20 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-38.jpg', title: '11 月 21 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-39.jpg', title: '11 月 22 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-40.jpg', title: '11 月 22 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-41.jpg', title: '11 月 22 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-42.jpg', title: '11 月 22 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-43.jpg', title: '11 月 25 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-44.jpg', title: '11 月 26 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-45.jpg', title: '11 月 27 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-46.jpg', title: '11 月 27 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-47.jpg', title: '11 月 27 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-48.jpg', title: '11 月 28 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-49.jpg', title: '11 月 28 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-50.jpg', title: '11 月 28 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-51.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-52.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-53.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-54.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-55.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-56.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-57.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-58.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-59.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-60.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-61.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-62.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-63.jpg', title: '11 月 29 日', date: '2026 · 秋', caption: '' },
  { src: 'photos/y2026-64.jpg', title: '12 月 2 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-65.jpg', title: '12 月 2 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-66.jpg', title: '12 月 2 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-67.jpg', title: '12 月 2 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-68.jpg', title: '12 月 2 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-69.jpg', title: '12 月 3 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-70.jpg', title: '12 月 3 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-71.jpg', title: '12 月 3 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-72.jpg', title: '12 月 4 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-73.jpg', title: '12 月 4 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-74.jpg', title: '12 月 4 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-75.jpg', title: '12 月 5 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-76.jpg', title: '12 月 5 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-77.jpg', title: '12 月 5 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-78.jpg', title: '12 月 6 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-79.jpg', title: '12 月 6 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-80.jpg', title: '12 月 6 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-81.jpg', title: '12 月 6 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-82.jpg', title: '12 月 7 日', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-83.jpg', title: '这一天', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-84.jpg', title: '这一天', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-85.jpg', title: '这一天', date: '2026 · 冬', caption: '' },
  { src: 'photos/y2026-86.jpg', title: '这一天', date: '2026 · 冬', caption: '' }
];

(function () {
  'use strict';

  var $ = function (sel) { return document.querySelector(sel); };
  var scene = $('#spaceScene');
  var world = $('#spaceWorld');
  if (!scene || !world) return;

  /* ---------------- 数据：按年份分册 ---------------- */
  var basePhotos = (window.SITE_DATA && window.SITE_DATA.photos) || [];
  var photos = basePhotos.concat(window.ALBUM_EXTRA || [], window.ALBUM_REAL_2026 || []);
  var quotes = window.ALBUM_QUOTES || [];

  function yearOf(p) {
    var m = /(\d{4})/.exec(p.date || '');
    return m ? parseInt(m[1], 10) : 0; // 0 = 没写年份（「以后的每一天」）
  }

  var views = [{ key: 'all', label: '全部', list: photos.slice() }];

  var years = [];
  photos.forEach(function (p) {
    var y = yearOf(p);
    if (y > 0 && years.indexOf(y) < 0) years.push(y);
  });
  years.sort();
  years.forEach(function (y) {
    views.push({
      key: 'y' + y,
      label: String(y),
      list: photos.filter(function (p) { return yearOf(p) === y; })
    });
  });
  var future = photos.filter(function (p) { return yearOf(p) === 0; });
  if (future.length) views.push({ key: 'future', label: '以后', list: future });

  /* ---------------- 空间布局参数 ---------------- */
  var P = 1200;          // 视角（与 css perspective 一致）
  var DEPTH = 15800;     // 空间总深度（按照片数量缩放）
  var MAX = DEPTH;

  // 固定种子的伪随机，保证每次打开布局一致（每本相册种子不同）
  var seed = 20261016;
  function rnd() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  }
  function reseed(key) {
    seed = 20261016;
    for (var i = 0; i < key.length; i++) seed = (seed + key.charCodeAt(i) * (i + 7)) % 4294967296;
  }

  /* ---------------- 生成漂浮的照片 / 卡片 ---------------- */
  var items = []; // { el, z, photo, fade }
  var curList = photos; // 当前这本相册的照片

  function makeItem(cls, z, xsf, ysf, w, tilt, inner) {
    var el = document.createElement('div');
    el.className = 'space-item ' + cls;
    el.style.width = w + 'px';
    el.innerHTML = inner;
    world.appendChild(el);
    var it = { el: el, z: z, xsf: xsf, ysf: ysf, tilt: tilt };
    items.push(it);
    place(it);
    return it;
  }

  function photoInner(p) {
    return '<figure class="space-photo">' +
      '<img src="' + esc(p.src) + '" alt="' + esc(p.title) + '" loading="lazy" draggable="false">' +
      '<figcaption><b>' + esc(p.title) + '</b><span>' + esc(p.date) + '</span></figcaption>' +
      '</figure>';
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ---------------- 建一本相册（一个 3D 空间） ---------------- */
  function buildSpace(view) {
    world.innerHTML = '';
    items = [];
    curList = view.list;
    reseed(view.key);

    var N = curList.length;
    DEPTH = Math.min(15800, Math.max(6200, N * 460)); // 照片少 → 隧道短一点
    MAX = DEPTH;

    // 主照片：沿深度均匀撒开，屏幕坐标用极坐标偏心分布（中间留出飞行通道）
    for (var i = 0; i < N; i++) {
      var z = 620 + (i + 0.5) / N * (DEPTH - 1650) + (rnd() - 0.5) * 320;
      var ang = rnd() * Math.PI * 2;
      var rad = 0.12 + rnd() * 0.82;
      var w = 168 + rnd() * 150;
      var it = makeItem('space-main', z,
        Math.cos(ang) * rad, Math.sin(ang) * rad * 0.86,
        w, (rnd() - 0.5) * 11, photoInner(curList[i]));
      it.photo = i;
    }

    // 回声照片：每张照片在更深处再出现（更小、更歪），
    // 并一直延伸到航线尽头之后，作为环绕四周的背景照片墙。
    // 照片很多时降低回声倍数，控制 3D 元素总数
    var echoRounds = N > 60 ? 1 : 2;
    for (var r = 0; r < echoRounds; r++) {
      for (var j = 0; j < N; j++) {
        var z2 = 900 + (j + 0.5) / N * (DEPTH + 2900) + (rnd() - 0.5) * 1100 + 380 + r * 240;
        if (z2 > DEPTH + 3900) z2 = DEPTH + 3900 - rnd() * 500;
        if (z2 < 700) z2 = 700 + rnd() * 300;
        var ang2 = rnd() * Math.PI * 2;
        var rad2 = 0.1 + rnd() * 0.88;
        var it2 = makeItem('space-echo', z2,
          Math.cos(ang2) * rad2, Math.sin(ang2) * rad2 * 0.9,
          96 + rnd() * 92, (rnd() - 0.5) * 16, photoInner(curList[j]));
        it2.photo = j;
      }
    }

    // 尘埃照片：更小的缩略图撒满整个空间，飞进去时四面八方都是照片
    var dustN = Math.min(2 * N, 160);
    for (var d = 0; d < dustN; d++) {
      var z3 = 750 + (d + 0.5) / dustN * (DEPTH + 2700) + (rnd() - 0.5) * 700;
      if (z3 > DEPTH + 3800) z3 = DEPTH + 3800 - rnd() * 400;
      if (z3 < 650) z3 = 650 + rnd() * 250;
      var ang3 = rnd() * Math.PI * 2;
      var rad3 = 0.08 + rnd() * 0.95;
      var it3 = makeItem('space-dust', z3,
        Math.cos(ang3) * rad3, Math.sin(ang3) * rad3 * 0.92,
        52 + rnd() * 62, (rnd() - 0.5) * 20,
        '<figure class="space-photo space-thumb">' +
        '<img src="' + esc(curList[d % N].src) + '" alt="" loading="lazy" draggable="false"></figure>');
      it3.photo = d % N;
    }

    // 情话卡片：深色小牌子，散在飞行途中
    for (var q = 0; q < quotes.length; q++) {
      var qz = 2100 + (q + 0.5) / quotes.length * (DEPTH - 3400);
      var qa = rnd() * Math.PI * 2;
      var qr = 0.16 + rnd() * 0.42;
      makeItem('space-quote', qz,
        Math.cos(qa) * qr, Math.sin(qa) * qr * 0.8,
        268 + rnd() * 70, (rnd() - 0.5) * 7,
        '<div class="quote-plate"><p>' + esc(quotes[q].text) + '</p><span>' + esc(quotes[q].sign) + '</span></div>');
    }

    // 尽头：未完待续
    var endText = (view.key === 'all' || view.key === 'future')
      ? '我们的故事，还在继续。'
      : view.label + ' 年的故事，还在继续。';
    makeItem('space-end', DEPTH + 620, 0, 0, 460, -1.2,
      '<div class="end-card"><i class="end-leaf"></i><h2>未完待续</h2>' +
      '<p>' + esc(endText) + '</p>' +
      '<a class="end-link" href="index.html">← 回到照片墙</a></div>');

    var totalEl = $('#photoTotal');
    if (totalEl) totalEl.textContent = String(N);
  }

  /* ---------------- 位置计算（响应式） ----------------
     照片撒在一条"时光隧道"里：远处的照片聚向中央成小照片云，
     靠近时放大、掠过屏幕两侧飞走 —— 就是视频里的穿梭感。
     横向用 sqrt 透视补偿：既铺满画面，又不会飞近时一下子甩出屏幕 */
  function place(it) {
    var vw = Math.max(document.documentElement.clientWidth, 320);
    var vh = Math.max(document.documentElement.clientHeight, 480);
    var k = Math.sqrt((P + it.z) / P);
    var x = it.xsf * vw * 0.42 * k;
    var y = it.ysf * vh * 0.46 * k;
    it.el.style.transform =
      'translate(-50%, -50%) translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,' +
      (-it.z).toFixed(1) + 'px) rotate(' + it.tilt.toFixed(2) + 'deg)';
  }

  function placeAll() { for (var i = 0; i < items.length; i++) place(items[i]); }

  /* ---------------- 飞行相机 ---------------- */
  var cur = 0, target = 0;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  function render() {
    cur += (target - cur) * (reduceMotion ? 1 : 0.075);
    if (Math.abs(target - cur) < 0.4) cur = target;

    // 轻微的蛇形航线，飞行感更强
    var prog = MAX > 0 ? cur / MAX : 0;
    var camX = Math.sin(prog * Math.PI * 2.2) * 150;
    var camY = Math.cos(prog * Math.PI * 1.7) * 95;
    world.style.transform = 'translate3d(' + (-camX).toFixed(1) + 'px,' + (-camY).toFixed(1) + 'px,' + cur.toFixed(1) + 'px)';

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var dist = it.z - cur;                 // 离相机的距离
      if (dist < -140) {                     // 已飞过身后
        if (it.el.style.visibility !== 'hidden') {
          it.el.style.visibility = 'hidden';
          it.el.style.opacity = '0';
        }
        continue;
      }
      var op = 1;
      if (dist > 4200) op = clamp(1 - (dist - 4200) / 26000, 0.3, 1); // 远处淡淡薄雾
      if (dist < 300) op *= clamp((dist + 160) / 460, 0, 1);          // 贴近相机时淡出
      if (it.el.style.visibility === 'hidden') it.el.style.visibility = '';
      it.el.style.opacity = op.toFixed(3);
    }

    // 进度条 / 计数
    var bar = $('#progressBar');
    if (bar) bar.style.width = clamp(prog * 100, 0, 100).toFixed(1) + '%';
    var passed = 0;
    for (var p = 0; p < items.length; p++) {
      if (items[p].photo != null && items[p].el.classList.contains('space-main') && items[p].z - cur < -140) passed++;
    }
    var cnt = $('#passedCount');
    if (cnt) cnt.textContent = String(passed);

    if (Math.abs(target - cur) > 0.4) requestAnimationFrame(render);
    else animating = false;
  }

  var animating = false;
  function kick() {
    if (!animating) { animating = true; requestAnimationFrame(render); }
  }

  function moveTo(v, instant) {
    target = clamp(v, 0, MAX);
    if (instant) cur = target;
    kick();
    hideHint();
  }
  function moveBy(d) { moveTo(target + d); }

  /* ---------------- 年份时间导航栏 ---------------- */
  var activeKey = 'all';

  function initYearNav() {
    var nav = $('#yearNav');
    if (!nav) return;
    views.forEach(function (v) {
      var b = document.createElement('button');
      b.className = 'year-btn' + (v.key === activeKey ? ' active' : '');
      b.dataset.view = v.key;
      b.innerHTML = '<i class="year-dot"></i><span>' + esc(v.label) + '</span>';
      b.addEventListener('click', function () { switchView(v.key); });
      nav.appendChild(b);
    });
  }

  function switchView(key) {
    if (key === activeKey) return;
    var view = null;
    views.forEach(function (v) { if (v.key === key) view = v; });
    if (!view) return;

    activeKey = key;
    closeDetail();

    var btns = document.querySelectorAll('#yearNav .year-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', btns[i].dataset.view === key);
    }

    world.style.opacity = '0';
    buildSpace(view);
    moveTo(0, true);
    requestAnimationFrame(function () { world.style.opacity = '1'; });
  }

  /* ---------------- 交互：滚轮 / 拖拽 / 滑动 / 按钮 / 键盘 ---------------- */
  function hideHint() {
    var h = $('#spaceHint');
    if (h && !h.dataset.used) { h.dataset.used = '1'; h.classList.add('used'); }
  }

  scene.addEventListener('wheel', function (e) {
    e.preventDefault();
    var d = e.deltaY * (e.deltaMode === 1 ? 22 : 1.1);
    moveBy(d);
  }, { passive: false });

  // 鼠标拖拽
  var dragging = false, lastY = 0, dragDist = 0;
  scene.addEventListener('mousedown', function (e) {
    dragging = true; lastY = e.clientY; dragDist = 0;
    scene.classList.add('dragging');
    e.preventDefault();
  });
  window.addEventListener('mousemove', function (e) {
    if (!dragging) return;
    var dy = e.clientY - lastY;
    lastY = e.clientY;
    dragDist += Math.abs(dy);
    moveBy(-dy * 3.2);
  });
  window.addEventListener('mouseup', function () {
    dragging = false;
    scene.classList.remove('dragging');
    setTimeout(function () { dragDist = 0; }, 60);
  });

  // 触屏滑动（单指）/ 双指捏合缩放
  var touchY = null, pinchDist = null;
  scene.addEventListener('touchstart', function (e) {
    if (e.touches.length === 1) {
      touchY = e.touches[0].clientY;
      dragDist = 0;
    } else if (e.touches.length === 2) {
      pinchDist = Math.abs(e.touches[0].clientY - e.touches[1].clientY);
    }
  }, { passive: true });
  scene.addEventListener('touchmove', function (e) {
    e.preventDefault();
    if (e.touches.length === 1 && touchY != null) {
      var dy = e.touches[0].clientY - touchY;
      touchY = e.touches[0].clientY;
      dragDist += Math.abs(dy);
      moveBy(-dy * 3.4);
    } else if (e.touches.length === 2 && pinchDist != null) {
      var d = Math.abs(e.touches[0].clientY - e.touches[1].clientY);
      moveBy((d - pinchDist) * 9);
      pinchDist = d;
    }
  }, { passive: false });
  scene.addEventListener('touchend', function () {
    touchY = null; pinchDist = null;
    setTimeout(function () { dragDist = 0; }, 60);
  });

  // 缩放按钮
  var zin = $('#zoomIn'), zout = $('#zoomOut');
  if (zin) zin.addEventListener('click', function () { moveBy(1500); });
  if (zout) zout.addEventListener('click', function () { moveBy(-1500); });

  // 键盘
  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'ArrowDown' || k === 'ArrowRight' || k === ' ' || k === 'PageDown') {
      e.preventDefault(); moveBy(1400);
    } else if (k === 'ArrowUp' || k === 'ArrowLeft' || k === 'PageUp') {
      e.preventDefault(); moveBy(-1400);
    } else if (k === 'Home') {
      e.preventDefault(); moveTo(0);
    } else if (k === 'End') {
      e.preventDefault(); moveTo(MAX);
    } else if (k === 'Escape') {
      closeDetail();
    }
  });

  /* ---------------- 点照片看故事 ---------------- */
  var detail = $('#spaceDetail');
  var detailIdx = -1;

  function openDetail(idx) {
    if (!detail || idx < 0 || idx >= curList.length) return;
    detailIdx = idx;
    var p = curList[idx];
    $('#detailImg').src = p.src;
    $('#detailImg').alt = p.title;
    $('#detailDate').textContent = p.date;
    $('#detailTitle').textContent = p.title;
    $('#detailCaption').textContent = p.caption;
    detail.hidden = false;
    detail.classList.add('open');
  }
  function closeDetail() {
    if (!detail || detail.hidden) return;
    detail.classList.remove('open');
    detail.hidden = true;
  }
  function stepDetail(d) {
    if (detailIdx < 0) return;
    openDetail((detailIdx + d + curList.length) % curList.length);
  }

  world.addEventListener('click', function (e) {
    if (dragDist > 7) return; // 拖拽不算点击
    var item = e.target.closest('.space-item');
    if (!item) return;
    var rec = items.filter(function (it) { return it.el === item; })[0];
    if (rec && rec.photo != null) openDetail(rec.photo);
    else if (item.classList.contains('space-end')) {
      var link = e.target.closest('a');
      if (link) return; // 链接自己跳
    }
  });

  var dClose = $('#detailClose');
  if (dClose) dClose.addEventListener('click', closeDetail);
  var dPrev = $('#detailPrev');
  if (dPrev) dPrev.addEventListener('click', function () { stepDetail(-1); });
  var dNext = $('#detailNext');
  if (dNext) dNext.addEventListener('click', function () { stepDetail(1); });
  if (detail) detail.addEventListener('click', function (e) {
    if (e.target === detail) closeDetail();
  });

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

  /* ---------------- 启动 ---------------- */
  var resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { placeAll(); kick(); }, 120);
  });

  buildSpace(views[0]);
  initYearNav();
  placeAll();
  kick();
})();

/* ==========================================================================
   main.js —— 逻辑层，一般不需要改
   所有文案/图片都来自 data.js
   ========================================================================== */
(function () {
  'use strict';

  var D = window.SITE || {};
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------------------------------------------------------------- 1. 文本绑定 */
  function bindText() {
    $$('[data-site]').forEach(function (el) {
      var key = el.getAttribute('data-site');
      var val = D[key];
      if (val === undefined || val === null) return;
      el.textContent = val;
    });
    // 首屏大标题需要逐字动画，单独处理
    var hero = $('.hero__title');
    if (hero) {
      var line = 0;
      $$('[data-split]', hero).forEach(function (el) {
        var key = el.getAttribute('data-site');
        var text = (D[key] || el.textContent || '').trim();
        el.textContent = '';
        el.style.setProperty('--d', (line * 240) + 'ms');
        text.split('').forEach(function (c, i) {
          if (c === ' ') {
            el.appendChild(document.createTextNode('\u00A0'));
            return;
          }
          var span = document.createElement('span');
          span.className = 'ch';
          span.textContent = c;
          span.style.setProperty('--i', i);
          el.appendChild(span);
        });
        line++;
      });
    }
  }

  /* ---------------------------------------------------------------- 2. 作品列表 */
  function renderWorks() {
    var list = $('#wlist');
    if (!list || !Array.isArray(D.works)) return;

    var frag = document.createDocumentFragment();

    D.works.forEach(function (w, i) {
      var li = document.createElement('li');
      li.className = 'witem';
      li.setAttribute('data-reveal', '');
      li.style.setProperty('--rd', (i % 2) * 90 + 'ms');

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'witem__btn';
      btn.setAttribute('data-i', i);
      btn.setAttribute('aria-label', '查看作品：' + w.title);

      var head = document.createElement('div');
      head.className = 'witem__head';

      var idx = document.createElement('span');
      idx.className = 'witem__idx';
      idx.textContent = w.idx || String(i + 1).padStart(2, '0');

      var title = document.createElement('span');
      title.className = 'witem__title';
      title.textContent = w.title || '';

      var kicker = document.createElement('span');
      kicker.className = 'witem__kicker';
      kicker.textContent = w.kicker || '';

      head.appendChild(idx);
      head.appendChild(title);
      head.appendChild(kicker);

      var frame = document.createElement('div');
      frame.className = 'witem__frame';

      var img = document.createElement('img');
      img.src = w.img || '';
      img.alt = w.title || '';
      img.loading = i === 0 ? 'eager' : 'lazy';
      img.decoding = 'async';
      img.width = 1536;
      img.height = 1024;
      frame.appendChild(img);

      var tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = 'VIEW';
      frame.appendChild(tag);

      var desc = document.createElement('p');
      desc.className = 'witem__desc';
      desc.textContent = w.desc || '';
      frame.appendChild(desc);

      btn.appendChild(head);
      btn.appendChild(frame);
      li.appendChild(btn);
      frag.appendChild(li);
    });

    list.innerHTML = '';
    list.appendChild(frag);

    list.addEventListener('click', function (e) {
      var btn = e.target.closest('.witem__btn');
      if (!btn) return;
      openSheet(parseInt(btn.getAttribute('data-i'), 10));
    });
  }

  /* ---------------------------------------------------------------- 3. 关于 / 联系 */
  function renderMeta() {
    var stats = $('#stats');
    if (stats && Array.isArray(D.stats)) {
      stats.innerHTML = '';
      D.stats.forEach(function (s) {
        var div = document.createElement('div');
        var dt = document.createElement('dt');
        dt.textContent = s.n;
        var dd = document.createElement('dd');
        dd.textContent = s.label;
        div.appendChild(dt);
        div.appendChild(dd);
        stats.appendChild(div);
      });
    }

    var skills = $('#skills');
    if (skills && Array.isArray(D.skills)) {
      skills.innerHTML = '';
      D.skills.forEach(function (s) {
        var li = document.createElement('li');
        li.textContent = s;
        skills.appendChild(li);
      });
    }

    var socials = $('#socials');
    if (socials && Array.isArray(D.socials)) {
      socials.innerHTML = '';
      D.socials.forEach(function (s) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = s.href || '#';
        a.textContent = s.label;
        a.target = '_blank';
        a.rel = 'noopener';
        li.appendChild(a);
        socials.appendChild(li);
      });
    }

    var mail = $('#mailLink');
    if (mail && D.email) {
      mail.href = 'mailto:' + D.email;
    }

    var navMail = $('#navMail');
    if (navMail && D.email) {
      navMail.href = 'mailto:' + D.email;
    }
  }

  /* ---------------------------------------------------------------- 4. 详情浮层 */
  var sheet = $('#sheet');
  var lastFocus = null;

  function openSheet(i) {
    var w = D.works && D.works[i];
    if (!w || !sheet) return;

    lastFocus = document.activeElement;

    $('#sheetIdx').textContent = (w.idx || '') + ' / ' + String(D.works.length).padStart(2, '0');
    $('#sheetKicker').textContent = w.kicker || '';
    $('#sheetTitle').textContent = w.title || '';
    $('#sheetDesc').textContent = w.desc || '';

    var img = $('#sheetImg');
    img.src = w.img || '';
    img.alt = w.title || '';

    var meta = $('#sheetMeta');
    meta.innerHTML = '';
    if (w.meta && typeof w.meta === 'object') {
      Object.keys(w.meta).forEach(function (k) {
        var row = document.createElement('div');
        var dt = document.createElement('dt');
        dt.textContent = k;
        var dd = document.createElement('dd');
        dd.textContent = w.meta[k];
        row.appendChild(dt);
        row.appendChild(dd);
        meta.appendChild(row);
      });
    }

    var link = $('#sheetLink');
    if (w.link) {
      link.href = w.link;
      link.hidden = false;
    } else {
      link.hidden = true;
      link.removeAttribute('href');
    }

    sheet.showModal();
    sheet.scrollTop = 0;
    document.body.classList.add('is-locked');
  }

  function closeSheet() {
    if (!sheet || !sheet.open) return;
    sheet.close();
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (sheet) {
    $('#sheetClose').addEventListener('click', closeSheet);
    sheet.addEventListener('click', function (e) {
      if (e.target === sheet) closeSheet();   // 点背景关闭
    });
    sheet.addEventListener('cancel', function (e) {
      e.preventDefault();
      closeSheet();
    });
  }

  /* ---------------------------------------------------------------- 5. 开场加载 */
  function runLoader() {
    var loader = $('#loader');
    var bar = $('.loader__bar i');
    var num = $('.loader__num');
    var hero = $('.hero');

    if (!loader) { document.body.classList.remove('is-loading'); return; }

    if (reduce) {
      loader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      hero && hero.classList.add('is-in');
      document.documentElement.classList.remove('no-js');
      jumpToHash();
      return;
    }

    var p = 0;
    var timer = setInterval(function () {
      p += Math.random() * 16 + 6;
      if (p > 100) p = 100;
      bar.style.width = p + '%';
      num.textContent = String(Math.floor(p)).padStart(3, '0');
      if (p >= 100) {
        clearInterval(timer);
        setTimeout(function () {
          loader.classList.add('is-done');
          document.body.classList.remove('is-loading');
          hero && hero.classList.add('is-in');
          document.documentElement.classList.remove('no-js');
          jumpToHash();
          // 只淡出、不移除：CSS 里靠 .is-done 保持淡出后的状态，避免闪烁
        }, 260);
      }
    }, 110);
  }

  /* ---------------------------------------------------------------- 6. 滚动进度 + 导航 */
  function initScroll() {
    var nav = $('#nav');
    var bar = $('#progressBar');
    var lastY = window.scrollY;
    var ticking = false;

    function update() {
      var y = window.scrollY;
      var h = document.documentElement.scrollHeight - window.innerHeight;

      if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';

      if (nav) {
        nav.classList.toggle('is-tight', y > 40);
        if (y > 220 && y > lastY) nav.classList.add('is-hidden');
        else nav.classList.remove('is-hidden');
      }
      lastY = y;
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });

    update();
  }

  /* ---------------------------------------------------------------- 7. 进场揭示 */
  function initReveal() {
    var items = $$('[data-reveal]');
    if (!items.length) return;

    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });

    items.forEach(function (el) { io.observe(el); });

    // 兜底：万一 IO 没触发（旧浏览器 / 打印 / 异常），3 秒后全部显示
    setTimeout(function () {
      items.forEach(function (el) {
        if (!el.classList.contains('is-in')) el.classList.add('is-in');
      });
    }, 3000);
  }

  /* ---------------------------------------------------------------- 8. 自定义光标 */
  function initCursor() {
    if (!finePointer || reduce) return;

    var cur = $('.cursor');
    if (!cur) return;

    var ring = $('.cursor__ring', cur);
    var dot = $('.cursor__dot', cur);
    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var rx = tx, ry = ty;
    var shown = false;

    window.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      dot.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,0)';
      if (!shown) {           // 首次移动前不显示，避免光标停屏幕中央
        shown = true;
        rx = tx; ry = ty;
        document.body.classList.add('has-cursor');
      }
    }, { passive: true });

    (function loop() {
      rx += (tx - rx) * 0.16;
      ry += (ty - ry) * 0.16;
      ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
      requestAnimationFrame(loop);
    })();

    document.addEventListener('mouseover', function (e) {
      var t = e.target;
      if (t.closest && t.closest('.witem__btn')) {
        document.body.classList.add('cursor-view');
      } else {
        document.body.classList.remove('cursor-view');
      }
      if (t.closest && t.closest('a, button, .skills li')) {
        document.body.classList.add('cursor-link');
      } else {
        document.body.classList.remove('cursor-link');
      }
    });
  }

  /* ---------------------------------------------------------------- 9. 移动端菜单 */
  function initMenu() {
    var btn = $('#menuBtn');
    var menu = $('#mobileMenu');
    if (!btn || !menu) return;

    function set(open) {
      btn.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('is-locked', open);
    }

    btn.addEventListener('click', function () {
      set(btn.getAttribute('aria-expanded') !== 'true');
    });

    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { set(false); });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') set(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900 && btn.getAttribute('aria-expanded') === 'true') set(false);
    });
  }

  /* ---------------------------------------------------------------- 10. 跑马灯 */
  function initMarquee() {
    var track = $('.marquee__track');
    if (!track) return;
    var words = D.marquee || ['3D', 'MOTION', 'INSTALLATION', 'REALTIME', 'GENERATIVE'];
    var html = '';
    for (var r = 0; r < 2; r++) {
      words.forEach(function (w) {
        html += '<span>' + w + '</span><i>✳</i>';
      });
    }
    track.innerHTML = html;
  }

  /* ---------------------------------------------------------------- 11. 平滑锚点 */
  function initAnchors() {
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (!id || id === '#') return;
        var t = document.querySelector(id);
        if (!t) return;
        e.preventDefault();
        t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        history.replaceState(null, '', id);
      });
    });
  }

  /* 开场遮罩解锁后，如果 URL 带了 #锚点，再补一次跳转 */
  function jumpToHash() {
    var id = window.location.hash;
    if (!id || id.length < 2) return;
    var t = document.querySelector(id);
    if (!t) return;
    // 等一帧，确保 is-loading 的 overflow:hidden 已经解除
    requestAnimationFrame(function () {
      t.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
  }

  /* ---------------------------------------------------------------- 启动 */
  function init() {
    bindText();
    renderWorks();
    renderMeta();
    initMarquee();
    initReveal();
    initScroll();
    initCursor();
    initMenu();
    initAnchors();
    runLoader();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

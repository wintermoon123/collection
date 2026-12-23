/* 全站共享：作品下拉栏目交互
   - 桌面（支持 hover）：指针移入展开、移出收起
   - 触屏 / 键盘：点击（或 Enter / Space）箭头按钮切换
   - 点击外部、焦点离开、Esc 收起
   与语言 / 主题脚本彼此独立，可安全共存。 */
(function () {
  'use strict';

  var items = Array.prototype.slice.call(document.querySelectorAll('.nav-has-menu'));
  if (!items.length) return;

  var canHover = !!(window.matchMedia && window.matchMedia('(hover: hover)').matches);

  function caretOf(item) { return item.querySelector('.nav-caret'); }

  function setOpen(item, open) {
    item.classList.toggle('open', open);
    var caret = caretOf(item);
    if (caret) caret.setAttribute('aria-expanded', String(open));
  }

  function closeAll(except) {
    items.forEach(function (it) {
      if (it !== except) setOpen(it, false);
    });
  }

  items.forEach(function (item) {
    var caret = caretOf(item);
    if (!caret) return;

    if (canHover) {
      item.addEventListener('pointerenter', function () {
        closeAll(item);
        setOpen(item, true);
      });
      item.addEventListener('pointerleave', function () {
        if (item.contains(document.activeElement)) return;
        setOpen(item, false);
      });
    }

    caret.addEventListener('click', function (e) {
      e.stopPropagation();
      var next = !item.classList.contains('open');
      closeAll(item);
      setOpen(item, next);
    });

    item.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { closeAll(null); });
    });

    item.addEventListener('focusout', function (e) {
      if (item.contains(e.relatedTarget)) return;
      setOpen(item, false);
    });
  });

  document.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest || !e.target.closest('.nav-has-menu')) closeAll(null);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var active = document.activeElement;
    var owner = active && active.closest ? active.closest('.nav-has-menu') : null;
    closeAll(null);
    if (owner) {
      var caret = caretOf(owner);
      if (caret) caret.focus();
    }
  });
})();

/* 作品栏目新增项同步注入（全站 10 页共用本脚本，幂等）
   用于无批量文件推送通道时同步新作品；页面 HTML 若已硬编码该链接则自动跳过。 */
(function () {
  'use strict';
  var URL = 'https://annual-plan-studio.app.workbuddy.host/?sharecode=57YJ4PLWQH';
  var NAME = '新年计划生成器';
  var DESC = '先复盘过去一年、校准真实产能，再把愿景拆成可执行的极小微动作，经双检验后生成新年计划卡与陪跑提示词。';

  var menu = document.querySelector('.nav-menu');
  if (menu && !menu.querySelector('a[href="' + URL + '"]')) {
    var group = menu.querySelector('.nav-menu-group');
    if (group) {
      var a = document.createElement('a');
      a.href = URL;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = NAME;
      group.appendChild(a);
    }
  }

  var appGroup = document.querySelector('.works-group.app');
  if (appGroup && !appGroup.querySelector('a[href="' + URL + '"]')) {
    var item = document.createElement('article');
    item.className = 'work-item';
    var h4 = document.createElement('h4');
    h4.textContent = NAME;
    var p = document.createElement('p');
    p.textContent = DESC;
    var link = document.createElement('a');
    link.className = 'work-link';
    link.href = URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', '查看 新年计划生成器（在新窗口打开）');
    link.innerHTML = '查看作品 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
    item.appendChild(h4);
    item.appendChild(p);
    item.appendChild(link);
    appGroup.appendChild(item);
    var count = appGroup.querySelector('.works-group-count');
    if (count) count.textContent = '5 个';
  }
})();

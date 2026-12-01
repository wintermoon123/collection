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

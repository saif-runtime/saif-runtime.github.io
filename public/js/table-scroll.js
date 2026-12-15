// Makes docs tables scroll sideways on narrow screens, with an inner edge shadow on the
// side where more content is hidden. Wraps each table in .table-wrap > .table-scroll.
(function () {
  document.querySelectorAll('.sl-markdown-content table').forEach(function (table) {
    var wrap = document.createElement('div');
    var scroll = document.createElement('div');
    wrap.className = 'table-wrap';
    scroll.className = 'table-scroll';
    table.parentNode.insertBefore(wrap, table);
    wrap.appendChild(scroll);
    scroll.appendChild(table);

    var update = function () {
      var max = scroll.scrollWidth - scroll.clientWidth;
      wrap.classList.toggle('can-scroll-left', scroll.scrollLeft > 1);
      wrap.classList.toggle('can-scroll-right', scroll.scrollLeft < max - 1);
    };
    scroll.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    if (window.ResizeObserver) new ResizeObserver(update).observe(scroll);
    update();
  });
})();

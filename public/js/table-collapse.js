// Collapses sub-rows (first cell starting with "↳") under their parent mod, with a toggle button.
(function () {
  document.querySelectorAll('.sl-markdown-content table').forEach(function (table) {
    var groups = [];
    table.querySelectorAll('tbody tr').forEach(function (tr) {
      if (tr.cells[0].textContent.trim().indexOf('↳') === 0 && groups.length) {
        groups[groups.length - 1].children.push(tr);
      } else {
        groups.push({ parent: tr, children: [] });
      }
    });
    groups.forEach(function (g) {
      if (!g.children.length) return;
      var n = g.children.length;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'row-toggle';
      btn.setAttribute('aria-expanded', 'false');
      var set = function (open) {
        g.children.forEach(function (tr) { tr.hidden = !open; });
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'Hide ' + n : 'Show ' + n + ' more';
        window.dispatchEvent(new Event('resize')); // refresh scroll shadows
      };
      btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
      g.parent.cells[0].appendChild(btn);
      set(false);
    });
  });
})();

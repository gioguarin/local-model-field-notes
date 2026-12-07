// Theme toggle + tiny table enhancements. Everything degrades without JS.
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem('spark-theme'); } catch (e) {}
  if (saved === 'dark') root.setAttribute('data-theme', 'dark');

  function label(btn) {
    var dark = root.getAttribute('data-theme') === 'dark';
    btn.textContent = dark ? 'Light' : 'Dark';
    btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('[data-theme-toggle]');
    if (btn) {
      label(btn);
      btn.addEventListener('click', function () {
        var dark = root.getAttribute('data-theme') === 'dark';
        if (dark) root.removeAttribute('data-theme');
        else root.setAttribute('data-theme', 'dark');
        try { localStorage.setItem('spark-theme', dark ? 'light' : 'dark'); } catch (e) {}
        label(btn);
      });
    }

    document.querySelectorAll('table[data-sortable]').forEach(function (table) {
      var tbody = table.tBodies[0];
      if (!tbody) return;
      var ths = table.querySelectorAll('thead th');
      ths.forEach(function (th, idx) {
        if (th.dataset.nosort !== undefined) return;
        th.style.cursor = 'pointer';
        th.setAttribute('role', 'button');
        th.setAttribute('tabindex', '0');
        th.setAttribute('aria-sort', 'none');
        function sort() {
          var rows = Array.prototype.slice.call(tbody.rows);
          var numeric = th.dataset.type === 'num';
          var dir = th.getAttribute('aria-sort') === 'ascending' ? -1 : 1;
          rows.sort(function (a, b) {
            var av = a.cells[idx] ? a.cells[idx].textContent.trim() : '';
            var bv = b.cells[idx] ? b.cells[idx].textContent.trim() : '';
            if (numeric) { av = parseFloat(av.replace(/[^0-9.-]/g, '')) || 0; bv = parseFloat(bv.replace(/[^0-9.-]/g, '')) || 0; }
            return av === bv ? 0 : (av > bv ? dir : -dir);
          });
          rows.forEach(function (r) { tbody.appendChild(r); });
          ths.forEach(function (h) { h.setAttribute('aria-sort', 'none'); });
          th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
        }
        th.addEventListener('click', sort);
        th.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sort(); }
        });
      });
    });
  });
})();

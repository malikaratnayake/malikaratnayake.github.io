/* Publications page: free-text search + type/status filters.
   Progressive enhancement: without JavaScript the filter controls stay hidden
   and the full list is shown. */
(function () {
  var controls = document.getElementById('pub-filters');
  if (!controls) return;
  controls.hidden = false;

  var search = document.getElementById('pub-search');
  var count = document.getElementById('pub-count');
  var none = document.getElementById('pub-none');
  var items = Array.prototype.slice.call(document.querySelectorAll('.pub[data-text]'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.pub-year'));
  var state = { type: 'all', status: 'all', q: '' };

  function apply() {
    var terms = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    var shown = 0;
    items.forEach(function (el) {
      var ok = (state.type === 'all' || el.dataset.type === state.type) &&
               (state.status === 'all' || el.dataset.status === state.status) &&
               terms.every(function (t) { return el.dataset.text.indexOf(t) !== -1; });
      el.hidden = !ok;
      if (ok) shown++;
    });
    groups.forEach(function (g) {
      g.hidden = !g.querySelector('.pub:not([hidden])');
    });
    none.hidden = shown !== 0;
    count.textContent = shown === items.length
      ? 'Showing all ' + items.length + ' publications'
      : 'Showing ' + shown + ' of ' + items.length + ' publications';
  }

  search.addEventListener('input', function () { state.q = search.value; apply(); });

  controls.addEventListener('click', function (e) {
    var btn = e.target.closest('.filter-btn');
    if (!btn) return;
    var key = btn.dataset.filter;
    state[key] = btn.dataset.value;
    controls.querySelectorAll('.filter-btn[data-filter="' + key + '"]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === btn));
    });
    apply();
  });

  apply();
})();

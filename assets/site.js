(function () {
  // phone and tablet menu
  var btn = document.querySelector('.pw-menu');
  var nav = document.getElementById('pw-mnav');
  if (btn && nav) {
    var setOpen = function (open) {
      nav.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    btn.addEventListener('click', function () { setOpen(nav.hidden); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !nav.hidden) { setOpen(false); btn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!nav.hidden && !nav.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    });
  }

  // gallery albums
  var tabs = [].slice.call(document.querySelectorAll('.pw-tab[role="tab"]'));
  var S = window.PW_TAB_STYLES;
  if (tabs.length && S) {
    var pick = function (i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        t.setAttribute('style', on ? S.on : S.off);
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tabs[i].focus();
      var row = tabs[i].parentElement;
      if (row && row.scrollWidth > row.clientWidth) row.scrollTo({ left: tabs[i].offsetLeft - row.offsetLeft - 24, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pick(i); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') n = 0;
        else if (e.key === 'End') n = tabs.length - 1;
        if (n !== null) { e.preventDefault(); pick(n, true); }
      });
    });
  }

  // a link such as booking.html?type=workshop picks the type of event
  var typeSel = document.getElementById('bk-type');
  var want = new URLSearchParams(location.search).get('type');
  if (typeSel && want) {
    var map = { birthday: "Children's Birthday Party", adult: 'Adult Paint Party', private: 'Private Art Class', group: 'Group Art Classes', camp: 'Summer Camp', workshop: 'Workshop', corporate: 'Corporate or Team Event' };
    if (map[want]) typeSel.value = map[want];
  }

  // forms are not connected on the preview
  [].forEach.call(document.querySelectorAll('form[data-preview-form]'), function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = f.querySelector('.pw-form-note');
      if (!note) {
        note = document.createElement('p');
        note.className = 'pw-form-note';
        note.setAttribute('role', 'status');
        f.appendChild(note);
      }
      note.innerHTML = 'Thanks! This is a preview of the new website, so this form isn\u2019t connected yet. For now, please email <a href="mailto:partywithlauraw@gmail.com">partywithlauraw@gmail.com</a>.';
    });
  });
})();

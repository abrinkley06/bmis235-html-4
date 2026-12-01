(function () {
  var D = window.AstrosData;
  var form = document.getElementById('matchForm');
  var size = document.getElementById('size');
  var sizeOut = document.getElementById('sizeOut');
  var err = document.getElementById('formError');
  var resultsSec = document.getElementById('results');
  var list = document.getElementById('resultList');
  var summary = document.getElementById('summary');

  size.addEventListener('input', function () { sizeOut.textContent = size.value; });

  document.getElementById('resetBtn').addEventListener('click', function () {
    setTimeout(function () { sizeOut.textContent = size.value; }, 0);
    resultsSec.hidden = true;
    err.hidden = true;
    if (window.speechSynthesis) window.speechSynthesis.cancel();
  });

  function leaf(d) {
    return '<span class="leaf"><span class="m"><span>' + d[0] + '</span><b>' + d[1] + '</b></span><span class="w">' + d[2] + '</span></span>';
  }

  function render(p, n) {
    var top = D.rank(p).slice(0, 5);
    summary.textContent = D.SEGMENTS[p.segment].label + ', ' + D.AGES[p.age].toLowerCase() + ', about ' + n + ' people. Goal: ' +
      D.GOALS[p.goal].toLowerCase() + '. Timing: ' + D.SEASONS[p.season].toLowerCase() + '.';

    list.innerHTML = top.map(function (r, i) {
      var parts = r.parts;
      var why = D.reasons(r, p).map(function (t, k) {
        var miss = /^Weak|^Outside/.test(t);
        return '<li' + (miss ? ' class="miss"' : '') + '>' + t + '</li>';
      }).join('');
      var pitch = D.pitchFor(r.night, p);
      return '<li class="result">' +
        '<div class="rank"><small>Pick</small><b>' + (i + 1) + '</b></div>' +
        '<div class="result-main">' +
          '<div class="dates">' + r.night.dates.map(leaf).join('') + '</div>' +
          '<h3>' + r.night.name + '</h3>' +
          '<div class="match">' +
            '<div class="pct">' + r.pct + '% match <span style="font-weight:600;font-size:17px;color:var(--muted)">(' + r.total + ' of ' + D.MAX + ' points)</span></div>' +
            '<div class="bar" role="img" aria-label="Score breakdown: group type ' + parts.type + ', age ' + parts.age + ', goal ' + parts.goal + ', timing ' + parts.timing + ' points">' +
              '<div class="c-type" data-w="' + (parts.type / D.MAX * 100) + '"></div>' +
              '<div class="c-age" data-w="' + (parts.age / D.MAX * 100) + '"></div>' +
              '<div class="c-goal" data-w="' + (parts.goal / D.MAX * 100) + '"></div>' +
              '<div class="c-timing" data-w="' + (parts.timing / D.MAX * 100) + '"></div>' +
            '</div>' +
            '<div class="bar-key">' +
              '<span><i class="c-type"></i>Group type ' + parts.type + '</span>' +
              '<span><i class="c-age"></i>Age ' + parts.age + '</span>' +
              '<span><i class="c-goal"></i>Goal ' + parts.goal + '</span>' +
              '<span><i class="c-timing"></i>Timing ' + parts.timing + '</span>' +
            '</div>' +
          '</div>' +
          '<ul class="chips">' + why + '</ul>' +
          '<div class="pitch">' +
            '<h4>How to pitch it</h4>' +
            '<p>' + pitch + '</p>' +
            '<p class="tip">' + D.sizeTip(n) + '</p>' +
            '<button type="button" class="btn ghost small listen" data-text="' + pitch.replace(/"/g, '&quot;') + '">Hear the pitch</button>' +
          '</div>' +
        '</div>' +
      '</li>';
    }).join('');

    resultsSec.hidden = false;

    // animate the score bars in
    var bars = list.querySelectorAll('.bar > div');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        for (var i = 0; i < bars.length; i++) bars[i].style.width = bars[i].getAttribute('data-w') + '%';
      });
    });

    var heading = document.getElementById('res-h');
    heading.setAttribute('tabindex', '-1');
    heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
    heading.focus({ preventScroll: true });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var p = {
      segment: form.segment.value,
      age: form.age.value,
      goal: form.goal.value,
      season: form.season.value
    };
    if (!p.segment) { err.hidden = false; form.segment.focus(); return; }
    err.hidden = true;
    render(p, parseInt(form.size.value, 10));
  });

  // listening: read the pitch aloud
  list.addEventListener('click', function (e) {
    var btn = e.target.closest('.listen');
    if (!btn) return;
    if (!window.speechSynthesis) { btn.textContent = 'Audio not supported here'; return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(btn.getAttribute('data-text'));
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  });
})();

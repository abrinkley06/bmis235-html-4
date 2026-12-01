(function () {
  var D = window.AstrosData;

  function byId(id) { return D.NIGHTS.filter(function (n) { return n.id === id; })[0]; }

  // Made-up group stories. The right answer is computed with the same scoring as the match-up tool.
  var QUESTIONS = [
    { story: 'Ms. Rivera teaches fourth grade. Her class and their chaperones, about 45 people, want an end-of-year reward outing in May.',
      p: { segment: 'schools', age: 'kids', goal: 'reward', season: 'spring' }, size: 45,
      options: ['carebears', 'faith', 'opening'] },
    { story: 'A 12U baseball team and their families, about 60 people, want to celebrate the end of the season in July.',
      p: { segment: 'youth', age: 'mixed', goal: 'reward', season: 'summer' }, size: 60,
      options: ['kidsday', 'marvel', 'princess'] },
    { story: 'A church youth ministry, adults and kids together, about 80 people, wants a fellowship night in late April.',
      p: { segment: 'churches', age: 'mixed', goal: 'bond', season: 'spring' }, size: 80,
      options: ['faith', 'hispanic', 'autism'] },
    { story: 'An animal shelter wants to fundraise and spread the word with volunteers and supporters of all ages, about 50 people, in late summer.',
      p: { segment: 'nonprofits', age: 'mixed', goal: 'fundraise', season: 'summer' }, size: 50,
      options: ['dogday', 'pride', 'fanapp'] },
    { story: 'A local autism support group, about 30 families of all ages, wants to celebrate its community and raise awareness this spring.',
      p: { segment: 'nonprofits', age: 'mixed', goal: 'cause', season: 'spring' }, size: 30,
      options: ['autism', 'jackie', 'princess'] },
    { story: 'A high school cultural club, about 35 teens, wants a heritage celebration in September.',
      p: { segment: 'schools', age: 'teens', goal: 'cause', season: 'fall' }, size: 35,
      options: ['hispanic', 'naruto', 'responder'] }
  ];

  var qi = 0, score = 0, answered = false;

  var el = function (id) { return document.getElementById(id); };
  var quiz = el('quiz'), done = el('done'), options = el('options'), feedback = el('feedback');
  var nextBtn = el('nextBtn'), checkBtn = el('checkBtn'), pickErr = el('pickErr');

  function leafText(n) { return D.dateText(n); }

  function renderDots() {
    var h = '';
    for (var i = 0; i < QUESTIONS.length; i++) h += '<i class="' + (i < qi ? 'done' : i === qi ? 'on' : '') + '"></i>';
    el('dots').innerHTML = h;
  }

  function show() {
    var q = QUESTIONS[qi];
    answered = false;
    el('stepLabel').textContent = 'Question ' + (qi + 1);
    el('progText').textContent = (qi + 1) + ' of ' + QUESTIONS.length;
    renderDots();
    el('story').textContent = q.story;
    el('profile').innerHTML = [
      D.SEGMENTS[q.p.segment].label, D.AGES[q.p.age], 'Goal: ' + D.GOALS[q.p.goal], D.SEASONS[q.p.season]
    ].map(function (t) { return '<li>' + t + '</li>'; }).join('');
    options.innerHTML = '<legend>Choose one theme night</legend>' + q.options.map(function (id, i) {
      var n = byId(id);
      return '<label class="opt" data-id="' + id + '"><input type="radio" name="pick" value="' + id + '">' +
        '<span class="t">' + n.name + '</span><span class="d">' + leafText(n) + '</span></label>';
    }).join('');
    feedback.hidden = true; feedback.innerHTML = '';
    nextBtn.hidden = true; checkBtn.hidden = false; pickErr.hidden = true;
    quiz.hidden = false; done.hidden = true;
  }

  el('qForm').addEventListener('submit', function (e) {
    e.preventDefault();
    if (answered) return;
    var chosen = el('qForm').querySelector('input[name=pick]:checked');
    if (!chosen) { pickErr.hidden = false; return; }
    pickErr.hidden = true;
    answered = true;

    var q = QUESTIONS[qi];
    var results = q.options.map(function (id) { return D.score(byId(id), q.p); });
    var best = results.slice().sort(function (a, b) { return b.total - a.total; })[0];
    var correct = chosen.value === best.night.id;
    if (correct) score++;

    var labels = options.querySelectorAll('.opt');
    for (var i = 0; i < labels.length; i++) {
      var id = labels[i].getAttribute('data-id');
      labels[i].querySelector('input').disabled = true;
      if (id === best.night.id) { labels[i].classList.add('right'); labels[i].insertAdjacentHTML('beforeend', '<span class="badge">Best fit</span>'); }
      else if (id === chosen.value) { labels[i].classList.add('wrong'); labels[i].insertAdjacentHTML('beforeend', '<span class="badge">Your pick</span>'); }
    }

    var why = D.reasons(best, q.p).join('. ') + '.';
    var rows = results.map(function (r) {
      return '<div class="row' + (r === best ? ' best' : '') + '"><span>' + r.night.name + '</span>' +
        '<div class="track"><div style="width:' + r.pct + '%"></div></div><span>' + r.pct + '%</span></div>';
    }).join('');

    feedback.innerHTML =
      '<h3>' + (correct ? 'Nice work.' : 'Not quite.') + '</h3>' +
      '<p>The best fit is <strong>' + best.night.name + '</strong> at ' + best.pct + '%. ' + why + '</p>' +
      '<div class="mini" role="img" aria-label="Match scores for each option">' + rows + '</div>';
    feedback.hidden = false;
    checkBtn.hidden = true;
    nextBtn.textContent = qi === QUESTIONS.length - 1 ? 'See my score' : 'Next question';
    nextBtn.hidden = false;
    nextBtn.focus();
  });

  nextBtn.addEventListener('click', function () {
    qi++;
    if (qi >= QUESTIONS.length) {
      quiz.hidden = true; done.hidden = false;
      el('finalScore').textContent = score + ' / ' + QUESTIONS.length;
      el('finalMsg').textContent = score === QUESTIONS.length
        ? 'Perfect. You can match each group type to its best night.'
        : score >= 4
          ? 'Solid. Review the questions you missed, then try again.'
          : 'Keep going. Run the Segment Match-Up on those groups to see why each night ranked where it did.';
      el('progText').textContent = 'Done';
      el('stepLabel').textContent = 'Finished';
      el('dots').innerHTML = QUESTIONS.map(function () { return '<i class="done"></i>'; }).join('');
      return;
    }
    show();
    el('story').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  el('retryBtn').addEventListener('click', function () { qi = 0; score = 0; show(); });

  show();
})();

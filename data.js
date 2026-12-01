/* Shared data and scoring for the Segment Match-Up tools.
   Fit ratings and dates are estimates made for this class project, not official Astros data. */
(function () {
  var SEGMENTS = {
    schools:    { label: 'Schools',      angle: 'Pitch it as a reward or learning outing that fits the school calendar.' },
    churches:   { label: 'Churches',     angle: 'Pitch it as fellowship: one night for the whole congregation, families included.' },
    youth:      { label: 'Youth sports', angle: 'Pitch it as team bonding and a reward for a season of hard work.' },
    nonprofits: { label: 'Nonprofits',   angle: 'Pitch it as a way to thank supporters and bring your cause to a new audience.' }
  };

  var AGES = {
    kids:  'Mostly kids under 12',
    teens: 'Mostly teens',
    adults:'Mostly adults',
    mixed: 'Mixed ages or families'
  };

  var GOALS = {
    cause:     'Support a cause or community',
    fundraise: 'Fundraise',
    bond:      'Team or community bonding',
    reward:    'Reward or celebrate'
  };

  var SEASONS = {
    spring: 'Spring (Apr to May)',
    summer: 'Summer (Jun to Aug)',
    fall:   'Fall (September)',
    any:    'Flexible, any month'
  };

  var SEASON_SHORT = { spring: 'spring', summer: 'summer', fall: 'September' };

  // fit: 0 to 3 for each group type. ages / goals / seasons: where the night is a good match.
  var NIGHTS = [
    { id: 'opening',  name: 'Opening Day Street Fest',       dates: [['Apr',1,'Thu']],  fit: { schools:1, churches:2, youth:2, nonprofits:2 }, ages:['teens','adults','mixed'], goals:['bond','reward','fundraise'], seasons:['spring'], pitch: 'Start the season with a block-party atmosphere outside the park.' },
    { id: 'autism',   name: 'Autism Awareness Night',        dates: [['Apr',3,'Sat']],  fit: { schools:3, churches:2, youth:1, nonprofits:3 }, ages:['kids','teens','mixed'],   goals:['cause'],                     seasons:['spring'], pitch: 'A welcoming night at the ballpark for every fan and family.' },
    { id: 'jackie',   name: 'Jackie Robinson Day',           dates: [['Apr',15,'Thu']], fit: { schools:3, churches:2, youth:3, nonprofits:2 }, ages:['kids','teens','mixed'],   goals:['cause','bond'],              seasons:['spring'], pitch: 'Honor the legacy of a player who changed the game, a natural history lesson with a ballgame attached.' },
    { id: 'faith',    name: 'Faith and Family Night',        dates: [['Apr',24,'Sat']], fit: { schools:0, churches:3, youth:1, nonprofits:1 }, ages:['kids','adults','mixed'],  goals:['bond','reward'],             seasons:['spring'], pitch: 'Bring your congregation or community together for a night of baseball.' },
    { id: 'starwars', name: 'Star Wars Night',               dates: [['May',4,'Tue']],  fit: { schools:2, churches:1, youth:2, nonprofits:1 }, ages:['kids','teens','mixed'],   goals:['reward','bond'],             seasons:['spring'], pitch: 'A galaxy of fun for fans of all ages, and a built-in theme for costumes.' },
    { id: 'carebears',name: 'Care Bears Night',              dates: [['May',15,'Sat']], fit: { schools:2, churches:1, youth:1, nonprofits:2 }, ages:['kids'],                   goals:['reward'],                    seasons:['spring'], pitch: 'Bright, cheerful fun made for the youngest fans.' },
    { id: 'kitty',    name: 'Hello Kitty Night',             dates: [['May',29,'Sat'],['Aug',14,'Sat']], fit: { schools:2, churches:1, youth:1, nonprofits:1 }, ages:['kids','teens'], goals:['reward'], seasons:['spring','summer'], pitch: 'Two chances to enjoy a night full of cute with your group.' },
    { id: 'princess', name: 'Princess Day',                  dates: [['Jun',12,'Sat']], fit: { schools:2, churches:2, youth:1, nonprofits:2 }, ages:['kids'],                   goals:['reward'],                    seasons:['summer'], pitch: 'Dress up and come ready to cheer on the Astros in style.' },
    { id: 'pride',    name: 'Pride Night',                   dates: [['Jun',15,'Tue']], fit: { schools:1, churches:1, youth:1, nonprofits:3 }, ages:['teens','adults','mixed'], goals:['cause','bond'],             seasons:['summer'], pitch: 'Celebrate the LGBTQ+ community at the ballpark.' },
    { id: 'sponge',   name: 'SpongeBob Night',               dates: [['Jun',16,'Wed']], fit: { schools:2, churches:1, youth:2, nonprofits:1 }, ages:['kids','teens','mixed'],   goals:['reward','bond'],             seasons:['summer'], pitch: 'A splash of silly under the lights.' },
    { id: 'peanuts',  name: 'Peanuts Night',                 dates: [['Jun',26,'Sat']], fit: { schools:2, churches:2, youth:2, nonprofits:1 }, ages:['kids','mixed'],           goals:['reward','bond'],             seasons:['summer'], pitch: 'A feel-good night that works for every age in your group.' },
    { id: 'july4',    name: '4th of July Street Fest',       dates: [['Jul',4,'Sun']],  fit: { schools:0, churches:3, youth:2, nonprofits:3 }, ages:['mixed','adults'],         goals:['bond','reward','fundraise'], seasons:['summer'], pitch: 'Red, white, and Astros orange on Independence Day.' },
    { id: 'naruto',   name: 'Naruto Night',                  dates: [['Jul',17,'Sat']], fit: { schools:1, churches:1, youth:2, nonprofits:1 }, ages:['teens','adults'],         goals:['reward','bond'],             seasons:['summer'], pitch: 'Anime fans, this one is for you.' },
    { id: 'kidsday',  name: 'Kids Day',                      dates: [['Jul',18,'Sun']], fit: { schools:2, churches:3, youth:3, nonprofits:2 }, ages:['kids','mixed'],           goals:['reward','bond'],             seasons:['summer'], pitch: 'A day built around the youngest members of your group.' },
    { id: 'marvel',   name: 'Marvel Night',                  dates: [['Jul',28,'Wed']], fit: { schools:1, churches:1, youth:3, nonprofits:2 }, ages:['kids','teens','adults'],  goals:['reward','bond'],             seasons:['summer'], pitch: 'Bring out your inner hero for a night of super fun.' },
    { id: 'potter',   name: 'Harry Potter Night',            dates: [['Aug',4,'Wed']],  fit: { schools:3, churches:1, youth:2, nonprofits:2 }, ages:['kids','teens','mixed'],   goals:['reward','bond'],             seasons:['summer'], pitch: 'A little magic at the ballpark, and an easy tie-in for reading clubs.' },
    { id: 'dogday',   name: 'Dog Day',                       dates: [['Aug',15,'Sun'],['Sep',5,'Sun']], fit: { schools:1, churches:2, youth:1, nonprofits:3 }, ages:['mixed','adults'], goals:['cause','fundraise','bond'], seasons:['summer','fall'], pitch: 'Two Sundays to bring four-legged friends along, a great fit for animal causes.' },
    { id: 'responder',name: 'First Responders Night',        dates: [['Sep',11,'Sat']], fit: { schools:2, churches:3, youth:2, nonprofits:3 }, ages:['adults','mixed'],         goals:['cause','reward'],            seasons:['fall'],   pitch: 'A thank-you to the people who keep Houston safe.' },
    { id: 'hispanic', name: 'Hispanic Heritage Street Fest', dates: [['Sep',18,'Sat']], fit: { schools:3, churches:3, youth:2, nonprofits:3 }, ages:['kids','teens','adults','mixed'], goals:['cause','bond'],     seasons:['fall'],   pitch: 'Music, food, and culture celebrated outside the park.' },
    { id: 'fanapp',   name: 'Fan Appreciation Day',          dates: [['Sep',26,'Sun']], fit: { schools:1, churches:2, youth:3, nonprofits:2 }, ages:['teens','adults','mixed'], goals:['reward','bond','fundraise'], seasons:['fall'],   pitch: 'One last thank-you to the fans who make the season.' }
  ];

  var MAX = 21; // 12 (group type) + 3 (age) + 3 (goal) + 3 (timing)

  function score(night, p) {
    var parts = {
      type:   night.fit[p.segment] * 4,
      age:    night.ages.indexOf(p.age) > -1 ? 3 : 0,
      goal:   night.goals.indexOf(p.goal) > -1 ? 3 : 0,
      timing: p.season === 'any' ? 2 : (night.seasons.indexOf(p.season) > -1 ? 3 : 0)
    };
    var total = parts.type + parts.age + parts.goal + parts.timing;
    return { night: night, parts: parts, total: total, pct: Math.round(total / MAX * 100) };
  }

  function reasons(r, p) {
    var out = [];
    var fit = r.night.fit[p.segment];
    var seg = SEGMENTS[p.segment].label.toLowerCase();
    if (fit === 3) out.push('Top fit for ' + seg);
    else if (fit === 2) out.push('Good fit for ' + seg);
    else if (fit === 1) out.push('Possible fit for ' + seg);
    else out.push('Weak fit for ' + seg);
    if (r.parts.age) out.push('Suits "' + AGES[p.age].toLowerCase() + '"');
    if (r.parts.goal) out.push('Supports your goal: ' + GOALS[p.goal].toLowerCase());
    if (p.season === 'any') out.push('Open to any month');
    else if (r.parts.timing) out.push('Falls in ' + SEASON_SHORT[p.season]);
    else out.push('Outside your preferred timing');
    return out;
  }

  function sizeTip(n) {
    if (n < 25) return 'Small group: ask about keeping everyone together in one row or section.';
    if (n < 75) return 'Mid-size group: ask your rep what group seating areas are available.';
    return 'Large group: plan early and ask your rep about a shared section and group entry.';
  }

  function pitchFor(night, p) {
    return night.pitch + ' ' + SEGMENTS[p.segment].angle;
  }

  function rank(p) {
    return NIGHTS.map(function (n, i) { var r = score(n, p); r.order = i; return r; })
      .sort(function (a, b) {
        return b.total - a.total || b.night.fit[p.segment] - a.night.fit[p.segment] || a.order - b.order;
      });
  }

  function dateText(night) {
    return night.dates.map(function (d) { return d[0] + ' ' + d[1]; }).join(' and ');
  }

  window.AstrosData = {
    SEGMENTS: SEGMENTS, AGES: AGES, GOALS: GOALS, SEASONS: SEASONS, NIGHTS: NIGHTS, MAX: MAX,
    score: score, reasons: reasons, rank: rank, pitchFor: pitchFor, sizeTip: sizeTip, dateText: dateText
  };
})();

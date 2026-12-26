(function () {
  const VALID_PAGES = ['brief', 'mahotsav', 'problems', 'schedule', 'results', 'faq'];
  const REGISTER_URL = 'https://tally.so/r/RWzOKj';
  const WHATSAPP_URL = 'https://chat.whatsapp.com/Hjec8dQEwEvGMjbufaB4JK';
  const CACHE_KEY = 'cognix-portal-data-v1';

  // Partners shown on the Brief and ACM Mahotsav pages and in the footer.
  // Add `url` (website) and `logo` (image path in /public, e.g. '/certiflo-logo.png') when available.
  const PARTNERS = [
    { name: 'Certiflo', role: 'Partner', url: '', logo: '' },
    { name: 'KLH Bowrampet', role: 'Partner', url: '', logo: '' },
    { name: 'HCL Tech', role: 'Partner', url: '', logo: '' },
  ];

  function renderPartners(label) {
    const tiles = PARTNERS.map((p) => {
      const mark = p.logo
        ? `<img src="${esc(p.logo)}" alt="${esc(p.name)}" class="pt-logo">`
        : `<span class="pt-word">${esc(p.name)}</span>`;
      const inner = `<span class="bf-mono">${esc(p.role.toUpperCase())}</span>${mark}<span class="pt-note">Partner of COGNIX ’27 and ACM Mahotsav 2027</span>`;
      return p.url
        ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer" class="pt-tile">${inner}<span class="pt-go">Visit ↗</span></a>`
        : `<div class="pt-tile">${inner}</div>`;
    }).join('');
    return `
        <div class="bf-block">
          <div class="bf-block-head">
            <span class="bf-mono">${esc(label)}</span>
            <h2 class="bf-h2">Our partners</h2>
          </div>
          <div class="pt-grid${PARTNERS.length === 1 ? ' pt-single' : ''}">${tiles}</div>
        </div>`;
  }
  let portalData = null;
  let selectedTrack = 'all';

  function readEmbeddedData() {
    const el = document.getElementById('portal-data');
    if (!el) return null;
    try {
      const data = JSON.parse(el.textContent || 'null');
      return data && data.config ? data : null;
    } catch {
      return null;
    }
  }

  function readCachedData() {
    try {
      const data = JSON.parse(window.localStorage.getItem(CACHE_KEY) || 'null');
      return data && data.config ? data : null;
    } catch {
      return null;
    }
  }

  function saveCachedData(data) {
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch {
      /* storage unavailable or full: the page still works without it */
    }
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(raw) {
    const val = String(raw ?? '').trim();
    if (!val) return '';
    if (val.startsWith('/uploads/')) return val;
    try {
      const u = new URL(val);
      return u.protocol === 'http:' || u.protocol === 'https:' ? u.href : '';
    } catch {
      return '';
    }
  }

  function currentPage() {
    const hash = (window.location.hash || '').replace('#', '').toLowerCase();
    return VALID_PAGES.includes(hash) ? hash : 'brief';
  }

  function updateNav(page) {
    document.querySelectorAll('#portal-nav a').forEach((a) => {
      a.classList.toggle('active', a.dataset.page === page);
    });
  }

  function splitDateLabel(label) {
    const raw = String(label ?? '').trim();
    if (!raw) return { big: 'TBA', month: '' };
    const rangeMatch = raw.match(/^(\d+\s*[–-]\s*\d+)\s+(.+)$/);
    if (rangeMatch) {
      return { big: rangeMatch[1].replace(/\s+/g, ''), month: rangeMatch[2] };
    }
    const singleMatch = raw.match(/^(\d+)\s+(.+)$/);
    if (singleMatch) {
      return { big: singleMatch[1].padStart(2, '0'), month: singleMatch[2] };
    }
    return { big: raw, month: '' };
  }

  function parseReleaseTime(releaseDateText) {
    const raw = String(releaseDateText ?? '').trim();
    const timeMatch = raw.match(/(\d{1,2}:\d{2})\s*(AM|PM)/i);
    if (timeMatch) {
      return {
        num: timeMatch[1],
        ampm: timeMatch[2].toUpperCase(),
        sub: raw.replace(/\s+at\s+\d{1,2}:\d{2}\s*(AM|PM)/i, '').replace(/,\s*/, '\n'),
      };
    }
    return { num: 'TBA', ampm: '', sub: raw || 'To be announced' };
  }

  function renderEventNameSplit(eventName) {
    const raw = String(eventName ?? 'COGNIX ’27').trim();
    const m = raw.match(/^(.+?)\s+([’'‘]?\d{2,4})$/);
    if (m) {
      return `${esc(m[1])}<br><span class="bf-accent">${esc(m[2])}</span>`;
    }
    return esc(raw);
  }

  function renderBrief() {
    const { config, brief, schedule } = portalData;
    const steps = [
      {
        num: '01',
        date: '19 – 30 DEC',
        title: 'Register your team',
        note: 'Use the Register button to open the form. Registrations close on 30 December.',
      },
      {
        num: '02',
        date: '5 JAN',
        title: 'Read the Kickstarter',
        note: 'A short guide to hackathons, shared on the ACM Mahotsav WhatsApp group (link on this page).',
      },
      {
        num: '03',
        date: '6 JAN · 6:00 PM',
        title: 'Get the statements',
        note: 'All tracks go live on the Problem statements page. Start building right away.',
      },
      {
        num: '04',
        date: '7 JAN',
        title: 'Continue and present',
        note: 'Keep building on campus, demo to the judges, and hear the results that evening.',
      },
    ];

    const dayPlan = [
      { flex: 4, color: '#3aaee8', time: '8:30 AM – 12:30 PM', title: 'Build', note: 'Development and problem-solving.' },
      { flex: 1, color: '#dcdfe2', time: '12:30 – 1:30 PM', title: 'Lunch', note: '' },
      { flex: 2, color: '#23272b', time: '1:30 – 3:30 PM', title: 'Evaluation', note: 'Present to the judging panel.' },
      { flex: 1.4, color: '#9ed7f5', time: 'EVENING', title: 'Winners', note: 'Announced on the Results page.' },
    ];

    const releaseShort = String(config.releaseLabel || '6 JAN, 6:00 PM').replace(/^RELEASES\s+/i, '');
    const eventDayInfo = splitDateLabel(
      schedule.days && schedule.days.length > 0 ? schedule.days[schedule.days.length - 1].dateLabel : '7 JAN 2027'
    );
    const dayNumDisplay = /^\d+$/.test(eventDayInfo.big) ? eventDayInfo.big : '07';

    return `
      <section>
        <div class="pg-top">
          <div class="pg-top-left">
            <span class="pg-rule"></span>
            <span class="bf-mono">${esc(config.eventName)} / THE BRIEF</span>
          </div>
          <span class="bf-mono">${esc(config.eventTagline.replace(/^.+?[—–-]\s*/, '') || config.campusLocation)}</span>
        </div>

        <div class="bf-hero">
          <div class="bf-hero-col">
            <h1 class="bf-h1">One day.<br>One problem.<br><span class="bf-accent">One build.</span></h1>
            <p class="bf-lead">${esc(brief.summary)}</p>
            <div class="bf-cta-row">
              <a href="${REGISTER_URL}" target="_blank" rel="noopener noreferrer" class="bf-btn bf-btn-blue">Register now <span aria-hidden="true">↗</span></a>
              <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="bf-btn bf-btn-wa">Join WhatsApp group <span aria-hidden="true">↗</span></a>
              <a href="#problems" class="bf-btn bf-btn-dark">Problem statements <span aria-hidden="true">→</span></a>
              <a href="#schedule" class="bf-btn">Full schedule <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <aside class="bf-card">
            <span class="bf-card-bar"></span>
            <span class="bf-mono bf-mono-light">HACKATHON DAY</span>
            <span class="bf-card-date">${esc(dayNumDisplay)}</span>
            <span class="bf-card-sub">${esc(brief.eventDate.replace(/,\s*/, '\n')).replace(/\n/g, '<br>')}</span>
            <div class="bf-card-sep"></div>
            <div class="bf-card-row"><span class="bf-mono bf-mono-light">VENUE</span><span>${esc(brief.venue)}</span></div>
            <div class="bf-card-row"><span class="bf-mono bf-mono-light">STATEMENTS</span><span>${esc(releaseShort)}</span></div>
            <div class="bf-card-row"><span class="bf-mono bf-mono-light">HOSTED BY</span><span>ACM KLH Student Chapter</span></div>
          </aside>
        </div>

        <a href="${REGISTER_URL}" target="_blank" rel="noopener noreferrer" class="rg-band">
          <div style="display:flex;flex-direction:column;gap:10px">
            <span class="bf-mono" style="color:var(--accent-pale)">REGISTRATIONS OPEN · CLOSE 30 DEC 2026</span>
            <span class="rg-title">Register your team for ${esc(config.eventName)}</span>
          </div>
          <span class="rg-go">Open the form <span aria-hidden="true">↗</span></span>
        </a>

        <div class="bf-block">
          <div class="bf-block-head">
            <span class="bf-mono">01 / HOW IT WORKS</span>
            <h2 class="bf-h2">From registration to results</h2>
          </div>
          <ol class="bf-steps">
            ${steps
              .map(
                (st) => `
              <li class="bf-step">
                <span class="bf-step-num">${esc(st.num)}</span>
                <span class="bf-step-dot"></span>
                <span class="bf-mono bf-mono-blue">${esc(st.date)}</span>
                <span class="bf-step-title">${esc(st.title)}</span>
                <span class="bf-body">${esc(st.note)}</span>
              </li>`
              )
              .join('')}
          </ol>
        </div>

        <div class="bf-block">
          <div class="bf-block-head">
            <span class="bf-mono">02 / THE DAY</span>
            <h2 class="bf-h2">${esc(brief.eventDate.replace(/\s+\d{4}$/, ''))}</h2>
          </div>
          <div class="bf-bar" role="list">
            ${dayPlan
              .map(
                (seg) => `
              <div role="listitem" class="bf-seg" style="flex:${seg.flex}">
                <span class="bf-seg-fill" style="background:${seg.color}"></span>
                <span class="bf-mono">${esc(seg.time)}</span>
                <span class="bf-seg-title">${esc(seg.title)}</span>
                ${seg.note ? `<span class="bf-body" style="font-size:14px">${esc(seg.note)}</span>` : ''}
              </div>`
              )
              .join('')}
          </div>
        </div>

        <div class="bf-block bf-block-last">
          <div class="bf-block-head">
            <span class="bf-mono">03 / WHAT WE LOOK FOR</span>
            <h2 class="bf-h2">Format, deliverables, judging</h2>
          </div>
          <div class="bf-grid">
            <div class="bf-tile">
              <span class="bf-mono">FORMAT</span>
              <span class="bf-tile-title">Pick one statement</span>
              <span class="bf-body">Statements are grouped by track. Your team chooses one and builds an intelligent full-stack application around it during the 8:30 AM – 12:30 PM build session.</span>
            </div>
            <div class="bf-tile">
              <span class="bf-mono">DELIVERABLES</span>
              <span class="bf-tile-title">Show it working</span>
              <ul class="bf-list">
                <li>A working full-stack prototype</li>
                <li>Its source repository</li>
                <li>A live demo for the judging panel</li>
              </ul>
            </div>
            <div class="bf-tile">
              <span class="bf-mono">JUDGING</span>
              <span class="bf-tile-title">Four criteria</span>
              <div class="bf-chips">
                <span class="bf-chip">Problem fit</span>
                <span class="bf-chip">Technical execution</span>
                <span class="bf-chip">Usability</span>
                <span class="bf-chip">Real-world impact</span>
              </div>
            </div>
          </div>
        </div>

        ${renderPartners('04 / PARTNERS')}

        <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="bf-callout">
          <span class="bf-mono bf-mono-blue">FIRST HACKATHON?</span>
          <span class="bf-callout-title">Read the Hackathon Kickstarter on 5 January.</span>
          <span class="bf-body" style="max-width:40em">A short guide for first-year students on how hackathons work and what to expect on the day. It will be shared on the official ACM Mahotsav WhatsApp group.</span>
          <span class="mh-more" style="color:var(--accent-hover)">Join the WhatsApp group ↗</span>
        </a>
      </section>`;
  }

  function renderMahotsav() {
    const games = [
      { tag: 'BGMI', name: 'Battlegrounds Mobile India', note: 'Squad battle royale on mobile.' },
      { tag: 'CODM', name: 'Call of Duty: Mobile', note: 'Team-based multiplayer on mobile.' },
    ];
    const acts = ['Fashion show', 'Dance performances', 'Live band', 'Stand-up comedy'].map((name, i) => ({
      name,
      num: String(i + 1).padStart(2, '0'),
    }));

    return `
      <section>
        <div class="pg-top">
          <div class="pg-top-left">
            <span class="pg-rule"></span>
            <span class="bf-mono">ACM MAHOTSAV 2027 / THE FESTIVAL</span>
          </div>
          <span class="bf-mono">7 – 8 JAN 2027</span>
        </div>

        <div class="bf-hero">
          <div class="bf-hero-col">
            <h1 class="bf-h1">ACM<br>Mahotsav<br><span class="bf-accent">2027</span></h1>
            <p class="bf-lead">Two days of building, gaming and performances at KLH Bowrampet Campus, Hyderabad, hosted by the ACM KLH Student Chapter.</p>
            <div class="bf-cta-row">
              <a href="${REGISTER_URL}" target="_blank" rel="noopener noreferrer" class="bf-btn bf-btn-blue">Register for the hackathon <span aria-hidden="true">↗</span></a>
              <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="bf-btn bf-btn-wa">Join WhatsApp group <span aria-hidden="true">↗</span></a>
              <a href="#brief" class="bf-btn bf-btn-dark">The hackathon <span aria-hidden="true">→</span></a>
              <a href="#schedule" class="bf-btn">Hackathon schedule <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <figure class="mh-poster">
            <img src="/acm-mahotsav-2027-poster.jpg" alt="ACM Mahotsav 2027 poster: Cognix 27 hackathon, gaming esports and cultural fest, 7 and 8 January 2027, KLH Bowrampet Campus, Hyderabad" width="1132" height="1600">
            <figcaption>
              <span class="bf-mono">OFFICIAL POSTER</span>
              <a href="/acm-mahotsav-2027-poster.jpg" download="ACM-Mahotsav-2027-poster.jpg" class="mh-dl">DOWNLOAD ↓</a>
            </figcaption>
          </figure>
        </div>

        <div class="bf-block">
          <div class="bf-block-head">
            <span class="bf-mono">01 / TWO DAYS</span>
            <h2 class="bf-h2">What happens when</h2>
          </div>
          <div class="mh-days">
            <a href="#brief" class="mh-day mh-day-dark">
              <span class="bf-mono bf-mono-accent">DAY 01 · THURSDAY</span>
              <span class="mh-day-date">07 JAN</span>
              <span class="mh-day-title">COGNIX ’27 Hackathon</span>
              <ul class="mh-list">
                <li><span>8:30 AM – 12:30 PM</span><span>Development</span></li>
                <li><span>12:30 – 1:30 PM</span><span>Lunch</span></li>
                <li><span>1:30 – 3:30 PM</span><span>Project evaluation</span></li>
                <li><span>EVENING</span><span>Winners announced</span></li>
              </ul>
              <span class="mh-more">Read the brief →</span>
            </a>
            <div class="mh-day">
              <span class="bf-mono bf-mono-blue">DAY 02 · FRIDAY</span>
              <span class="mh-day-date">08 JAN</span>
              <span class="mh-day-title">Esports &amp; cultural day</span>
              <ul class="mh-list mh-list-light">
                <li><span>10:00 AM – 3:00 PM</span><span>Esports: BGMI and CODM</span></li>
                <li><span>ALONGSIDE</span><span>Cultural activities (proposed)</span></li>
              </ul>
              <span class="mh-more" style="color:var(--muted)">Details below ↓</span>
            </div>
          </div>
        </div>

        <div class="bf-block">
          <div class="pg-track-head">
            <div class="pg-track-title-col">
              <span class="bf-mono">02 / ESPORTS</span>
              <h2 class="bf-h2">Two titles, one day</h2>
            </div>
            <span class="bf-mono">8 JAN · 10:00 AM – 3:00 PM</span>
          </div>
          <div class="mh-games">
            ${games
              .map(
                (g) => `
              <div class="mh-game">
                <span class="mh-game-tag">${esc(g.tag)}</span>
                <span class="mh-game-name">${esc(g.name)}</span>
                <span class="bf-body">${esc(g.note)}</span>
              </div>`
              )
              .join('')}
          </div>
          <p class="bf-body" style="margin:24px 0 0;max-width:44em">Tournament format, match schedule and team rules will be announced separately.</p>
        </div>

        <div class="bf-block bf-block-last">
          <div class="pg-track-head">
            <div class="pg-track-title-col">
              <span class="bf-mono">03 / CULTURAL</span>
              <h2 class="bf-h2">On stage</h2>
            </div>
            <span class="bf-mono">8 JAN · ALONGSIDE ESPORTS</span>
          </div>
          <div class="mh-acts">
            ${acts
              .map(
                (a) => `
              <div class="mh-act">
                <span class="bf-mono bf-mono-blue">${esc(a.num)}</span>
                <span class="mh-act-name">${esc(a.name)}</span>
                <span class="mh-badge">PROPOSED</span>
              </div>`
              )
              .join('')}
          </div>
          <p class="bf-body" style="margin:24px 0 0;max-width:44em">Cultural activities are proposed and depend on college approval. Dance, live band and stand-up comedy will be confirmed once permissions are in place.</p>
        </div>

        ${renderPartners('04 / PARTNERS')}

        <a href="${REGISTER_URL}" target="_blank" rel="noopener noreferrer" class="bf-callout">
          <span class="bf-mono bf-mono-blue">REGISTRATIONS · 19 – 30 DEC 2026</span>
          <span class="bf-callout-title">One registration window for every ACM Mahotsav event.</span>
          <span class="bf-body" style="max-width:40em">Forms for the hackathon, esports and cultural events open on 19 December and close on 30 December 2026. Updates are shared on the official ACM Mahotsav WhatsApp group.</span>
          <span class="mh-more" style="color:var(--accent-hover)">Open the hackathon registration form ↗</span>
        </a>
        <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="wa-band">
          <span class="wa-dot" aria-hidden="true"></span>
          <div style="display:flex;flex-direction:column;gap:8px;flex:1;min-width:220px">
            <span class="bf-mono" style="color:#1d8a4e">OFFICIAL ACM MAHOTSAV WHATSAPP GROUP</span>
            <span class="rg-title" style="font-size:clamp(22px,2vw,32px)">Get every update first: timings, the Kickstarter and results.</span>
          </div>
          <span class="wa-go">Join the group ↗</span>
        </a>
      </section>`;
  }

  function renderProblems() {
    const { config, problems } = portalData;
    const validTrackKeys = new Set(problems.tracks.map((t) => t.num));
    if (selectedTrack !== 'all' && !validTrackKeys.has(selectedTrack)) {
      selectedTrack = 'all';
    }

    const visibleTracks =
      selectedTrack === 'all'
        ? problems.tracks
        : problems.tracks.filter((t) => t.num === selectedTrack);

    const rel = parseReleaseTime(problems.releaseDateText);

    const chipsHtml = problems.chips
      .map((c) => {
        const active = selectedTrack === c.key;
        return `<button type="button" class="pg-chip ${active ? 'pg-chip-on' : ''}" aria-pressed="${active ? 'true' : 'false'}" data-track-chip="${esc(c.key)}">${esc(c.label)}</button>`;
      })
      .join('');

    const tracksHtml =
      visibleTracks.length === 0
        ? '<p class="bf-body" style="padding:36px 0">No tracks published yet.</p>'
        : visibleTracks
            .map(
              (t, idx) => `
      <div class="bf-block ${idx === visibleTracks.length - 1 ? 'bf-block-last' : ''}">
        <div class="pg-track-head">
          <div class="pg-track-title-col">
            <span class="bf-mono bf-mono-blue">TRACK ${esc(t.num)}</span>
            <h2 class="bf-h2">${esc(t.name)}</h2>
            ${t.description ? `<p class="bf-body" style="margin:0;max-width:760px;white-space:pre-line">${esc(t.description)}</p>` : ''}
          </div>
          <span class="bf-mono">${esc(t.countLabel)}</span>
        </div>
        ${
          t.statements.length === 0
            ? '<p class="bf-body">Statements for this track will appear here shortly.</p>'
            : `<div class="pg-cards">
                ${t.statements
                  .map(
                    (s) => `
                  <article class="pg-card">
                    <span class="pg-badge">${esc(s.id)}</span>
                    <h3 class="pg-card-title">${esc(s.title)}</h3>
                    <p class="bf-body" style="margin:0;white-space:pre-line">${esc(s.body)}</p>
                    ${s.constraints ? `<div class="pg-meta"><strong class="bf-mono" style="font-size:12px">CONSTRAINTS:</strong>\n${esc(s.constraints)}</div>` : ''}
                    ${s.evaluationNotes ? `<div class="pg-meta"><strong class="bf-mono" style="font-size:12px">EVALUATION:</strong>\n${esc(s.evaluationNotes)}</div>` : ''}
                  </article>`
                  )
                  .join('')}
              </div>`
        }
      </div>`
            )
            .join('');

    return `
      <section>
        <div class="pg-top">
          <div class="pg-top-left">
            <span class="pg-rule"></span>
            <span class="bf-mono">${esc(config.eventName)} / PROBLEM STATEMENTS</span>
          </div>
          <span class="bf-mono">${esc(problems.releaseLabel)}</span>
        </div>

        <div class="bf-hero">
          <div class="bf-hero-col">
            <h1 class="bf-h1">Problem<br>statements</h1>
            <p class="bf-lead">${esc(problems.intro)}</p>
          </div>
          <aside class="bf-card">
            <span class="bf-card-bar"></span>
            <span class="bf-mono bf-mono-light">RELEASE</span>
            <span class="bf-card-date">${esc(rel.num)}${rel.ampm ? `<span class="bf-card-ampm">${esc(rel.ampm)}</span>` : ''}</span>
            <span class="bf-card-sub">${esc(rel.sub).replace(/\n/g, '<br>')}</span>
            <div class="bf-card-sep"></div>
            <div class="bf-card-row"><span class="bf-mono bf-mono-light">TRACKS</span><span>${esc(problems.trackSummary)}</span></div>
            <div class="bf-card-row"><span class="bf-mono bf-mono-light">HACKATHON</span><span>${esc(config.eventDate)}</span></div>
          </aside>
        </div>

        ${
          problems.pending
            ? `<div class="pg-status">
                <span class="pg-pulse"></span>
                <span class="bf-mono" style="color:var(--ink)">NOT YET RELEASED</span>
                <span class="bf-body">The structure below shows how statements will appear. Titles and descriptions go live on ${esc(problems.releaseDateText)}.</span>
                <button type="button" class="bf-btn bf-btn-sm" id="btn-refresh-portal" style="margin-left:auto">CHECK FOR RELEASE</button>
              </div>`
            : ''
        }

        <div class="pg-filter">
          <span class="bf-mono">FILTER</span>
          ${chipsHtml}
        </div>
        ${tracksHtml}
        <div style="height:clamp(24px,3vw,48px)"></div>
      </section>`;
  }

  function renderSchedule() {
    const { config, schedule } = portalData;
    const daysHtml =
      schedule.days.length === 0
        ? '<p class="bf-body" style="padding:36px 0">Schedule details will be announced soon.</p>'
        : schedule.days
            .map((d) => {
              const dt = splitDateLabel(d.dateLabel);
              return `
      <div class="sc-day">
        <div class="sc-date">
          <span class="sc-big">${esc(dt.big)}</span>
          ${dt.month ? `<span class="bf-mono">${esc(dt.month)}</span>` : ''}
        </div>
        <div class="sc-head">
          <span class="bf-mono bf-mono-blue">STEP ${esc(d.num)}</span>
          <h2 class="bf-h2">${esc(d.name)}</h2>
          <span class="bf-body">${esc(d.summary)}</span>
        </div>
        <ol class="sc-items">
          ${
            d.items.length === 0
              ? '<li class="sc-item"><span class="sc-time">TBA</span><span class="bf-body">Timings to be announced.</span></li>'
              : d.items
                  .map(
                    (item) => `
            <li class="sc-item">
              <span class="sc-time">${esc(item.time)}</span>
              <span class="sc-item-title">${esc(item.title)}</span>
              ${item.note ? `<span class="bf-body" style="font-size:clamp(14px,0.95vw,16px);white-space:pre-line">${esc(item.note)}</span>` : ''}
            </li>`
                  )
                  .join('')
          }
        </ol>
      </div>`;
            })
            .join('');

    return `
      <section>
        <div class="pg-top">
          <div class="pg-top-left">
            <span class="pg-rule"></span>
            <span class="bf-mono">${esc(config.eventName)} / SCHEDULE</span>
          </div>
          <span class="bf-mono">19 DEC – 7 JAN</span>
        </div>

        <div class="bf-hero">
          <div class="bf-hero-col">
            <h1 class="bf-h1">Schedule</h1>
            <p class="bf-lead">${esc(schedule.intro)}</p>
            <div class="bf-cta-row">
              <a href="${REGISTER_URL}" target="_blank" rel="noopener noreferrer" class="bf-btn bf-btn-blue">Register by 30 Dec <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <aside class="bf-card">
            <span class="bf-card-bar"></span>
            <span class="bf-mono bf-mono-light">HACKATHON DAY</span>
            <span class="bf-card-date">07</span>
            <span class="bf-card-sub">Thursday<br>January 2027</span>
            <div class="bf-card-sep"></div>
            <div class="bf-card-row"><span class="bf-mono bf-mono-light">VENUE</span><span>${esc(schedule.venue)}</span></div>
            <div class="bf-card-row"><span class="bf-mono bf-mono-light">STARTS</span><span>8:30 AM</span></div>
          </aside>
        </div>

        ${daysHtml}

        ${
          schedule.footerNote
            ? `<div class="bf-callout">
                <span class="bf-mono bf-mono-blue">ACM MAHOTSAV 2027</span>
                <span class="bf-callout-title">Esports and cultural events follow on 8 January.</span>
                <span class="bf-body" style="max-width:44em">${esc(schedule.footerNote)}</span>
              </div>`
            : ''
        }
      </section>`;
  }

  function renderResults() {
    const { config, results } = portalData;
    const styleByRank = {
      1: { order: 2, h: '300px', bg: '#23272b', fg: '#ffffff' },
      2: { order: 1, h: '220px', bg: '#3aaee8', fg: '#ffffff' },
      3: { order: 3, h: '160px', bg: '#eef7fd', fg: '#23272b' },
    };

    const podiumHtml = results.podium
      .map((p) => {
        const st = styleByRank[p.rank] || { order: p.rank, h: '160px', bg: '#eef7fd', fg: '#23272b' };
        const demoHref = safeUrl(p.projectUrl);
        const repoHref = safeUrl(p.repoUrl);
        return `
      <div class="rs-place" style="order:${st.order}">
        <div class="rs-info">
          <span class="bf-mono bf-mono-blue">${esc(p.place)}</span>
          <span class="rs-team">${esc(p.team)}</span>
          <span class="bf-body" style="font-size:15px">${esc(p.project)}</span>
          ${p.trackName ? `<span class="bf-mono" style="font-size:12px">TRACK: ${esc(p.trackName.toUpperCase())}</span>` : ''}
          ${
            demoHref || repoHref
              ? `<div class="rs-links">
                  ${demoHref ? `<a href="${esc(demoHref)}" target="_blank" rel="noopener noreferrer">DEMO</a>` : ''}
                  ${repoHref ? `<a href="${esc(repoHref)}" target="_blank" rel="noopener noreferrer">REPO</a>` : ''}
                </div>`
              : ''
          }
        </div>
        <div class="rs-block" style="height:${st.h};background:${st.bg};color:${st.fg}">
          <span class="rs-num">${esc(p.num)}</span>
        </div>
      </div>`;
      })
      .join('');

    const showcaseHtml = results.showShowcase
      ? `
      <div class="bf-block bf-block-last">
        <div class="pg-track-head">
          <div class="pg-track-title-col">
            <span class="bf-mono">02 / PROJECT SHOWCASE</span>
            <h2 class="bf-h2">What the teams built</h2>
          </div>
          <span class="bf-mono">${results.published ? 'FEATURED BUILDS' : 'PUBLISHED AFTER JUDGING'}</span>
        </div>
        <div class="rs-show">
          ${results.showcase
            .map((s) => {
              const imgHref = safeUrl(s.screenshotUrl);
              const demoHref = safeUrl(s.demoUrl);
              const repoHref = safeUrl(s.repoUrl);
              return `
            <article class="rs-proj">
              <div class="rs-shot">
                ${
                  imgHref
                    ? `<img src="${esc(imgHref)}" alt="${esc(s.title)}" loading="lazy" data-fallback-img="true">`
                    : `<span class="bf-mono">SCREENSHOT</span>`
                }
              </div>
              <span class="bf-mono bf-mono-blue">${esc(s.label)}${s.trackName ? ` / ${esc(s.trackName.toUpperCase())}` : ''}</span>
              <span class="pg-card-title">${esc(s.title)}</span>
              <span class="bf-body" style="font-size:15px">${esc(s.team)}</span>
              ${s.description ? `<p class="bf-body" style="margin:0;font-size:15px;white-space:pre-line">${esc(s.description)}</p>` : ''}
              ${
                demoHref || repoHref
                  ? `<div class="rs-links">
                      ${demoHref ? `<a href="${esc(demoHref)}" target="_blank" rel="noopener noreferrer">DEMO</a>` : ''}
                      ${repoHref ? `<a href="${esc(repoHref)}" target="_blank" rel="noopener noreferrer">REPO</a>` : ''}
                    </div>`
                  : ''
              }
            </article>`;
            })
            .join('')}
        </div>
      </div>`
      : '';

    return `
      <section>
        <div class="pg-top">
          <div class="pg-top-left">
            <span class="pg-rule"></span>
            <span class="bf-mono">${esc(config.eventName)} / RESULTS</span>
          </div>
          <span class="bf-mono">${esc(results.resultsStatus)}</span>
        </div>

        <div class="bf-hero">
          <div class="bf-hero-col">
            <h1 class="bf-h1">Results</h1>
            <p class="bf-lead">${esc(results.intro)}</p>
          </div>
          <aside class="bf-card">
            <span class="bf-card-bar"></span>
            <span class="bf-mono bf-mono-light">ANNOUNCEMENT</span>
            <span class="bf-card-date">07</span>
            <span class="bf-card-sub">January 2027<br>Evening</span>
            <div class="bf-card-sep"></div>
            <div class="bf-card-row"><span class="bf-mono bf-mono-light">STATUS</span><span>${esc(results.resultsStatus)}</span></div>
            <div class="bf-card-row"><span class="bf-mono bf-mono-light">EVALUATION</span><span>1:30 – 3:30 PM</span></div>
          </aside>
        </div>

        <div class="bf-block ${results.showShowcase ? '' : 'bf-block-last'}">
          <div class="bf-block-head">
            <span class="bf-mono">01 / PODIUM</span>
            <h2 class="bf-h2">Top three teams</h2>
          </div>
          <div class="rs-podium">${podiumHtml}</div>
        </div>
        ${showcaseHtml}
      </section>`;
  }

  function renderFaq() {
    const { config, faqs } = portalData;
    const countLabel = `${faqs.items.length} ${faqs.items.length === 1 ? 'QUESTION' : 'QUESTIONS'}`;

    return `
      <section>
        <div class="pg-top">
          <div class="pg-top-left">
            <span class="pg-rule"></span>
            <span class="bf-mono">${esc(config.eventName)} / FAQ</span>
          </div>
          <span class="bf-mono">${esc(countLabel)}</span>
        </div>

        <div class="bf-hero bf-hero-single">
          <div class="bf-hero-col">
            <h1 class="bf-h1">Questions,<br><span class="bf-accent">answered.</span></h1>
            <p class="bf-lead">Registration, release timings, the day itself and results — everything participants usually ask before ${esc(config.eventName)}.</p>
          </div>
        </div>

        <div class="fq-list">
          ${
            faqs.items.length === 0
              ? '<p class="bf-body" style="padding:32px 0">No questions posted yet.</p>'
              : faqs.items
                  .map(
                    (f, idx) => `
            <details class="fq-item">
              <summary class="fq-q">
                <span class="bf-mono bf-mono-blue">${String(idx + 1).padStart(2, '0')}</span>
                <span class="fq-text">${esc(f.question)}</span>
                <span class="fq-icon" aria-hidden="true"></span>
              </summary>
              <div class="fq-a">
                <span class="bf-mono">${esc(f.category)}</span>
                <p class="bf-body" style="margin:0;max-width:44em;white-space:pre-line">${esc(f.answer)}</p>
              </div>
            </details>`
                  )
                  .join('')
          }
        </div>

        <a href="${WHATSAPP_URL}" target="_blank" rel="noopener noreferrer" class="bf-callout">
          <span class="bf-mono bf-mono-blue">STILL UNSURE?</span>
          <span class="bf-callout-title">Ask on the official ACM Mahotsav WhatsApp group.</span>
          <span class="bf-body" style="max-width:40em">Announcements, the Hackathon Kickstarter and answers from the organisers are all shared there.</span>
          <span class="mh-more" style="color:var(--accent-hover)">Join the WhatsApp group ↗</span>
        </a>
      </section>`;
  }

  function renderFooterLinks(config) {
    const container = document.getElementById('ftr-links');
    if (!container) return;

    const items = [
      {
        label: 'Instagram',
        url: safeUrl(config.acmInstagramUrl),
        icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>',
      },
      {
        label: 'LinkedIn',
        url: safeUrl(config.acmLinkedinUrl),
        icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
      },
      {
        label: 'ACM Website',
        url: safeUrl(config.acmWebsiteUrl || 'https://www.acmklh.com'),
        icon: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
      },
    ];

    container.innerHTML = items
      .map((item) =>
        item.url
          ? `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" class="footer-social-link">${item.icon}<span>${esc(item.label)}</span></a>`
          : `<span class="footer-social-link is-pending" title="Set ${esc(item.label)} URL in Organizer Settings">${item.icon}<span>${esc(item.label)}</span></span>`
      )
      .join('');
  }

  function render() {
    if (!portalData) return;
    const page = currentPage();
    updateNav(page);

    document.title = `${portalData.config.eventName} — ACM KLH Hackathon`;
    document.getElementById('hdr-chapter').textContent = portalData.config.chapterLabel;
    document.getElementById('hdr-campus').textContent = portalData.config.campusLocation;
    const brandEl = document.getElementById('ftr-brand');
    if (brandEl) brandEl.innerHTML = renderEventNameSplit(portalData.config.eventName);
    document.getElementById('ftr-event').textContent = portalData.config.eventTagline;
    renderFooterLinks(portalData.config);

    const root = document.getElementById('portal-root');
    if (page === 'mahotsav') root.innerHTML = renderMahotsav();
    else if (page === 'problems') root.innerHTML = renderProblems();
    else if (page === 'schedule') root.innerHTML = renderSchedule();
    else if (page === 'results') root.innerHTML = renderResults();
    else if (page === 'faq') root.innerHTML = renderFaq();
    else root.innerHTML = renderBrief();

    root.querySelectorAll('[data-track-chip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTrack = btn.dataset.trackChip;
        render();
      });
    });

    root.querySelectorAll('img[data-fallback-img]').forEach((img) => {
      img.addEventListener('error', () => {
        const parent = img.parentElement;
        if (parent) {
          parent.innerHTML = '<span class="bf-mono">SCREENSHOT</span>';
        }
      });
    });

    const refreshBtn = document.getElementById('btn-refresh-portal');
    if (refreshBtn) {
      refreshBtn.addEventListener('click', async () => {
        refreshBtn.disabled = true;
        refreshBtn.textContent = 'CHECKING...';
        await loadPortal(true);
      });
    }
  }

  async function loadPortal(bustCache = false, { quiet = false } = {}) {
    try {
      const url = bustCache ? `/api/portal?t=${Date.now()}` : '/api/portal';
      const res = await fetch(url);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data?.error?.message || `Failed to load portal data (${res.status})`);
      }
      portalData = data;
      saveCachedData(data);
      render();
    } catch (err) {
      // Already showing content (embedded or saved copy): keep it on screen.
      if (quiet && portalData) return;
      const root = document.getElementById('portal-root');
      root.innerHTML = `
        <div class="portal-error">
          <p class="bf-mono" style="color:var(--danger);margin:0">${esc(err.message)}</p>
          <button type="button" id="btn-retry-portal" class="bf-btn bf-btn-dark">RETRY</button>
        </div>`;
      const retry = document.getElementById('btn-retry-portal');
      if (retry) retry.addEventListener('click', () => void loadPortal(true));
    }
  }

  window.addEventListener('hashchange', () => {
    render();
    window.scrollTo(0, 0);
  });

  // Start-up: show content immediately, never a loading message.
  //  1. Data the server put into the page (always current).
  //  2. Otherwise the last copy this browser saw, refreshed quietly in the background.
  //  3. Otherwise fetch it (first visit on a host that serves the page as a static file).
  const embedded = readEmbeddedData();
  if (embedded) {
    portalData = embedded;
    saveCachedData(embedded);
    render();
  } else {
    const cached = readCachedData();
    if (cached) {
      portalData = cached;
      render();
      void loadPortal(true, { quiet: true });
    } else {
      void loadPortal();
    }
  }
})();

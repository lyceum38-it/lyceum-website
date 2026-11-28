(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Mobile sidebar */
  const side = $('#side'), btn = $('#menuBtn'), scrim = $('#scrim');
  const setMenu = open => {
    side.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open);
    scrim.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', () => setMenu(!side.classList.contains('is-open')));
  scrim.addEventListener('click', () => setMenu(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && side.classList.contains('is-open')) { setMenu(false); btn.focus(); } });
  side.addEventListener('click', e => { if (e.target.closest('a') && innerWidth <= 1060) setMenu(false); });

  /* Accessibility toggle */
  const a11yBtn = $('#a11yBtn');
  if (a11yBtn) {
    const isA11y = document.documentElement.classList.contains('a11y');
    a11yBtn.setAttribute('aria-pressed', isA11y ? 'true' : 'false');
    a11yBtn.addEventListener('click', () => {
      const active = document.documentElement.classList.toggle('a11y');
      a11yBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      window.dispatchEvent(new CustomEvent('a11ychange', { detail: { active } }));
      try {
        localStorage.setItem('l38-a11y', active ? '1' : '0');
      } catch (e) {}
    });
  }

  /* Reveal on scroll */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }), { threshold: .1 });
  $$('.reveal').forEach(el => io.observe(el));

  /* Gentle parallax for leaves */
  const leaves = $$('.leaf');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    addEventListener('scroll', () => {
      const y = scrollY;
      leaves.forEach((l, i) => l.style.translate = `0 ${y * (0.12 + i * 0.06)}px`);
    }, { passive: true });
  }

  /* Live bell schedule — Chrono-Rail (Kyiv time + interactive timeline) */
  const tabs = $$('.bells__tab');
  const tls = $$('.tl');
  const liveClock = $('#liveClock');
  const livePanel = $('#livePanel');
  const chronoWidget = $('#chronoWidget');
  const chronoRuler = $('#chronoRuler');
  const chronoBar = $('#chronoBar');
  const chronoTicks = $('#chronoTicks');
  const chronoCursor = $('#chronoCursor');
  const chronoCursorTag = $('#chronoCursorTag');
  const chronoSpan = $('#chronoSpan');
  const chronoTrack = $('#chronoTrack');

  if (tabs.length && tls.length && liveClock && chronoTrack) {
    const toMin = s => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
    const toHHMM = mins => {
      const m = Math.round(mins);
      const hh = Math.floor(m / 60) % 24;
      const mm = m % 60;
      return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    };

    const fmt = new Intl.DateTimeFormat('uk-UA', {
      timeZone: 'Europe/Kyiv', hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short', hour12: false
    });
    const plMin = n => {
      const a = n % 10, b = n % 100;
      return a === 1 && b !== 11 ? 'хвилину' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'хвилини' : 'хвилин';
    };
    const fmtWait = (mins, isEn) => {
      const d = Math.max(1, Math.ceil(mins));
      if (d < 60) return isEn ? `${d} min` : `${d} ${plMin(d)}`;
      const h = Math.floor(d / 60), m = d % 60;
      if (isEn) return m ? `${h}h ${m}m` : `${h}h`;
      return m ? `${h} год ${m} хв` : `${h} год`;
    };
    const plLessons = n => {
      const a = n % 10, b = n % 100;
      return a === 1 && b !== 11 ? 'урок' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'уроки' : 'уроків';
    };

    let activeTl = $('#tl-3') || tls[0];
    let L = [], B = [], dayStart = 480, dayEnd = 950, daySpan = 470;
    let lessonEls = [], breakEls = [], segLessonEls = [], segFillEls = [], segBreakEls = [];
    let scrubMin = null;

    const getLangEn = () => (document.documentElement.lang === 'en') || (localStorage.getItem('l38-lang') === 'en');

    const parseSchedule = tl => {
      const rows = $$('li', tl);
      L = rows.map(r => {
        const s = toMin(r.dataset.s), e = toMin(r.dataset.e);
        return { s, e, dur: e - s, S: r.dataset.s, E: r.dataset.e, n: r.querySelector('span').textContent.trim() };
      });
      B = [];
      for (let i = 0; i < L.length - 1; i++) {
        const dur = L[i + 1].s - L[i].e;
        B.push({ idx: i, s: L[i].e, e: L[i + 1].s, dur, S: L[i].E, E: L[i + 1].S, isLong: dur >= 20 });
      }
      dayStart = L[0].s;
      dayEnd = L.at(-1).e;
      daySpan = Math.max(1, dayEnd - dayStart);
    };

    const buildChrono = () => {
      const isEn = getLangEn();
      parseSchedule(activeTl);

      const pct = m => ((m - dayStart) / daySpan) * 100;
      const wPct = d => (d / daySpan) * 100;

      /* 1. Build proportional bar segments */
      chronoBar.innerHTML = '';
      segLessonEls = [];
      segFillEls = [];
      segBreakEls = [];

      L.forEach((l, i) => {
        const seg = document.createElement('div');
        seg.className = 'chrono__seg chrono__seg--lesson';
        seg.style.left = `${pct(l.s).toFixed(3)}%`;
        seg.style.width = `${wPct(l.dur).toFixed(3)}%`;
        const fill = document.createElement('div');
        fill.className = 'chrono__seg--lesson-fill';
        fill.style.width = '0%';
        seg.appendChild(fill);
        chronoBar.appendChild(seg);
        segLessonEls.push(seg);
        segFillEls.push(fill);

        if (B[i] && B[i].dur > 0) {
          const bSeg = document.createElement('div');
          bSeg.className = 'chrono__seg chrono__seg--break' + (B[i].isLong ? ' is-long' : '');
          bSeg.style.left = `${pct(B[i].s).toFixed(3)}%`;
          bSeg.style.width = `${wPct(B[i].dur).toFixed(3)}%`;
          chronoBar.appendChild(bSeg);
          segBreakEls[i] = bSeg;
        }
      });

      /* 2. Build hour ticks */
      chronoTicks.innerHTML = '';
      const addTick = (m, label, cls = '') => {
        const t = document.createElement('span');
        t.className = ('chrono__tick ' + cls).trim();
        t.style.left = `${pct(m).toFixed(2)}%`;
        t.textContent = label;
        chronoTicks.appendChild(t);
      };
      addTick(dayStart, L[0].S, 'is-edge-start');
      const firstHour = Math.ceil(dayStart / 60) * 60;
      for (let m = firstHour; m < dayEnd; m += 60) {
        const p = pct(m);
        if (p > 8 && p < 92) addTick(m, toHHMM(m));
      }
      addTick(dayEnd, L.at(-1).E, 'is-edge-end');

      /* 3. Span summary */
      if (chronoSpan) {
        const durMin = L[0].dur;
        chronoSpan.textContent = isEn
          ? `${L[0].S} — ${L.at(-1).E} · ${L.length} lessons · ${durMin} min`
          : `${L[0].S} — ${L.at(-1).E} · ${L.length} ${plLessons(L.length)} по ${durMin} хв`;
      }

      /* 4. Connected lesson & break rows */
      chronoTrack.innerHTML = '';
      lessonEls = [];
      breakEls = [];

      const splitAt = L.length > 5 ? Math.ceil(L.length / 2) : L.length;
      const groups = L.length > 5
        ? [{ start: 0, end: splitAt }, { start: splitAt, end: L.length }]
        : [{ start: 0, end: L.length }];

      const bindFocus = (el, type, idx) => {
        el.addEventListener('mouseenter', () => {
          el.classList.add('is-focus');
          const seg = type === 'lesson' ? segLessonEls[idx] : segBreakEls[idx];
          if (seg) seg.classList.add('is-focus');
        });
        el.addEventListener('mouseleave', () => {
          el.classList.remove('is-focus');
          const seg = type === 'lesson' ? segLessonEls[idx] : segBreakEls[idx];
          if (seg) seg.classList.remove('is-focus');
        });
      };

      groups.forEach((g, gIdx) => {
        if (gIdx > 0 && B[g.start - 1]) {
          const br = B[g.start - 1];
          const bridge = document.createElement('div');
          bridge.className = 'chrono__bridge' + (br.isLong ? ' is-long' : '');
          const brTitle = br.dur >= 20
            ? (isEn ? 'Long break' : 'Велика перерва')
            : (isEn ? 'Break' : 'Перерва');
          const unit = isEn ? 'min' : 'хв';
          bridge.innerHTML = `<span class="chrono__bridge-pill"><i class="fi ${br.dur >= 20 ? 'fi-rr-mug-hot-alt' : 'fi-rr-bell'}"></i>${brTitle} · ${br.dur} ${unit} (${br.S}–${br.E})</span>`;
          chronoTrack.appendChild(bridge);
          breakEls[br.idx] = bridge;
          bindFocus(bridge, 'break', br.idx);
        }

        const row = document.createElement('div');
        row.className = 'chrono__row';

        for (let i = g.start; i < g.end; i++) {
          const l = L[i];
          const card = document.createElement('div');
          card.className = 'c-lesson';
          card.dataset.idx = i;
          const unit = isEn ? 'min' : 'хв';
          const lbl = isEn
            ? (l.n === '0' ? 'Zero lesson' : `Lesson ${l.n}`)
            : (l.n === '0' ? 'Нульовий урок' : `${l.n}-й урок`);
          card.innerHTML = `
            <div class="c-lesson__top">
              <span class="c-lesson__title"><span class="c-lesson__num">${l.n}</span><span class="c-lesson__lbl">${lbl}</span></span>
              <span class="c-lesson__badge" data-default="${l.dur} ${unit}">${l.dur} ${unit}</span>
            </div>
            <div class="c-lesson__time">
              <span class="c-lesson__start">${l.S}</span>
              <span class="c-lesson__sep">—</span>
              <span class="c-lesson__end">${l.E}</span>
            </div>
            <span class="c-lesson__bar"><i></i></span>
          `;
          row.appendChild(card);
          lessonEls[i] = card;
          bindFocus(card, 'lesson', i);

          if (i < g.end - 1 && B[i]) {
            const br = B[i];
            const bNode = document.createElement('div');
            bNode.className = 'c-break' + (br.isLong ? ' is-long' : '');
            bNode.title = isEn ? `Break ${br.dur} min (${br.S}–${br.E})` : `Перерва ${br.dur} хв (${br.S}–${br.E})`;
            bNode.innerHTML = `<span class="c-break__pill">${br.dur}′</span>`;
            row.appendChild(bNode);
            breakEls[i] = bNode;
            bindFocus(bNode, 'break', i);
          }
        }
        chronoTrack.appendChild(row);
      });
    };

    const evalMoment = (nowMin, weekend, isEn, isPreview) => {
      let st = '', sub = '', dotMode = 'off', cur = -1, nxt = -1, curBreak = -1;

      if (weekend && !isPreview) {
        st = isEn ? 'Weekend' : 'Вихідний день';
        sub = isEn ? `Classes resume Monday at ${L[0].S}` : `Чекаємо в понеділок о ${L[0].S}`;
        dotMode = 'off';
      } else if (nowMin < L[0].s) {
        nxt = 0;
        const d = L[0].s - nowMin;
        st = isEn ? 'Before classes start' : 'До початку уроків';
        sub = isEn
          ? `Lesson ${L[0].n} at ${L[0].S} · in ${fmtWait(d, true)}`
          : `${L[0].n}-й урок о ${L[0].S} · через ${fmtWait(d, false)}`;
        dotMode = d <= 60 ? 'break' : 'off';
      } else if (nowMin >= L.at(-1).e) {
        st = isEn ? 'Classes finished' : 'Уроки завершено';
        sub = isEn ? `Shift ended at ${L.at(-1).E}` : `Зміна завершилась о ${L.at(-1).E}`;
        dotMode = 'off';
      } else {
        for (let i = 0; i < L.length; i++) {
          if (nowMin >= L[i].s && nowMin < L[i].e) {
            cur = i;
            const d = L[i].e - nowMin;
            st = isEn ? `Lesson ${L[i].n} in progress` : `Іде ${L[i].n}-й урок`;
            sub = isEn ? `Bell in ${fmtWait(d, true)} (${L[i].E})` : `До дзвінка ${fmtWait(d, false)} (о ${L[i].E})`;
            dotMode = 'on';
            break;
          }
          if (L[i + 1] && nowMin >= L[i].e && nowMin < L[i + 1].s) {
            curBreak = i;
            nxt = i + 1;
            const d = L[i + 1].s - nowMin;
            const isLong = (L[i + 1].s - L[i].e) >= 20;
            st = isLong
              ? (isEn ? 'Long break' : 'Велика перерва')
              : (isEn ? 'Break' : 'Перерва');
            sub = isEn
              ? `Lesson ${L[i + 1].n} at ${L[i + 1].S} · in ${fmtWait(d, true)}`
              : `${L[i + 1].n}-й урок о ${L[i + 1].S} · через ${fmtWait(d, false)}`;
            dotMode = 'break';
            break;
          }
        }
      }
      if (isPreview) {
        st = (isEn ? 'Preview · ' : 'Огляд · ') + st;
      }
      return { st, sub, dotMode, cur, nxt, curBreak };
    };

    const update = () => {
      const isEn = getLangEn();
      const p = Object.fromEntries(fmt.formatToParts(new Date()).map(x => [x.type, x.value]));
      const h = +p.hour % 24, m = +p.minute, s = +p.second;
      const realNow = h * 60 + m + s / 60;
      const weekend = /сб|нд|sat|sun/i.test(p.weekday);

      /* Always keep header top chip synced to real Kyiv time */
      const realState = evalMoment(realNow, weekend, isEn, false);
      const topBellText = $('#topBellText');
      if (topBellText && realState.st) topBellText.textContent = realState.st;
      const topBellDot = $('#topBellDot');
      if (topBellDot) topBellDot.classList.toggle('is-off', realState.dotMode === 'off');

      /* Widget state: either interactive scrub preview or real Kyiv time */
      const isPreview = scrubMin !== null;
      const activeMin = isPreview ? scrubMin : realNow;
      const stObj = isPreview ? evalMoment(activeMin, false, isEn, true) : realState;

      if (livePanel) livePanel.classList.toggle('is-scrubbing', isPreview);
      liveClock.textContent = isPreview
        ? toHHMM(activeMin)
        : `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
      $('#liveState').textContent = stObj.st;
      $('#liveSub').textContent = stObj.sub;

      const dot = $('#liveDot');
      dot.classList.toggle('is-off', !isPreview && stObj.dotMode === 'off');
      dot.classList.toggle('is-break', !isPreview && stObj.dotMode === 'break');

      /* Position ruler cursor */
      const inWindow = (!weekend || isPreview) && activeMin >= dayStart && activeMin <= dayEnd;
      if (chronoWidget) chronoWidget.classList.toggle('is-live-active', inWindow);

      const clampedMin = Math.max(dayStart, Math.min(dayEnd, activeMin));
      const cursorPct = ((clampedMin - dayStart) / daySpan) * 100;
      if (chronoCursor) {
        chronoCursor.style.setProperty('--cursor-pct', `${cursorPct.toFixed(2)}%`);
        const shift = cursorPct < 8 ? '0%' : cursorPct > 92 ? '-100%' : '-50%';
        chronoCursor.style.setProperty('--tag-shift', shift);
      }
      if (chronoCursorTag) {
        if (isPreview) {
          chronoCursorTag.textContent = toHHMM(activeMin);
        } else if (weekend) {
          chronoCursorTag.textContent = isEn ? `MON ${L[0].S}` : `ПН ${L[0].S}`;
        } else if (realNow < dayStart) {
          chronoCursorTag.textContent = isEn ? `START ${L[0].S}` : `СТАРТ ${L[0].S}`;
        } else if (realNow > dayEnd) {
          chronoCursorTag.textContent = isEn ? `END ${L.at(-1).E}` : `КІНЕЦЬ ${L.at(-1).E}`;
        } else {
          chronoCursorTag.textContent = (isEn ? 'NOW · ' : 'ЗАРАЗ · ') + toHHMM(realNow);
        }
      }

      /* Update lesson cards & bar fills */
      const effectiveDoneCheck = !weekend || isPreview;
      L.forEach((l, i) => {
        const isNow = i === stObj.cur;
        const isNext = i === stObj.nxt;
        const isDone = effectiveDoneCheck && activeMin >= l.e;
        const prog = isNow
          ? Math.max(2, Math.min(100, ((activeMin - l.s) / l.dur) * 100))
          : (isDone ? 100 : 0);

        const card = lessonEls[i];
        if (card) {
          card.classList.toggle('is-now', isNow);
          card.classList.toggle('is-next', isNext);
          card.classList.toggle('is-done', isDone);
          card.style.setProperty('--prog', `${prog.toFixed(1)}%`);
          const badge = card.querySelector('.c-lesson__badge');
          if (badge) {
            if (isNow) badge.textContent = isEn ? 'NOW' : 'ЗАРАЗ';
            else if (isNext) badge.textContent = isEn ? 'NEXT' : 'ДАЛІ';
            else badge.textContent = badge.dataset.default;
          }
        }
        const seg = segLessonEls[i];
        if (seg) {
          seg.classList.toggle('is-now', isNow);
          seg.classList.toggle('is-done', isDone);
        }
        const fill = segFillEls[i];
        if (fill) fill.style.width = isNow ? `${prog.toFixed(1)}%` : '0%';
      });

      /* Update break nodes */
      B.forEach((br, i) => {
        const isBrNow = i === stObj.curBreak;
        if (breakEls[i]) breakEls[i].classList.toggle('is-now', isBrNow);
        if (segBreakEls[i]) segBreakEls[i].classList.toggle('is-now', isBrNow);
      });
    };

    /* Interactive scrubbing on ruler */
    if (chronoRuler) {
      const scrubAt = clientX => {
        const rect = chronoRuler.getBoundingClientRect();
        if (!rect.width) return;
        const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
        scrubMin = dayStart + ratio * daySpan;
        chronoRuler.classList.add('is-dragging');
        update();
      };
      const endScrub = () => {
        if (scrubMin === null) return;
        scrubMin = null;
        chronoRuler.classList.remove('is-dragging');
        update();
      };
      chronoRuler.addEventListener('mousemove', e => scrubAt(e.clientX));
      chronoRuler.addEventListener('mouseleave', endScrub);
      chronoRuler.addEventListener('touchstart', e => {
        if (e.touches[0]) scrubAt(e.touches[0].clientX);
      }, { passive: true });
      chronoRuler.addEventListener('touchmove', e => {
        if (e.touches[0]) scrubAt(e.touches[0].clientX);
      }, { passive: true });
      chronoRuler.addEventListener('touchend', endScrub);
      chronoRuler.addEventListener('touchcancel', endScrub);
    }

    /* Magnetic tabs (CodePen QWoKXdo style) */
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      tabs.forEach(tab => {
        tab.addEventListener('pointerenter', () => tab.classList.add('is-magnet'));
        tab.addEventListener('pointermove', e => {
          const r = tab.getBoundingClientRect();
          if (!r.width || !r.height) return;
          const x = ((e.clientX - (r.left + r.width * 0.5)) / (r.width * 0.5));
          const y = ((e.clientY - (r.top + r.height * 0.5)) / (r.height * 0.5));
          tab.style.setProperty('--magnet-x', Math.max(-1, Math.min(1, x)).toFixed(3));
          tab.style.setProperty('--magnet-y', Math.max(-1, Math.min(1, y)).toFixed(3));
        });
        tab.addEventListener('pointerleave', () => {
          tab.classList.remove('is-magnet');
          tab.style.setProperty('--magnet-x', '0');
          tab.style.setProperty('--magnet-y', '0');
        });
      });
    }

      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => {
          tabs.forEach(t => {
            t.classList.remove('is-active');
            t.setAttribute('aria-selected', 'false');
            t.setAttribute('tabindex', '-1');
          });
          tab.classList.add('is-active');
          tab.setAttribute('aria-selected', 'true');
          tab.setAttribute('tabindex', '0');
          tls.forEach(tl => tl.classList.remove('is-active'));

          activeTl = $('#' + tab.dataset.target) || tls[0];
          activeTl.classList.add('is-active');
          scrubMin = null;
          buildChrono();
          update();
        });
        tab.addEventListener('keydown', e => {
          if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
          e.preventDefault();
          const next = tabs[(idx + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
          next.focus();
          next.click();
        });
      });

    window.addEventListener('langchange', () => {
      buildChrono();
      update();
    });

    buildChrono();
    update();
    setInterval(update, 15000);
  }

  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();

  /* Facebook Page Plugin — built from #fbEmbed[data-fb-page].
     Only Facebook *Pages* can be embedded; with an empty attribute the
     designed fallback (#fbFallback) stays visible. */
  const fbBox = $('#fbEmbed');
  const fbPage = fbBox && (fbBox.dataset.fbPage || '').trim();
  if (fbBox && fbPage) {
    const H = 600;
    let lastKey = '';
    const build = () => {
      const w = Math.max(280, Math.min(500, Math.floor(fbBox.clientWidth || 500)));
      const locale = document.documentElement.lang === 'en' ? 'en_US' : 'uk_UA';
      const key = w + locale;
      if (key === lastKey) return;
      lastKey = key;
      const qs = new URLSearchParams({
        href: fbPage, tabs: 'timeline', width: w, height: H, locale,
        small_header: 'false', adapt_container_width: 'true',
        hide_cover: 'false', show_facepile: 'true'
      });
      let frame = $('iframe', fbBox);
      if (!frame) {
        frame = document.createElement('iframe');
        frame.title = 'Facebook';
        frame.loading = 'lazy';
        frame.setAttribute('scrolling', 'no');
        frame.setAttribute('allow', 'encrypted-media; picture-in-picture; web-share');
        fbBox.appendChild(frame);
        fbBox.classList.add('has-frame');
      }
      frame.width = w; frame.height = H;
      frame.src = 'https://www.facebook.com/plugins/page.php?' + qs;
    };
    const fbIo = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) {
        fbIo.disconnect();
        build();
        let t;
        addEventListener('resize', () => { clearTimeout(t); t = setTimeout(build, 300); }, { passive: true });
        addEventListener('langchange', build);
      }
    }, { rootMargin: '400px 0px' });
    fbIo.observe(fbBox);
  }

  /* 3D tilt & sheen for social buttons (.comm-btn) */
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    $$('.comm-btn').forEach(btn => {
      btn.addEventListener('mousemove', e => {
        const r = btn.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const x = Math.max(0, Math.min(100, ((e.clientX - r.left) / r.width) * 100));
        const y = Math.max(0, Math.min(100, ((e.clientY - r.top) / r.height) * 100));
        btn.style.setProperty('--x', x.toFixed(1));
        btn.style.setProperty('--y', y.toFixed(1));
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.setProperty('--x', '50');
        btn.style.setProperty('--y', '50');
      });
    });
  }

  /* Scroll to top button */
  const scrollBtn = document.createElement('button');
  scrollBtn.type = 'button';
  scrollBtn.className = 'scroll-top-btn';
  scrollBtn.id = 'scrollTopBtn';
  scrollBtn.setAttribute('data-i18n-aria', 'scroll_top_aria');
  scrollBtn.setAttribute('data-i18n-title', 'scroll_top_aria');
  scrollBtn.setAttribute('aria-label', 'Повернутися нагору');
  scrollBtn.setAttribute('title', 'Нагору');
  scrollBtn.hidden = true;
  scrollBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(scrollBtn);

  const toggleScrollBtn = () => {
    const show = window.scrollY > 400;
    if (show) {
      scrollBtn.hidden = false;
      scrollBtn.classList.add('is-visible');
    } else {
      scrollBtn.classList.remove('is-visible');
      scrollBtn.hidden = true;
    }
  };
  addEventListener('scroll', toggleScrollBtn, { passive: true });
  toggleScrollBtn();

  scrollBtn.addEventListener('click', () => {
    const instant = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a11y');
    window.scrollTo({ top: 0, behavior: instant ? 'auto' : 'smooth' });
  });
})();

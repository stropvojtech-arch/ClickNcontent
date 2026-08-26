/* Shared page behaviour for the Manus-designed pages: mobile nav, the logo
   marquee, the accordion, and the hover/sound handling on the videos. Every
   block is guarded, so a page that has none of these elements is a no-op. */
(function () {
  // --- mobile nav ---
  var menuButton = document.getElementById('menuButton');
  var mobileNav = document.getElementById('mobileNav');
  // pulled out of the click handler because the call sheet has to be able to
  // close the nav too — its trigger sits inside the nav on mobile
  var setMenu = function (open) {
    mobileNav.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Luk menu' : 'Åbn menu');
    menuButton.innerHTML = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><use href="#' + (open ? 'ic-x' : 'ic-menu') + '"/></svg>';
  };
  if (menuButton && mobileNav) menuButton.addEventListener('click', function () {
    setMenu(mobileNav.hidden);
  });

  // --- marquees: duplicate the track so translateX(-50%) loops seamlessly ---
  // (the client logos on the front page, the behind-the-scenes strip on Om os)
  document.querySelectorAll('[data-marquee]').forEach(function (track) {
    track.innerHTML += track.innerHTML;
  });

  // --- values accordion (Manus faq markup) ---
  var ICON_PLUS = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><use href="#ic-plus"/></svg>';
  var ICON_X = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><use href="#ic-x"/></svg>';
  var items = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  function paint() {
    items.forEach(function (item) {
      var open = item.classList.contains('is-open');
      item.querySelector('button').setAttribute('aria-expanded', String(open));
      item.querySelector('.faq-icon').innerHTML = open ? ICON_X : ICON_PLUS;
      item.querySelector('.faq-answer').hidden = !open;
    });
  }
  items.forEach(function (item) {
    item.querySelector('button').addEventListener('click', function () {
      var wasOpen = item.classList.contains('is-open');
      items.forEach(function (other) { other.classList.remove('is-open'); });
      if (!wasOpen) item.classList.add('is-open');
      paint();
    });
  });
  paint();

  // --- hover-to-play videos (reel tiles, the Lumant case row) ---
  // the hero panel is deliberately not in this list: it has explicit play and
  // sound buttons now, and hover-play would fight them — moving the pointer off
  // the panel to reach the chart would silently undo the click you just made.
  document.querySelectorAll('.reel-frame, .case-image').forEach(function (shell) {
    var video = shell.querySelector('video');
    if (!video) return;
    shell.addEventListener('mouseenter', function () { video.play().catch(function () {}); });
    shell.addEventListener('mouseleave', function () {
      // load() is what rewinds to the poster instead of freezing on a mid-shot
      // frame, but it also empties the element's task queue — so any volumechange
      // the visitor just triggered is discarded and the controls stop matching the
      // video. Save the sound state across the reload and re-fire the event by hand.
      var wasMuted = video.muted;
      var level = video.volume;
      video.pause();
      video.load();
      video.muted = wasMuted;
      video.volume = level;
      video.dispatchEvent(new Event('volumechange'));
    });
  });

  // --- sound group: one implementation, used by the hero panel and every reel ---
  // The controls never set their own state; they act on the video and let the
  // play/pause/volumechange events repaint. That way the icons stay truthful if
  // playback is stopped by something else (autoplay policy, tab going hidden, the
  // pointer leaving a reel tile).
  var wireSound = function (shell) {
    var video = shell.querySelector('video');
    var muteBtn = shell.querySelector('.video-mute');
    var volSlider = shell.querySelector('.video-vol');
    if (!video || !muteBtn || !volSlider) return;

    var syncMute = function () {
      shell.classList.toggle('is-muted', video.muted);
      muteBtn.setAttribute('aria-label', video.muted ? 'Slå lyd til' : 'Slå lyd fra');
      // muted reads as zero on the slider even though .volume is untouched, so the
      // control never claims there is sound coming out when there isn't
      var shown = video.muted ? 0 : video.volume;
      volSlider.value = shown;
      volSlider.style.setProperty('--fill', (shown * 100) + '%');
    };

    volSlider.addEventListener('input', function () {
      var level = parseFloat(volSlider.value);
      video.volume = level;
      // dragging to the far left is the same intent as pressing mute, and it has
      // to set .muted too or the button would still show "sound on"
      video.muted = level === 0;
      if (!video.muted && video.paused) video.play().catch(function () {});
    });
    // unmuting a video that was never started is a dead end, so sound implies play
    muteBtn.addEventListener('click', function () {
      video.muted = !video.muted;
      // if the slider was dragged all the way down, unmuting alone would still be
      // silent — give it a level back so the button always does something audible
      if (!video.muted && video.volume === 0) video.volume = 1;
      if (!video.muted && video.paused) video.play().catch(function () {});
    });

    video.addEventListener('volumechange', syncMute);
    syncMute();
  };

  // The reel tiles get the same group built for them rather than repeated six
  // times in the markup — it is inert without this script anyway.
  var SOUND_GROUP =
    '<div class="video-sound">' +
      '<input class="video-vol" type="range" min="0" max="1" step="0.05" value="1" aria-label="Lydstyrke">' +
      '<button type="button" class="video-btn video-mute" aria-label="Slå lyd til">' +
        '<svg class="ico ico-muted" viewBox="0 0 24 24" aria-hidden="true">' +
          '<path d="M11 4.5 6.3 8.8H3v6.4h3.3L11 19.5z"/>' +
          '<path d="m15.8 9.6 4.4 4.8M20.2 9.6l-4.4 4.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
        '</svg>' +
        '<svg class="ico ico-sound" viewBox="0 0 24 24" aria-hidden="true">' +
          '<path d="M11 4.5 6.3 8.8H3v6.4h3.3L11 19.5z"/>' +
          '<path d="M14.6 9.1a4.1 4.1 0 0 1 0 5.8M17.4 6.3a8 8 0 0 1 0 11.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' +
        '</svg>' +
      '</button>' +
    '</div>';

  // the case pages reuse .reel-frame to hold a still, and a volume slider over a
  // photograph is a control that cannot do anything — so the group is built only
  // where there is actually a video to control
  document.querySelectorAll('.reel-frame').forEach(function (frame) {
    if (!frame.querySelector('video')) return;
    frame.insertAdjacentHTML('beforeend', SOUND_GROUP);
    wireSound(frame);
  });

  // --- hero video: the sound group plus its own play/pause button ---
  var heroPanel = document.querySelector('.hero-video');
  if (heroPanel) {
    wireSound(heroPanel);

    var heroVid = heroPanel.querySelector('video');
    var playBtn = heroPanel.querySelector('.video-play');
    var syncPlay = function () {
      heroPanel.classList.toggle('is-playing', !heroVid.paused);
      playBtn.setAttribute('aria-label', heroVid.paused ? 'Afspil video' : 'Sæt video på pause');
    };

    playBtn.addEventListener('click', function () {
      if (heroVid.paused) heroVid.play().catch(function () {}); else heroVid.pause();
    });

    heroVid.addEventListener('play', syncPlay);
    heroVid.addEventListener('pause', syncPlay);
    syncPlay();
  }

  // --- overlays (team bios, the booking calendar) ---
  // <dialog>.showModal() already gives the scrim, the focus trap, Escape and the
  // inert background, so there is nothing here but open and close.
  document.querySelectorAll('[data-sheet]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      var sheet = document.getElementById(trigger.getAttribute('data-sheet'));
      if (!sheet) return;
      // the mobile nav is a full-screen panel; left open it would still be there
      // behind the sheet, and still there again once the sheet is dismissed
      if (mobileNav && !mobileNav.hidden) setMenu(false);
      sheet.showModal();
    });
  });
  document.querySelectorAll('[data-sheet-close]').forEach(function (button) {
    button.addEventListener('click', function () { button.closest('dialog').close(); });
  });
  // clicking the backdrop: the dialog element itself is the only thing behind the
  // sheet body, so a click that lands on it and not on a child is a click outside
  document.querySelectorAll('dialog.sheet').forEach(function (sheet) {
    sheet.addEventListener('click', function (event) {
      if (event.target === sheet) sheet.close();
    });
  });

  // --- contact form ---
  // ===================================================================
  // HANDOVER: this is the only line to change to make the form live.
  //
  // Put the receiving URL here and every form on the site starts POSTing
  // to it as multipart/form-data, with the field names below:
  //
  //   navn  telefon  email  virksomhed  besked  samtykke
  //
  // It is written to work as-is with a form service (Formspree, Web3Forms,
  // Basin) or with any own endpoint that accepts a POST. Leave it empty and
  // the form stays in demo mode: it validates for real, plays the sending
  // state, then resets — useful for showing the site, useless for capturing
  // a lead, so this must be filled in before the site takes real traffic.
  // ===================================================================
  var FORM_ENDPOINT = '';

  var forms = document.querySelectorAll('.cnc-form');
  forms.forEach(function (form) {
    var flag = function (name, bad) {
      var message = form.querySelector('.field-error[data-for="' + name + '"]');
      if (message) message.classList.toggle('is-shown', bad);
      var field = form.elements[name];
      if (field && field.type !== 'checkbox') field.classList.toggle('is-invalid', bad);
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var value = function (name) { return (form.elements[name].value || '').trim(); };
      var problems = {
        navn: !value('navn'),
        telefon: !value('telefon'),
        email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email')),
        samtykke: !form.elements.samtykke.checked
      };
      Object.keys(problems).forEach(function (name) { flag(name, problems[name]); });
      if (Object.keys(problems).some(function (name) { return problems[name]; })) return;

      var button = form.querySelector('button[type="submit"]');
      var label = button.innerHTML;
      var note = form.querySelector('.form-note');
      var noteLabel = note ? note.innerHTML : '';
      button.disabled = true;
      button.textContent = 'Sender...';

      var done = function (ok) {
        button.disabled = false;
        button.innerHTML = label;
        if (ok) form.reset();
        // the visitor needs to know whether their details actually left the
        // page, and the note under the button is the only place already
        // reserved for saying so
        if (note) {
          note.innerHTML = ok
            ? 'Tak — vi har modtaget din henvendelse og ringer inden for 2 hverdage.'
            : 'Beskeden kunne ikke sendes. Prøv igen, eller skriv til kontakt@clickncontent.dk.';
          note.classList.toggle('is-error', !ok);
          window.setTimeout(function () {
            note.innerHTML = noteLabel;
            note.classList.remove('is-error');
          }, 6000);
        }
      };

      if (!FORM_ENDPOINT) {
        window.setTimeout(function () { done(true); }, 1200);
        return;
      }

      window.fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      }).then(function (response) {
        done(response.ok);
      }).catch(function () {
        done(false);
      });
    });

    // clear a field's error the moment the visitor starts fixing it
    form.querySelectorAll('input, textarea').forEach(function (field) {
      field.addEventListener('input', function () { flag(field.name, false); });
      field.addEventListener('change', function () { flag(field.name, false); });
    });
  });
})();

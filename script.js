/* LOMA RECORDS — INTERACTIVE LANDING PAGE
   No framework and no build step required.
   All content and visual details can be edited in index.html / styles.css.
*/
(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Top scroll-progress line and currently active navigation item.
  const progress = $('#scrollProgress');
  let scrollScheduled = false;
  const updateScroll = () => {
    const total = Math.max(document.documentElement.scrollHeight - innerHeight, 1);
    progress.style.width = Math.min(100, (scrollY / total) * 100) + '%';
    scrollScheduled = false;
  };
  addEventListener('scroll', () => {
    if (!scrollScheduled) { requestAnimationFrame(updateScroll); scrollScheduled = true; }
  }, { passive: true });
  updateScroll();

  // Collapsible mobile menu. Links point to landing-page sections only.
  const menuBtn = $('#menuToggle');
  const nav = $('#mainNav');
  menuBtn.addEventListener('click', () => {
    const opening = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', opening);
    menuBtn.setAttribute('aria-expanded', String(opening));
    menuBtn.setAttribute('aria-label', opening ? 'Close navigation' : 'Open navigation');
  });
  $$('[data-nav]').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open navigation');
  }));
  const navAnchors = $$('[data-nav]');
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) navAnchors.forEach(a => a.classList.toggle('active', a.hash === '#' + entry.target.id));
    });
  }, { rootMargin: '-25% 0px -55% 0px', threshold: 0 });
  ['explore', 'artists', 'music', 'shop'].forEach(id => sectionObserver.observe(document.getElementById(id)));

  // Reveal animations on scroll. Everything remains visible with reduced motion.
  if (!motionReduced && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: .08, rootMargin: '0px 0px -25px 0px' });
    $$('.reveal').forEach((node, i) => {
      if (node.classList.contains('artist-card')) node.style.transitionDelay = (($$('.artist-card').indexOf(node) % 3) * 90) + 'ms';
      revealObserver.observe(node);
    });
  } else $$('.reveal').forEach(node => node.classList.add('is-visible'));

  // The hero record spins automatically without a pause/play interaction.
  // It remains a decorative display instead of an unnecessary button.

  // Gentle parallax, only on pointer devices and when not reduced-motion.
  const heroArt = $('#heroArt');
  const heroVinyl = $('#heroVinyl');
  if (!motionReduced && matchMedia('(pointer:fine)').matches) {
    let queued = false, dx = 0, dy = 0;
    heroArt.addEventListener('pointermove', event => {
      const r = heroArt.getBoundingClientRect();
      dx = ((event.clientX - r.left) / r.width - .5) * 14;
      dy = ((event.clientY - r.top) / r.height - .5) * 14;
      if (!queued) {
        queued = true;
        requestAnimationFrame(() => { heroVinyl.style.translate = `${dx}px ${dy}px`; queued = false; });
      }
    }, {passive:true});
    heroArt.addEventListener('pointerleave', () => { heroVinyl.style.translate = '0px 0px'; });
  }

  const artists = {
    linda: {
      name: 'LINDA JONES', photo: 'assets/linda-jones.webp',
      description: 'An unmistakable soul voice with the emotional power to stop a room. Linda Jones recorded her signature hit “Hypnotized” for Loma in 1967.',
      note: 'FEATURED RECORD / HYPNOTIZED · 1967'
    },
    lorraine: {
      name: 'LORRAINE ELLISON', photo: 'assets/lorraine-ellison.webp',
      description: 'Known for her dramatic vocal intensity, Lorraine Ellison brought remarkable power and feeling to the soul and R&B records of her era.',
      note: 'FEATURED ARTIST / LOMA RECORDS'
    },
    bobby: {
      name: 'BOBBY FREEMAN', photo: 'assets/bobby-freeman.webp',
      description: 'A singer and songwriter associated with the West Coast rhythm-and-blues scene, Bobby Freeman also released recordings on the Loma label.',
      note: 'FEATURED ARTIST / LOMA RECORDS'
    }
  };

  // Click on an artist card for a fuller archival portrait and caption.
  const artistDialog = $('#artistDialog');
  const closeArtist = () => { if (artistDialog.open) artistDialog.close(); };
  $$('.artist-card').forEach(card => card.addEventListener('click', () => {
    const artist = artists[card.dataset.artist];
    $('#dialogTitle').textContent = artist.name;
    $('#dialogPhoto').src = artist.photo;
    $('#dialogPhoto').alt = 'Archival publicity photo of ' + artist.name;
    $('#dialogText').textContent = artist.description;
    $('#dialogTrack').textContent = artist.note;
    artistDialog.showModal();
  }));
  $('#dialogClose').addEventListener('click', closeArtist);
  $('#dialogBack').addEventListener('click', closeArtist);
  artistDialog.addEventListener('click', e => { if (e.target === artistDialog) closeArtist(); });

  // Visual record selector changes copy. There is deliberately NO unlicensed audio playback.
  const trackNames = {
    linda: { name:'LINDA JONES', info:'HYPNOTIZED · 1967', num:'01' },
    lorraine: { name:'LORRAINE ELLISON', info:'LOMA RECORDINGS', num:'02' },
    bobby: { name:'BOBBY FREEMAN', info:'LOMA RECORDINGS', num:'03' }
  };
  const musicDisc = $('#musicDisc');
  let discTimer;
  $$('.track-option').forEach(btn => btn.addEventListener('click', () => {
    const data = trackNames[btn.dataset.track];
    $$('.track-option').forEach(b => { const active = b === btn; b.classList.toggle('active', active); b.setAttribute('aria-pressed', String(active)); });
    $('#selectedTrackName').textContent = data.name;
    $('#selectedTrackInfo').textContent = data.info;
    $('.music-label span:first-child').textContent = 'ON THE DECK / ' + data.num;
    if (!motionReduced) {
      musicDisc.classList.remove('is-swapping');
      void musicDisc.offsetWidth;
      musicDisc.classList.add('is-swapping');
      clearTimeout(discTimer);
      discTimer = setTimeout(() => musicDisc.classList.remove('is-swapping'), 650);
    }
  }));

  // Keep both animations light: play the videos only when visible.
  const smallVideos = [$('#bannerVideo'), $('#posterVideo')];
  if ('IntersectionObserver' in window) {
    const videoObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target;
        if (entry.isIntersecting && !motionReduced) {
          const playAttempt = video.play();
          if (playAttempt && typeof playAttempt.catch === 'function') playAttempt.catch(() => {});
        } else video.pause();
      }
    }, { threshold: .12 });
    smallVideos.forEach(v => videoObserver.observe(v));
  }

  // Pause the little animations if the entire browser tab is hidden.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      smallVideos.forEach(v => v.pause());
    }
  });
})();

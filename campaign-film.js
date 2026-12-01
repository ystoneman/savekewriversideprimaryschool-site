'use strict';
(() => {
  const section = document.getElementById('campaign-film');
  if (!section) return;
  function openSharedFilm(event) {
    if (window.location.hash !== '#campaign-film') return;
    section.open = true;
    if (!event) return;
    // WebKit can return to the top when fragment navigation follows a Back handoff.
    requestAnimationFrame(() => {
      if (window.location.hash === '#campaign-film' && window.scrollY === 0) {
        section.scrollIntoView({block:'start',behavior:'instant'});
      }
    });
  }
  openSharedFilm();
  window.addEventListener('hashchange', openSharedFilm);
  let video;
  section.addEventListener('toggle', () => {
    if (!section.open) video?.pause();
  });
  const template = document.getElementById('film-video-template');
  const fallback = document.getElementById('film-poster-link');
  const portraitFallback = document.getElementById('film-portrait-link');
  const player = section.querySelector('.film-player');
  const status = document.getElementById('film-status');
  const recovery = document.getElementById('film-recovery');
  const download = document.getElementById('film-download');
  const portraitDownload = document.getElementById('film-portrait-download');
  const narrow = window.matchMedia('(max-width:700px)');
  const formats = {
    landscape: {link:download, poster:fallback.querySelector('img').getAttribute('src'), width:1920, height:1080},
    portrait: {link:portraitDownload, poster:portraitFallback.querySelector('img').getAttribute('src'), width:1080, height:1350},
  };
  const shareTrigger = document.getElementById('film-share-trigger');
  const shareFallback = document.getElementById('film-share-fallback');
  const shareURL = document.getElementById('film-share-url');
  const shareStatus = document.getElementById('film-share-status');
  const shareCopy = document.getElementById('film-share-copy');
  shareTrigger.hidden = false;
  shareCopy.hidden = false;
  function manualShare() {
    shareFallback.open = true;
    shareStatus.textContent = 'Select and copy the video link.';
    shareURL.focus();
    shareURL.select();
  }
  async function copyVideoLink() {
    if (!navigator.clipboard?.writeText) { manualShare(); return; }
    try {
      await navigator.clipboard.writeText(shareURL.value);
      shareStatus.textContent = 'Video link copied.';
    } catch { manualShare(); }
  }
  shareCopy.addEventListener('click', copyVideoLink);
  shareTrigger.addEventListener('click', async () => {
    if (shareTrigger.disabled) return;
    shareTrigger.disabled = true;
    shareStatus.textContent = '';
    try {
      if (navigator.share) {
        try { await navigator.share({title:'Keep Kew Riverside open — narrated by Ram',url:shareURL.value}); }
        catch (error) { if (error.name !== 'AbortError') manualShare(); }
      } else await copyVideoLink();
    } finally {
      shareTrigger.disabled = false;
    }
  });
  const play = document.createElement('button');
  play.type = 'button';
  play.className = 'film-poster';
  play.id = 'film-play';
  play.setAttribute('aria-label', 'Play the campaign video, narrated by Ram, 1 minute 26 seconds');
  play.setAttribute('aria-describedby', 'film-context');
  play.append(...fallback.cloneNode(true).childNodes);
  const picture = document.createElement('picture');
  const source = document.createElement('source');
  source.media = '(max-width:700px)';
  source.srcset = formats.portrait.poster;
  picture.append(source, play.querySelector('img'));
  play.prepend(picture);
  fallback.replaceWith(play);
  portraitFallback.remove();
  function failed() {
    if (!video || video.hidden) return;
    play.hidden = false;
    video.hidden = true;
    // A rejected source stays failed until explicitly reset. Retry must make a
    // fresh request, rather than calling play() again on that failed resource.
    video.removeAttribute('src');
    video.load();
    delete player.dataset.format;
    recovery.hidden = false;
    status.textContent = 'Playback could not start. Try Play again, or open the video below.';
    status.hidden = false;
    play.focus();
  }
  play.addEventListener('click', () => {
    if (!video) {
      video = template.content.firstElementChild.cloneNode(true);
      player.insertBefore(video, play);
      video.addEventListener('error', failed);
    }
    status.hidden = true;
    recovery.hidden = true;
    play.hidden = true;
    video.hidden = false;
    if (!video.hasAttribute('src')) {
      const format = narrow.matches ? 'portrait' : 'landscape';
      const selected = formats[format];
      video.width = selected.width;
      video.height = selected.height;
      video.poster = selected.poster;
      player.dataset.format = format;
      video.src = selected.link.getAttribute('href');
    }
    video.focus();
    const attempt = video.play();
    if (attempt) attempt.catch(failed);
  });
})();

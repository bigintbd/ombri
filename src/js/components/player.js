/**
 * Video player, switched on by a data attribute: Ombri's own controls over a plain <video>.
 *
 *   <div class="player" data-player>
 *     <video controls preload="metadata" poster="media/hills-poster.webp" playsinline>
 *       <source src="media/hills.webm" type="video/webm"><source src="media/hills.mp4" type="video/mp4">
 *       <track kind="captions" src="captions.vtt" srclang="en" label="English">   (optional)
 *     </video>
 *   </div>
 *
 * The browser's own controls stay in the markup for pages without scripts; the player takes them away and adds a
 * play button in the middle and a bar with play, the time, a seek slider, sound, speed, captions (when the video
 * has a captions track), picture-in-picture (where the browser has it) and full screen. While the video plays, the
 * bar hides after a moment without the pointer or the keyboard, and comes back on the next move.
 *
 * Keys, when focus is in the player: Space or K play and pause, the left and right arrows step 5 seconds back and
 * forward (the other way round in right-to-left pages), Home and End jump to the start and the end, M mutes, F
 * toggles full screen and C toggles captions. "ombri:player" fires on the player with detail { playing, time }.
 *
 * Icons used here: i-play i-pause i-volume-2 i-volume-x i-maximize i-minimize i-picture-in-picture-2 i-captions
 */
import { $, html, icon } from '../core/dom.js';
import { t } from '../core/i18n.js';

const SPEEDS = [0.5, 1, 1.25, 1.5, 2];

/** The time as m:ss, or h:mm:ss for an hour or more */
function clock(s) {
  if (!Number.isFinite(s)) s = 0;
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = String(Math.floor(s % 60)).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
}

function build(box) {
  const v = $('video', box);
  if (!v || box.dataset.playerOn) return;
  box.dataset.playerOn = '1';
  v.controls = false;
  v.removeAttribute('controls');
  if (!v.hasAttribute('tabindex')) v.tabIndex = -1;
  const track = v.textTracks && v.textTracks.length ? v.textTracks[0] : null;
  const pip = 'pictureInPictureEnabled' in document && document.pictureInPictureEnabled && !v.disablePictureInPicture;
  const full = !!(box.requestFullscreen || box.webkitRequestFullscreen);

  const ui = html`<button type="button" class="pl-big" data-pl="play" aria-label="${t('player.play')}">${icon('play', '')}</button>
    <div class="pl-bar">
      <button type="button" class="pl-b" data-pl="play" aria-label="${t('player.play')}">${icon('play')}</button>
      <span class="pl-time tn" aria-hidden="true"><span data-pl-now>0:00</span> / <span data-pl-len>0:00</span></span>
      <input type="range" class="pl-seek" min="0" max="1000" step="1" value="0" aria-label="${t('player.seek')}" />
      <span class="pl-vol">
        <button type="button" class="pl-b" data-pl="mute" aria-pressed="false" aria-label="${t('player.mute')}">${icon('volume-2')}</button>
        <input type="range" class="pl-volume" min="0" max="100" step="5" value="100" aria-label="${t('player.volume')}" />
      </span>
      <button type="button" class="pl-b pl-speed tn" data-pl="speed" aria-label="${t('player.speed', { n: '1×' })}">1×</button>
      ${track ? html`<button type="button" class="pl-b" data-pl="cc" aria-pressed="false" aria-label="${t('player.captions')}">${icon('captions')}</button>` : ''}
      ${pip ? html`<button type="button" class="pl-b pl-pip" data-pl="pip" aria-label="${t('player.pip')}">${icon('picture-in-picture-2')}</button>` : ''}
      ${full ? html`<button type="button" class="pl-b" data-pl="full" aria-label="${t('player.full')}">${icon('maximize')}</button>` : ''}
    </div>`;
  box.append(ui);

  const seek = $('.pl-seek', box);
  const vol = $('.pl-volume', box);
  const now = $('[data-pl-now]', box);
  const len = $('[data-pl-len]', box);
  const playBtns = box.querySelectorAll('[data-pl="play"]');
  const muteBtn = $('[data-pl="mute"]', box);
  const speedBtn = $('[data-pl="speed"]', box);
  const ccBtn = $('[data-pl="cc"]', box);
  const fullBtn = $('[data-pl="full"]', box);
  if (track) track.mode = 'hidden';

  const fire = () =>
    box.dispatchEvent(new CustomEvent('ombri:player', { bubbles: true, detail: { playing: !v.paused, time: v.currentTime } }));

  function setPlayState() {
    const playing = !v.paused && !v.ended;
    box.classList.toggle('is-playing', playing);
    playBtns.forEach((b) => {
      b.setAttribute('aria-label', t(playing ? 'player.pause' : 'player.play'));
      $('use', b).setAttribute('href', playing ? '#i-pause' : '#i-play');
    });
    wake();
  }

  function setTime() {
    now.textContent = clock(v.currentTime);
    len.textContent = clock(v.duration);
    if (!seeking) seek.value = v.duration ? Math.round((v.currentTime / v.duration) * 1000) : 0;
    seek.style.setProperty('--fill', `${seek.value / 10}%`);
    seek.setAttribute('aria-valuetext', `${clock(v.currentTime)} / ${clock(v.duration)}`);
  }

  function setSound() {
    const off = v.muted || v.volume === 0;
    muteBtn.setAttribute('aria-pressed', String(off));
    muteBtn.setAttribute('aria-label', t(off ? 'player.unmute' : 'player.mute'));
    $('use', muteBtn).setAttribute('href', off ? '#i-volume-x' : '#i-volume-2');
    vol.value = off ? 0 : Math.round(v.volume * 100);
    vol.style.setProperty('--fill', `${vol.value}%`);
  }

  const toggle = () => (v.paused || v.ended ? v.play() : v.pause());
  const step = (s) => {
    v.currentTime = Math.min(Math.max(0, v.currentTime + s), v.duration || 0);
  };

  function toggleFull() {
    const el = document.fullscreenElement || document.webkitFullscreenElement;
    if (el) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else (box.requestFullscreen || box.webkitRequestFullscreen).call(box);
  }

  // the bar hides while the video plays and nothing moves, and comes back on any pointer move or key
  let idle = 0;
  function wake() {
    box.classList.remove('is-idle');
    clearTimeout(idle);
    if (!v.paused && !box.querySelector('.pl-bar :focus-visible')) idle = setTimeout(() => box.classList.add('is-idle'), 2500);
  }

  let seeking = false;
  seek.addEventListener('input', () => {
    seeking = true;
    if (v.duration) v.currentTime = (seek.value / 1000) * v.duration;
    setTime();
  });
  seek.addEventListener('change', () => (seeking = false));
  vol.addEventListener('input', () => {
    v.volume = vol.value / 100;
    v.muted = v.volume === 0;
  });

  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pl]');
    if (!b) {
      if (e.target === v) toggle();
      return;
    }
    const a = b.dataset.pl;
    if (a === 'play') toggle();
    else if (a === 'mute') {
      if (v.muted || v.volume === 0) {
        v.muted = false;
        if (v.volume === 0) v.volume = 1;
      } else v.muted = true;
    } else if (a === 'speed') {
      const next = SPEEDS[(SPEEDS.indexOf(v.playbackRate) + 1) % SPEEDS.length];
      v.playbackRate = next;
      speedBtn.textContent = `${next}×`;
      speedBtn.setAttribute('aria-label', t('player.speed', { n: `${next}×` }));
    } else if (a === 'cc' && track) {
      track.mode = track.mode === 'showing' ? 'hidden' : 'showing';
      ccBtn.setAttribute('aria-pressed', String(track.mode === 'showing'));
    } else if (a === 'pip') {
      (document.pictureInPictureElement ? document.exitPictureInPicture() : v.requestPictureInPicture()).catch(() => {});
    } else if (a === 'full') toggleFull();
  });

  box.addEventListener('dblclick', (e) => {
    if (e.target === v && full) toggleFull();
  });

  box.addEventListener('keydown', (e) => {
    if (e.target.matches('input[type="range"]') && /Arrow|Home|End|Page/.test(e.key)) return; // the slider moves itself
    const rtl = getComputedStyle(box).direction === 'rtl';
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    const map = {
      ' ': toggle,
      k: toggle,
      ArrowLeft: () => step(rtl ? 5 : -5),
      ArrowRight: () => step(rtl ? -5 : 5),
      Home: () => (v.currentTime = 0),
      End: () => (v.currentTime = v.duration || 0),
      m: () => muteBtn.click(),
      f: () => full && toggleFull(),
      c: () => ccBtn && ccBtn.click(),
    };
    if (!map[k] || (k === ' ' && e.target.closest('button'))) return wake();
    e.preventDefault();
    map[k]();
    wake();
  });

  box.addEventListener('pointermove', wake);
  box.addEventListener('focusin', wake);
  box.addEventListener('pointerleave', () => !v.paused && box.classList.add('is-idle'));
  ['play', 'pause', 'ended'].forEach((n) => v.addEventListener(n, () => (setPlayState(), fire())));
  ['timeupdate', 'durationchange', 'loadedmetadata', 'seeked'].forEach((n) => v.addEventListener(n, setTime));
  v.addEventListener('volumechange', setSound);
  const onFull = () => {
    const on = (document.fullscreenElement || document.webkitFullscreenElement) === box;
    box.classList.toggle('is-full', on);
    if (fullBtn) {
      fullBtn.setAttribute('aria-label', t(on ? 'player.exitFull' : 'player.full'));
      $('use', fullBtn).setAttribute('href', on ? '#i-minimize' : '#i-maximize');
    }
  };
  document.addEventListener('fullscreenchange', onFull);
  document.addEventListener('webkitfullscreenchange', onFull);

  setPlayState();
  setTime();
  setSound();
}

/** Switches on every [data-player] inside scope, here and in markup added later through Ombri.enhance */
export function initPlayers(scope = document) {
  scope.querySelectorAll('[data-player]').forEach(build);
}

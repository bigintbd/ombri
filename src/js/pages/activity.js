/**
 * Activity feed (Pages > Activity feed): a team social feed with sample posts from the Northwind team
 * (apps/team.js). The composer counts what is left of 500 characters, picks who sees the post, adds product
 * photos and a two-choice poll, and puts the new post on top. Each post has a like button with its count,
 * comments that open under it with a reply box, a share button that copies the post's link, and a bookmark;
 * a poll takes one vote and shows the results. The view switch, the topics and the people you follow filter
 * the feed. Loads after js/ombri.min.js.
 *
 * Icons used here: i-heart i-message-circle i-share-2 i-bookmark i-megaphone i-cake i-party-popper i-user-plus
 * i-user-check i-hash i-x i-image i-chart-bar i-send i-users i-map-pin i-calendar i-history
 */
import { TODAY, PRODUCTS, art, plural, when } from '../apps/shop.js';
import { TEAM, ME, person, face, role } from '../apps/team.js';

const { dom, toast, shapes } = window.Ombri;
const { $, $$, html, render, icon, fmt } = dom;

const H = 3600000;
const at = (h) => new Date(TODAY.getTime() + 17 * H - h * H);
const pics = (...skus) => skus.map((s) => PRODUCTS.find((p) => p.sku === s) || PRODUCTS[0]);

// sample posts: who wrote it, how long ago (hours), the text, and what comes with it
const POSTS = [
  {
    id: 'p8',
    by: 'u12',
    h: 1.5,
    news: true,
    text: 'The spring catalogue shoot is booked for January 14 and 15 at the Leeds studio. If you would like a product in it, add it to the shared list by Friday. #spring',
    likes: 24,
    comments: [
      ['u4', 'Adding the new linen range now.', 1],
      ['u2', 'Can we include the ceramic bowls? They sold out twice in December.', 0.6],
    ],
  },
  {
    id: 'p7',
    by: 'u7',
    h: 3,
    text: 'Rotterdam packed 412 orders yesterday, our best day so far. Thank you to everyone who stayed late. #warehouse #team',
    photos: pics('NW-3301', 'NW-1042', 'NW-7004'),
    likes: 41,
    comments: [['u1', 'Brilliant work, team. Lunch is on me on Monday.', 2.4]],
  },
  {
    id: 'p6',
    by: 'u5',
    h: 5,
    text: 'Which hours should the holiday support desk keep between December 27 and January 2? #support',
    poll: {
      q: 'Holiday support hours',
      opts: [
        ['9 to 5', 14],
        ['10 to 4', 9],
        ['Mornings only', 3],
      ],
      voted: null,
    },
    likes: 6,
    comments: [],
  },
  {
    id: 'p5',
    by: 'u3',
    h: 26,
    text: 'Samples from the Porto linen mill arrived. The oat and moss colours are lovely in daylight; the clay one runs darker than the swatch. #buying #spring',
    photos: pics('NW-1042', 'NW-1088'),
    likes: 18,
    comments: [
      ['u12', 'The moss would be great for the spring shoot.', 25],
      ['u3', 'Agreed, I will ask for 40 more metres.', 24.5],
    ],
  },
  {
    id: 'p4',
    by: 'u1',
    h: 30,
    news: true,
    text: 'From January we close the store at 3 pm on the last Friday of each month, so everyone gets an early start to the weekend. #team',
    likes: 63,
    comments: [['u10', 'This is the best news of the week.', 29]],
  },
  {
    id: 'p3',
    by: 'u11',
    h: 50,
    text: 'The new order search is live. Search by postcode, product name or the last four digits of a card. Tell me what you would like it to find next. #product #support',
    likes: 15,
    comments: [],
  },
  {
    id: 'p2',
    by: 'u4',
    h: 74,
    text: 'Our gift guide went out to 18,400 subscribers this morning. 41% opened it in the first two hours. #marketing #spring',
    photos: pics('NW-1203'),
    likes: 22,
    comments: [],
  },
];
let seq = 0;
const posts = POSTS.map((p) => ({
  ...p,
  at: at(p.h),
  liked: false,
  saved: false,
  open: false,
  comments: p.comments.map(([by, text, h]) => ({ id: `c${(seq += 1)}`, by, text, at: at(h) })),
}));

// sample people to follow, and the ones Alex already follows
const following = new Set(['u2', 'u3', 'u7', 'u12']);
const SUGGEST = ['u5', 'u11', 'u10', 'u9'];
const SOON = [
  { d: 22, icon: 'cake', t: 'Sara Patel’s birthday', s: 'Thursday' },
  { d: 23, icon: 'party-popper', t: 'Leo Kim, 3 years at Northwind', s: 'Friday' },
  { d: 24, icon: 'calendar', t: 'Store closes at 3 pm', s: 'Christmas Eve' },
  { d: 27, icon: 'users', t: 'Holiday support desk starts', s: 'Jordan and Noor' },
];

const state = { show: 'all', tag: '' };
const tagsOf = (p) => [...p.text.matchAll(/#(\w+)/g)].map((m) => m[1]);

function ago(d) {
  const m = Math.round((at(0) - d) / 60000);
  if (m < 1) return 'Just now';
  if (m < 60) return `${m} min ago`;
  if (m < 60 * 24) return `${Math.round(m / 60)} h ago`;
  return when(d);
}

/* ---------- A post ---------- */
function body(text) {
  return text
    .split(/(#\w+)/g)
    .map((part) =>
      part.startsWith('#') ? html`<button type="button" class="af-hash" data-tag="${part.slice(1)}">${part}</button>` : part,
    );
}
function poll(p) {
  const total = p.poll.opts.reduce((s, [, n]) => s + n, 0);
  const done = p.poll.voted !== null;
  return html`<fieldset class="af-vote ${done ? 'is-done' : ''}">
    <legend class="visually-hidden">${p.poll.q}</legend>
    ${p.poll.opts.map(([label, n], k) =>
      done
        ? html`<div class="af-opt ${p.poll.voted === k ? 'is-mine' : ''}" data-var-w="${(n / total) * 100}%">
            <span>${label}${p.poll.voted === k ? html` <small>Your vote</small>` : ''}</span
            ><b class="num">${Math.round((n / total) * 100)}%</b>
          </div>`
        : html`<button type="button" class="af-opt" data-vote="${k}">${label}</button>`,
    )}
    <small class="af-vote-n">${plural(total, 'vote')}${done ? '' : ' so far'}</small>
  </fieldset>`;
}
function comments(p) {
  return html`<div class="af-com" id="afC-${p.id}">
    <ul class="list-unstyled mb-0">
      ${p.comments.map((c) => {
        const who = person(c.by);
        return html`<li class="af-c">
          ${face(who, 'av-sm')}
          <div class="af-c-b">
            <p><b>${who.name}</b> ${c.text}</p>
            <small>${ago(c.at)}</small>
          </div>
        </li>`;
      })}
    </ul>
    <form class="af-reply" data-reply="${p.id}" novalidate>
      ${face(ME, 'av-sm')}
      <label class="visually-hidden" for="afR-${p.id}">Write a comment</label>
      <input type="text" class="form-control" id="afR-${p.id}" placeholder="Write a comment" maxlength="300" autocomplete="off" />
      <button type="submit" class="btn btn-icon btn-ghost" aria-label="Send comment">${icon('send')}</button>
    </form>
  </div>`;
}
function post(p) {
  const who = person(p.by);
  return html`<article class="card af-post" data-id="${p.id}" aria-labelledby="afH-${p.id}">
    <header class="af-head">
      ${face(who, 'av-md')}
      <div class="af-head-t">
        <h3 id="afH-${p.id}">
          ${who.name}${p.news ? html` <span class="badge rounded-pill badge-soft-primary">${icon('megaphone')}Announcement</span>` : ''}
        </h3>
        <small
          >${role(who.role).name} · ${who.team} ·
          <time datetime="${p.at.toISOString()}">${ago(p.at)}</time>${p.who && p.who !== 'Everyone' ? ` · ${p.who}` : ''}</small
        >
      </div>
      <button
        type="button"
        class="btn btn-icon btn-ghost af-save"
        data-act="save"
        aria-pressed="${String(p.saved)}"
        aria-label="Save post"
        data-tip="Save"
      >
        ${icon('bookmark')}
      </button>
    </header>
    <p class="af-text">${body(p.text)}</p>
    ${p.photos ? html`<div class="af-pics af-pics-${Math.min(p.photos.length, 3)}">${p.photos.map((x) => art(x, 'art-xl af-pic'))}</div>` : ''}
    ${p.poll ? poll(p) : ''}
    <div class="af-acts">
      <button type="button" class="af-act af-like" data-act="like" aria-pressed="${String(p.liked)}">
        ${icon('heart')}<span>${fmt(p.likes + (p.liked ? 1 : 0))}</span><span class="visually-hidden"> likes</span>
      </button>
      <button type="button" class="af-act" data-act="comment" aria-expanded="${String(p.open)}" aria-controls="afC-${p.id}">
        ${icon('message-circle')}<span>${fmt(p.comments.length)}</span><span class="visually-hidden"> comments</span>
      </button>
      <button type="button" class="af-act" data-act="share">${icon('share-2')}Share</button>
    </div>
    ${p.open ? comments(p) : ''}
  </article>`;
}

/* ---------- Feed ---------- */
function list() {
  return posts.filter((p) => {
    if (state.tag && !tagsOf(p).includes(state.tag)) return false;
    if (state.show === 'following') return following.has(p.by) || p.by === ME.id;
    if (state.show === 'news') return p.news;
    if (state.show === 'photos') return Boolean(p.photos);
    return true;
  });
}
function paint() {
  const seen = list();
  render(
    $('#afFeed'),
    seen.length
      ? html`${seen.map(post)}`
      : html`<div class="card af-none">
          <p>No posts here yet.</p>
          <button type="button" class="btn btn-outline-neutral btn-sm" data-act="reset">Show everything</button>
        </div>`,
  );
  const topic = $('#afTopic');
  topic.hidden = !state.tag;
  if (state.tag)
    render(
      topic,
      html`Posts about <b>#${state.tag}</b
        ><button type="button" class="btn btn-icon btn-ghost btn-sm" data-act="untag" aria-label="Show every topic">${icon('x')}</button>`,
    );
  shapes.apply($('#afFeed'));
  drawTags();
}

/* ---------- Side ---------- */
function drawMe() {
  render($('#afMe'), face(ME, 'av-md'));
  const mine = posts.filter((p) => p.by === ME.id).length;
  render(
    $('#afMeCard'),
    html`${face(ME, 'av-lg')}
      <h2 id="afMeH">${ME.name}</h2>
      <p>${role(ME.role).name} · ${ME.place}</p>
      <dl class="af-me-figs">
        <div>
          <dt>Posts</dt>
          <dd>${mine}</dd>
        </div>
        <div>
          <dt>Following</dt>
          <dd>${following.size}</dd>
        </div>
        <div>
          <dt>Followers</dt>
          <dd>${TEAM.length - 3}</dd>
        </div>
      </dl>`,
  );
}
function drawTags() {
  const count = {};
  posts.forEach((p) => tagsOf(p).forEach((t) => (count[t] = (count[t] || 0) + 1 + p.likes / 50)));
  const top = Object.entries(count)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7);
  render(
    $('#afTags'),
    html`${top.map(([t]) => {
      const n = posts.filter((p) => tagsOf(p).includes(t)).length;
      return html`<li>
        <button type="button" class="af-tag" data-tag="${t}" aria-pressed="${String(state.tag === t)}">
          ${icon('hash')}<span>${t}</span><small>${plural(n, 'post')}</small>
        </button>
      </li>`;
    })}`,
  );
}
function drawPeople() {
  render(
    $('#afPeople'),
    html`${SUGGEST.map((id) => {
      const p = person(id);
      const on = following.has(id);
      return html`<li class="af-person">
        ${face(p, 'av-md', true)}
        <span class="af-person-t"><b>${p.name}</b><small>${role(p.role).name} · ${p.team}</small></span>
        <button
          type="button"
          class="btn btn-sm ${on ? 'btn-neutral' : 'btn-outline-neutral'}"
          data-follow="${id}"
          aria-pressed="${String(on)}"
        >
          ${icon(on ? 'user-check' : 'user-plus')}${on ? 'Following' : 'Follow'}<span class="visually-hidden"> ${p.name}</span>
        </button>
      </li>`;
    })}`,
  );
  shapes.apply($('#afPeople'));
}
render(
  $('#afSoon'),
  html`${SOON.map(
    (s) =>
      html`<li>
        <span class="pj-date"><b>${s.d}</b><small>Dec</small></span>
        <span class="rec"
          ><span><b>${s.t}</b><small>${s.s}</small></span></span
        >
        <span class="dated-when af-soon-ic">${icon(s.icon)}</span>
      </li>`,
  )}`,
);

/* ---------- Actions on posts ---------- */
const find = (el) => posts.find((p) => p.id === el.closest('[data-id]')?.dataset.id);
function refocus(id, sel) {
  $(`[data-id="${id}"] ${sel}`)?.focus();
}
$('#afFeed').addEventListener('click', (e) => {
  const tag = e.target.closest('[data-tag]');
  if (tag) {
    state.tag = tag.dataset.tag;
    paint();
    $('#afTopic').querySelector('button').focus();
    return;
  }
  const vote = e.target.closest('[data-vote]');
  if (vote) {
    const p = find(vote);
    p.poll.voted = Number(vote.dataset.vote);
    p.poll.opts[p.poll.voted][1] += 1;
    paint();
    toast('Thanks, your vote is in');
    refocus(p.id, '[data-act="like"]');
    return;
  }
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'reset') {
    state.show = 'all';
    state.tag = '';
    $('#afShowAll').checked = true;
    paint();
    return;
  }
  const p = find(b);
  if (!p) return;
  if (act === 'like') p.liked = !p.liked;
  else if (act === 'save') {
    p.saved = !p.saved;
    toast(p.saved ? 'Saved for later' : 'Removed from saved posts');
  } else if (act === 'comment') p.open = !p.open;
  else if (act === 'share') {
    const link = `${window.location.href.split('#')[0]}#${p.id}`;
    navigator.clipboard?.writeText(link).catch(() => {});
    toast('Link to the post copied');
    return;
  }
  paint();
  if (act === 'comment' && p.open) $(`#afR-${p.id}`).focus();
  else refocus(p.id, `[data-act="${act}"]`);
});
$('#afFeed').addEventListener('submit', (e) => {
  const f = e.target.closest('[data-reply]');
  if (!f) return;
  e.preventDefault();
  const input = $('input', f);
  const text = input.value.trim();
  if (!text) {
    input.focus();
    return;
  }
  const p = posts.find((x) => x.id === f.dataset.reply);
  p.comments.push({ id: `c${(seq += 1)}`, by: ME.id, text, at: at(0) });
  paint();
  $(`#afR-${p.id}`).focus();
});
$('#afTopic').addEventListener('click', (e) => {
  if (!e.target.closest('[data-act="untag"]')) return;
  state.tag = '';
  paint();
  $('#afText').focus();
});
$('#afTags').addEventListener('click', (e) => {
  const b = e.target.closest('[data-tag]');
  if (!b) return;
  state.tag = state.tag === b.dataset.tag ? '' : b.dataset.tag;
  paint();
  $(`#afTags [data-tag="${b.dataset.tag}"]`).focus();
});
$$('input[name="afShow"]').forEach((r) =>
  r.addEventListener('change', () => {
    state.show = r.value;
    paint();
  }),
);
$('#afPeople').addEventListener('click', (e) => {
  const b = e.target.closest('[data-follow]');
  if (!b) return;
  const id = b.dataset.follow;
  const name = person(id).first;
  if (following.has(id)) following.delete(id);
  else following.add(id);
  drawPeople();
  drawMe();
  if (state.show === 'following') paint();
  toast(following.has(id) ? `You follow ${name} now` : `You stopped following ${name}`);
  $(`#afPeople [data-follow="${id}"]`).focus();
});

/* ---------- Composer ---------- */
const text = $('#afText');
const left = () => {
  const n = 500 - text.value.length;
  $('#afLeft').textContent = `${n} left`;
  $('#afLeft').classList.toggle('is-low', n < 50);
};
text.addEventListener('input', left);
let photos = [];
const SPARE = PRODUCTS.filter((p) => p.status !== 'Archived');
function drawFiles() {
  render(
    $('#afFiles'),
    html`${photos.map(
      (p, k) =>
        html`<li class="af-file">
          ${art(p, 'art-lg')}
          <button type="button" class="af-file-x" data-drop="${k}" aria-label="Remove photo ${k + 1}">${icon('x')}</button>
        </li>`,
    )}`,
  );
}
$('#afPhoto').addEventListener('click', () => {
  if (photos.length >= 3) {
    toast('Three photos is the most a post can have');
    return;
  }
  photos.push(SPARE[(photos.length * 7 + posts.length) % SPARE.length]);
  drawFiles();
});
$('#afFiles').addEventListener('click', (e) => {
  const b = e.target.closest('[data-drop]');
  if (!b) return;
  photos.splice(Number(b.dataset.drop), 1);
  drawFiles();
  $('#afPhoto').focus();
});
$('#afPollBtn').addEventListener('click', (e) => {
  const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
  e.currentTarget.setAttribute('aria-pressed', String(on));
  $('#afPoll').hidden = !on;
  if (on) $('#afOpt1').focus();
});
$('#afForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const value = text.value.trim();
  const usePoll = !$('#afPoll').hidden;
  const opts = [$('#afOpt1').value.trim(), $('#afOpt2').value.trim()];
  if (!value) {
    text.classList.add('is-invalid');
    text.focus();
    toast('Write something to post first');
    return;
  }
  if (usePoll && opts.some((o) => !o)) {
    toast('Give the poll two choices, or take the poll off');
    $(opts[0] ? '#afOpt2' : '#afOpt1').focus();
    return;
  }
  text.classList.remove('is-invalid');
  posts.unshift({
    id: `n${(seq += 1)}`,
    by: ME.id,
    at: at(0),
    text: value,
    who: $('#afWho').value,
    photos: photos.length ? [...photos] : null,
    poll: usePoll ? { q: value, opts: opts.map((o) => [o, 0]), voted: null } : null,
    likes: 0,
    liked: false,
    saved: false,
    open: false,
    comments: [],
  });
  e.target.reset();
  photos = [];
  drawFiles();
  $('#afPoll').hidden = true;
  $('#afPollBtn').setAttribute('aria-pressed', 'false');
  left();
  state.tag = '';
  if (state.show !== 'all' && state.show !== 'following') {
    state.show = 'all';
    $('#afShowAll').checked = true;
  }
  paint();
  drawMe();
  toast('Posted');
});

drawMe();
drawPeople();
paint();
shapes.apply($('#afMe').parentElement);
shapes.apply($('#afMeCard'));

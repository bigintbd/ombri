/**
 * Timeline page (Pages > Timeline): filters the store activity feed by who did it, hiding a day's heading
 * when none of its entries is left, and says so when a group has nothing to show.
 */
const { dom } = window.Ombri;
const { $, $$ } = dom;

const feed = $('#tlFeed');
const none = $('#tlNone');

document
  .querySelector('input[name="tlWho"]')
  .closest('.seg')
  .addEventListener('change', (e) => {
    const who = e.target.value;
    let day = null;
    let dayShown = false;
    let any = false;
    const closeDay = () => {
      if (day) day.hidden = !dayShown;
    };
    $$(':scope > li', feed).forEach((li) => {
      if (li.classList.contains('tlf-day')) {
        closeDay();
        day = li;
        dayShown = false;
        return;
      }
      const show = who === 'all' || li.dataset.who === who;
      li.hidden = !show;
      if (show) {
        dayShown = true;
        any = true;
      }
    });
    closeDay();
    none.hidden = any;
  });

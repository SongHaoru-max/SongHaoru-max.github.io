(() => {
  const feed = document.getElementById('news-feed');
  const toggle = document.getElementById('news-toggle');
  if (!feed || !toggle) return;

  const list = feed.querySelector('ol');
  const showAll = toggle.textContent;

  // Fit whole entries even when text wraps or the reader changes the font size.
  function fitRows() {
    const next = list.children[feed.clientWidth < 560 ? 3 : 4];
    feed.style.setProperty('--news-height', next ? next.offsetTop + 'px' : 'none');
    toggle.hidden = !next;
  }
  fitRows();
  if (window.ResizeObserver) new ResizeObserver(fitRows).observe(list);

  toggle.addEventListener('click', () => {
    const expanded = feed.classList.toggle('is-expanded');
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Show less' : showAll;
    feed.scrollTop = 0;
  });

  // Leave touch, wheel, scrollbar, links and keyboard input to the browser.
  if (!window.PointerEvent) return;
  let drag;
  feed.classList.add('can-drag');
  list.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || event.target.closest('a') ||
        feed.classList.contains('is-expanded') || feed.scrollHeight <= feed.clientHeight) return;
    event.preventDefault();
    list.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, y: event.clientY, top: feed.scrollTop };
    feed.classList.add('is-dragging');
    feed.focus({ preventScroll: true });
  });

  list.addEventListener('pointermove', event => {
    if (drag && drag.id === event.pointerId) {
      feed.scrollTop = drag.top + drag.y - event.clientY;
    }
  });
  list.addEventListener('lostpointercapture', event => {
    if (drag && drag.id === event.pointerId) {
      drag = null;
      feed.classList.remove('is-dragging');
    }
  });
})();

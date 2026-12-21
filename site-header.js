const header = document.querySelector('body > .nav-shell');
if (header) {
  const root = document.documentElement;
  const updateHeight = () => {
    root.style.setProperty('--site-header-height', `${header.getBoundingClientRect().height}px`);
  };

  updateHeight();
  new ResizeObserver(updateHeight).observe(header);

  const initialHash = location.hash;
  const destination = document.getElementById(initialHash.slice(1));
  if (destination) {
    document.fonts.ready.then(() => {
      if (location.hash === initialHash) destination.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
  }
}

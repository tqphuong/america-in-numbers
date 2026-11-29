// Router: hash routes render one view each into <main>, the nav marks the
// current section, and views with controls get them wired after they render.
import { overview, population, economy, work, health, statesView, about, mountEconomy, mountStates } from './views.js';

const routes = {
  '': { render: overview, mount: null },
  population: { render: population, mount: null },
  economy: { render: economy, mount: mountEconomy },
  work: { render: work, mount: null },
  health: { render: health, mount: null },
  states: { render: statesView, mount: mountStates },
  about: { render: about, mount: null },
};

function currentRoute() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  return raw.split('/')[0];
}

function show() {
  const name = currentRoute();
  const route = routes[name] || routes[''];
  const view = document.getElementById('view');
  view.innerHTML = route.render();
  document.querySelectorAll('#siteNav a').forEach((a) => {
    a.classList.toggle('active', (a.getAttribute('data-route') || '') === (routes[name] ? name : ''));
  });
  if (route.mount) route.mount();
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', show);
show();

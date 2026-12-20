(() => {
  const list = document.querySelector(".publication-tabs");
  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const panel = (tab) => document.getElementById(tab.getAttribute("aria-controls"));
  function select(id) {
    for (const tab of tabs) {
      const active = panel(tab).id === id;
      panel(tab).hidden = !active;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    }
  }
  function followFragment() {
    const target = document.getElementById(location.hash.slice(1));
    const container = target?.closest('[role="tabpanel"]');
    if (container) {
      select(container.id);
      (target === container ? list : target).scrollIntoView();
    }
  }
  for (const tab of tabs) {
    tab.addEventListener("click", () => {
      select(panel(tab).id);
      history.replaceState(history.state, "", "#" + panel(tab).id);
    });
    tab.addEventListener("keydown", (event) => {
      const index = tabs.indexOf(tab);
      const next = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[
        event.key
      ];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      tabs[next].click();
    });
  }
  list.hidden = false;
  select(list.dataset.default);
  window.addEventListener("hashchange", followFragment);
  followFragment();
})();

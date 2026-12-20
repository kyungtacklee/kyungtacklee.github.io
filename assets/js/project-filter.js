(() => {
  const filters = document.querySelector(".topic-filter");
  const projects = document.querySelectorAll("#project .research-item");
  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const selected = event.target.closest("button");
    if (!selected) return;
    const topic = selected.dataset.topic;
    for (const button of filters.querySelectorAll("button")) {
      button.setAttribute("aria-pressed", String(button === selected));
    }
    let count = 0;
    for (const project of projects) {
      project.hidden = topic !== "all" && project.dataset.topic !== topic;
      if (project.hidden) project.querySelector("video")?.pause();
      else count++;
    }
    document.getElementById("project-count").textContent = count === 1 ? "1 project" : count + " projects";
  });
})();

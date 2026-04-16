document.addEventListener("DOMContentLoaded", () => {
  let state = {
    title: "Fix the navigation bug",
    desc: "The mobile menu doesn't close when clicking a link on the homepage. We need to ensure the event listener captures the click and removes the 'active' class from the navigation overlay across all viewport sizes.",
    priority: "High",
    status: "Pending",
    deadline: new Date(Date.now() + 86400000 * 2),
  };

  const card = document.getElementById("todo-card");
  const viewMode = document.getElementById("view-mode");
  const editForm = document.getElementById("edit-form");

  const titleEl = document.getElementById("todo-title");
  const descEl = document.getElementById("todo-desc");
  const priorityEl = document.getElementById("priority-display");
  const priorityDot = document.getElementById("priority-dot");
  const dateEl = document.getElementById("due-date-display");
  const timeEl = document.getElementById("time-remaining-display");
  const overdueBadge = document.getElementById("overdue-badge");

  const checkbox = document.getElementById("complete-toggle");
  const statusControl = document.getElementById("status-control");
  const expandToggle = document.getElementById("expand-toggle");
  const collapsibleSection = document.getElementById("collapsible-desc");

  const editBtn = document.getElementById("edit-btn");
  const cancelBtn = document.getElementById("cancel-btn");
  const deleteBtn = document.getElementById("delete-btn");

  const inputTitle = document.getElementById("edit-title");
  const inputDesc = document.getElementById("edit-desc");
  const inputPriority = document.getElementById("edit-priority");
  const inputDate = document.getElementById("edit-date");

  function render() {
    titleEl.textContent = state.title;
    descEl.textContent = state.desc;

    dateEl.textContent = state.deadline.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    dateEl.setAttribute("datetime", state.deadline.toISOString());

    priorityEl.textContent = state.priority;
    priorityEl.className = `badge priority-badge priority-${state.priority.toLowerCase()}`;

    // Update the visual dot indicator
    priorityDot.className = `priority-dot dot-${state.priority.toLowerCase()}`;

    card.classList.remove(
      "priority-high-border",
      "priority-medium-border",
      "priority-low-border"
    );
    if (state.status !== "Done") {
      card.classList.add(`priority-${state.priority.toLowerCase()}-border`);
    }

    statusControl.value = state.status;
    checkbox.checked = state.status === "Done";

    card.classList.remove("is-done", "is-progress");
    if (state.status === "Done") {
      card.classList.add("is-done");
    } else if (state.status === "In Progress") {
      card.classList.add("is-progress");
    }

    updateTime();
  }

  function updateTime() {
    if (state.status === "Done") {
      timeEl.textContent = "Completed";
      timeEl.className = "time-text completed-text";
      overdueBadge.classList.add("hidden");
      return;
    }

    const now = new Date();
    const diffMs = state.deadline - now;
    const diffMins = Math.round(diffMs / (1000 * 60));
    const diffHours = diffMins / 60;
    const diffDays = diffHours / 24;

    timeEl.className = "time-text";

    if (diffMs < 0) {
      const overHours = Math.abs(Math.round(diffHours));
      timeEl.textContent = `Overdue by ${overHours} hour${
        overHours !== 1 ? "s" : ""
      }`;
      timeEl.classList.add("overdue-text");
      overdueBadge.classList.remove("hidden");
    } else {
      overdueBadge.classList.add("hidden");
      if (diffMins < 60) {
        timeEl.textContent = `Due in ${diffMins} minutes`;
      } else if (diffHours < 24) {
        timeEl.textContent = `Due in ${Math.round(diffHours)} hours`;
      } else {
        timeEl.textContent = `Due in ${Math.round(diffDays)} days`;
      }
    }
  }

  setInterval(updateTime, 60000);

  checkbox.addEventListener("change", (e) => {
    state.status = e.target.checked ? "Done" : "Pending";
    render();
  });

  statusControl.addEventListener("change", (e) => {
    state.status = e.target.value;
    render();
  });

  expandToggle.addEventListener("click", () => {
    const isCollapsed = collapsibleSection.classList.contains("collapsed");
    if (isCollapsed) {
      collapsibleSection.classList.remove("collapsed");
      expandToggle.textContent = "Hide Description";
      expandToggle.setAttribute("aria-expanded", "true");
    } else {
      collapsibleSection.classList.add("collapsed");
      expandToggle.textContent = "Show Description";
      expandToggle.setAttribute("aria-expanded", "false");
    }
  });

  editBtn.addEventListener("click", () => {
    inputTitle.value = state.title;
    inputDesc.value = state.desc;
    inputPriority.value = state.priority;

    const localDate = new Date(
      state.deadline.getTime() - state.deadline.getTimezoneOffset() * 60000
    );
    inputDate.value = localDate.toISOString().slice(0, 16);

    viewMode.classList.remove("active");
    editForm.classList.add("active");
    inputTitle.focus();
  });

  cancelBtn.addEventListener("click", () => {
    editForm.classList.remove("active");
    viewMode.classList.add("active");
    editBtn.focus();
  });

  editForm.addEventListener("submit", (e) => {
    e.preventDefault();

    state.title = inputTitle.value;
    state.desc = inputDesc.value;
    state.priority = inputPriority.value;
    state.deadline = new Date(inputDate.value);

    render();
    editForm.classList.remove("active");
    viewMode.classList.add("active");
    editBtn.focus();
  });

  deleteBtn.addEventListener("click", () => alert("Card deleted!"));

  render();
});

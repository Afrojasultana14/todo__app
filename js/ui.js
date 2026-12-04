export function show_status(status_element, message) {
  status_element.textContent = message;
  status_element.hidden = false;
}

export function hide_status(status_element) {
  status_element.hidden = true;
}

export function render_tasks(task_list, tasks, count_element, status_element) {
  task_list.replaceChildren();

  const completed_count = tasks.filter(function (task) {
    return task.completed;
  }).length;

  count_element.textContent = `${completed_count} of ${tasks.length} completed`;

  if (tasks.length === 0) {
    show_status(status_element, "Your list is empty. Add your first task above.");
    return;
  }

  hide_status(status_element);

  tasks.forEach(function (task) {
    const item = document.createElement("li");
    item.className = task.completed ? "task-item completed" : "task-item";

    const complete_button = document.createElement("button");
    complete_button.className = "complete-toggle";
    complete_button.type = "button";
    complete_button.setAttribute("aria-label", task.completed ? "Mark task as incomplete" : "Mark task as complete");
    complete_button.innerHTML = task.completed ? "<span>✓</span>" : "";

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const delete_button = document.createElement("button");
    delete_button.className = "delete-button";
    delete_button.type = "button";
    delete_button.textContent = "Delete";
    delete_button.setAttribute("aria-label", `Delete ${task.title}`);

    item.append(complete_button, title, delete_button);
    task_list.append(item);

    complete_button.addEventListener("click", function () {
      item.dispatchEvent(new CustomEvent("task-complete", { bubbles: true, detail: task.id }));
    });

    delete_button.addEventListener("click", function () {
      item.dispatchEvent(new CustomEvent("task-delete", { bubbles: true, detail: task.id }));
    });
  });
}

import { get_tasks } from "./api.js";
import { render_tasks, show_status, hide_status } from "./ui.js";

const task_list = document.querySelector("#task-list");
const task_form = document.querySelector("#task-form");
const task_input = document.querySelector("#task-input");
const task_count = document.querySelector("#task-count");
const task_status = document.querySelector("#task-status");
const form_message = document.querySelector("#form-message");

let tasks = [];

function update_page() {
  render_tasks(task_list, tasks, task_count, task_status);
}

async function load_tasks() {
  show_status(task_status, "Loading your tasks...");
  task_count.textContent = "Loading...";

  try {
    tasks = await get_tasks();
    update_page();
  } catch (error) {
    task_count.textContent = "Tasks unavailable";
    show_status(task_status, "Sorry, tasks could not be loaded. Check your internet connection and refresh the page.");
  }
}

task_form.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = task_input.value.trim();

  if (title === "") {
    form_message.textContent = "Please enter a task before adding.";
    task_input.focus();
    return;
  }

  form_message.textContent = "";

  const new_task = {
    id: Date.now(),
    title: title,
    completed: false
  };

  tasks.unshift(new_task);
  task_input.value = "";
  update_page();
  task_input.focus();
});

task_list.addEventListener("task-complete", function (event) {
  tasks = tasks.map(function (task) {
    if (task.id === event.detail) {
      return { ...task, completed: !task.completed };
    }
    return task;
  });

  update_page();
});

task_list.addEventListener("task-delete", function (event) {
  tasks = tasks.filter(function (task) {
    return task.id !== event.detail;
  });

  update_page();
});

task_input.addEventListener("input", function () {
  if (task_input.value.trim() !== "") {
    form_message.textContent = "";
  }
});

load_tasks();

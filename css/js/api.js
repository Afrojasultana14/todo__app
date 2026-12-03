const api_url = "https://jsonplaceholder.typicode.com/todos?_limit=10";

export async function get_tasks() {
  const response = await fetch(api_url);

  if (!response.ok) {
    throw new Error("Unable to load tasks.");
  }

  const data = await response.json();

  console.log(data);

  return data.map(function (task) {
    return {
      id: task.id,
      title: task.title,
      completed: task.completed
    };
  });
}

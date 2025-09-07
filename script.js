function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskDateTime = document.getElementById("taskDateTime");
  const taskList = document.getElementById("taskList");

  if (taskInput.value === "") {
    alert("Please enter a task!");
    return;
  }

  // Create task item
  const li = document.createElement("li");
  const taskText = document.createElement("span");
  taskText.textContent = `${taskInput.value} (Due: ${taskDateTime.value || "No date"})`;

  // Mark complete button
  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✔";
  completeBtn.onclick = () => taskText.classList.toggle("completed");

  // Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "✎";
  editBtn.onclick = () => {
    const newTask = prompt("Edit task:", taskInput.value);
    if (newTask) taskText.textContent = `${newTask} (Due: ${taskDateTime.value || "No date"})`;
  };

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✖";
  deleteBtn.onclick = () => li.remove();

  // Append elements
  li.appendChild(taskText);
  li.appendChild(completeBtn);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  // Reset input fields
  taskInput.value = "";
  taskDateTime.value = "";
}

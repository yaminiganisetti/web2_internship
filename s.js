function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value.trim();
  if (taskText === "") return;

  let li = document.createElement("li");

  // span holds the task text
  let span = document.createElement("span");
  span.textContent = taskText;

  // timestamp
  let timeSpan = document.createElement("small");
  timeSpan.classList.add("timestamp");
  timeSpan.textContent = getCurrentDateTime();

  // mark as done on click
  span.addEventListener("click", function() {
    li.classList.toggle("completed");
  });

  // Edit button
  let editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("edit-btn");

  editBtn.onclick = function() {
    let editInput = document.createElement("input");
    editInput.type = "text";
    editInput.value = span.textContent;
    editInput.classList.add("task-input");

    li.replaceChild(editInput, span);
    editBtn.textContent = "Save";
    editBtn.classList.add("save-btn");

    editBtn.onclick = function() {
      span.textContent = editInput.value.trim() || span.textContent;
      li.replaceChild(span, editInput);

      // update timestamp when edited
      timeSpan.textContent = getCurrentDateTime();

      editBtn.textContent = "Edit";
      editBtn.classList.remove("save-btn");
      editBtn.classList.add("edit-btn");
      editBtn.onclick = arguments.callee.caller; // reset back to edit
    };
  };

  // Delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.onclick = function() {
    li.remove();
  };

  // append all parts
  li.appendChild(span);
  li.appendChild(timeSpan);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

// helper function for date + time
function getCurrentDateTime() {
  let now = new Date();
  return now.toLocaleString(); 
}

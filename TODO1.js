 function addTodo() {
      const input = document.getElementById("todoInput");
      const text = input.value.trim();

      if (text === "") return;

      const todoList = document.getElementById("todoList");

      const todoDiv = document.createElement("div");
      todoDiv.className = "todo";

      const todoText = document.createElement("span");
      todoText.textContent = text;

      const actions = document.createElement("div");
      actions.className = "actions";

      // Edit button
      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";
      editBtn.className = "edit";

      editBtn.onclick = () => {
        const newText = prompt("Edit your task:", todoText.textContent);
        if (newText !== null && newText.trim() !== "") {
          todoText.textContent = newText;
        }
      };

      // Delete button
      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "delete";

      deleteBtn.onclick = () => {
        todoDiv.remove();
      };

      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      todoDiv.appendChild(todoText);
      todoDiv.appendChild(actions);

      todoList.appendChild(todoDiv);

      input.value = "";
    }
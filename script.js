const listButton = document.getElementById('new-list-button');
const listWrapper = document.getElementById('lists');

listButton.addEventListener('click', () => {
  const list = document.createElement('div');
  list.className = 'list';

  const input = document.createElement('input');
  input.className = 'enterItem';

  const todos = document.createElement('div');
  todos.className = 'todos';

  const saveList = document.createElement('button');
  saveList.className = 'save-item';
  saveList.textContent = '+';

  const deleteList = document.createElement('button');
  deleteList.className = 'delete-list';

  deleteList.addEventListener('click', () => {
    list.remove();
  });

  const img = document.createElement('img');
  img.src = 'images/trash.png';
  img.alt = 'Delete list';

  deleteList.append(img);

  const create = document.createElement('div');
  create.className = 'create';

  create.append(input, saveList, deleteList);

  saveList.addEventListener('click', () => {
    const todoRow = document.createElement('div');
    todoRow.className = 'todo-row';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.className = 'checkbox';

    const todoText = document.createElement('span');
    todoText.textContent = input.value;

    const deleteRow = document.createElement('button');
    deleteRow.className = 'deleteRow';
    deleteRow.textContent = 'X';

    checkbox.addEventListener('change', () => {
      if (checkbox.checked) {
        todoText.style.textDecoration = 'line-through';
      } else {
        todoText.style.textDecoration = 'none';
      }
    });

    deleteRow.addEventListener('click', () => {
      todoRow.remove();
    });

    todoRow.append(checkbox, todoText, deleteRow);
    todos.append(todoRow);

    input.value = '';
  });
  list.append(create, todos);
  listWrapper.append(list);
});

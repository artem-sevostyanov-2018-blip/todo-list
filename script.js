function addTask() {
  const input = document.getElementById('newTaskInput');
  if (input.value.trim()) {
    const taskList = document.getElementById('taskList');
    const newItem = document.createElement('li');
    newItem.textContent = input.value;
    const btn = document.createElement('button');
    btn.textContent = '✕';
    btn.className = 'delete-btn';
    btn.onclick = () => newItem.remove();
    newItem.appendChild(btn);
    taskList.appendChild(newItem);
    input.value = '';
  }
}

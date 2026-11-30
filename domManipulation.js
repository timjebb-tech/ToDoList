export {displayTodoList}

import {doAddTodo} from './todo.js';

import {todoList, currentActiveTask, setCurrentActiveTask} from './index.js';

const container = document.getElementById('todoList');

function displayTodoList() {
    clearTodoListDisplay();
    const currentProjectSelector = document.getElementById('project-selector');
    const currentProject = currentProjectSelector.value;
    console.log(`displayTodoList() : currentProject = ${currentProject}`);
    const items = todoList.getItems();
    console.log(`Displaying ${items.length} items`);
    for (const task of items) {
        console.log(`displayTodoList() : task.project = ${task.project}`);
        console.log(`currentProject = ${currentProject}`);
        if ((task.project == currentProject) || (currentProject == "all")) {
            displayTodo(task);
        }
    }
}

function displayTodo(task) {
    const card = createTaskCard(task)

    container.appendChild(card);
}

function clearTodoListDisplay() {
    container.replaceChildren();
}

const modal = document.getElementById('task-modal');
const closeBtn = document.getElementById('modal-close');

const addSubtaskBtn = document.getElementById('modal-add-subtask--btn');

function createTaskCard(task) {
  // Main card container
  const card = document.createElement('div');
  card.className = 'task-card';

  // Header
  const header = document.createElement('div');
  header.className = 'task-card__header';

  const projectBadge = document.createElement('span');
  projectBadge.className = 'task-card__project';
  projectBadge.textContent = task.project;

  const priorityBadge = document.createElement('span');
  const priorityLevel = task.priority.toLowerCase(); // 'high', 'medium', or 'low'
  priorityBadge.className = `task-card__priority task-card__priority--${priorityLevel}`;
  priorityBadge.textContent = task.priority;

  header.append(projectBadge, priorityBadge);

  // Body
  const cardTitle = document.createElement('h3');
  cardTitle.className = 'task-card__title';
  cardTitle.textContent = task.title;

  const cardDesc = document.createElement('p');
  cardDesc.className = 'task-card__description';
  cardDesc.textContent = task.description;

  // Footer
  const footer = document.createElement('div');
  footer.className = 'task-card__footer';

  const dateSpan = document.createElement('span');
  dateSpan.className = 'task-card__due-date';
  dateSpan.textContent = `Due: ${task.dueDate}`;

  footer.appendChild(dateSpan);

  // Assemble the card
  card.append(header, cardTitle, cardDesc, footer);

  // Open expanded view on click
  card.addEventListener('click', () => openExpandedCard(task));

  return card;
}

function openExpandedCard(task) {
  document.getElementById('modal-project').textContent = task.project;
  document.getElementById('modal-title').textContent = task.title;
  document.getElementById('modal-description').textContent = task.description;
  document.getElementById('modal-due-date').textContent = task.dueDate;

  const priorityEl = document.getElementById('modal-priority');
  priorityEl.textContent = task.priority;
  priorityEl.className = `task-card__priority task-card__priority--${task.priority.toLowerCase()}`;
  renderSubtasks(task);

  modal.showModal(); // Opens native modal with Escape-key support
  setCurrentActiveTask(task);
}

const subtaskListEl = document.getElementById('subtask-list');

function renderSubtasks(task) {
  // Clear existing items before re-rendering
  subtaskListEl.innerHTML = '';

  console.log(`renderSubtasks: length of subtasks = ${task.subtasks.length}`);

  task.subtasks.forEach((subTask, index) => {
    const li = document.createElement('li');
    
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = `${task.title} (Due: ${task.dueDate})`;
    button.dataset.index = index; // Attach identifier for click handling

    li.appendChild(button);
    subtaskListEl.appendChild(li);
  });
}

// Close via button or clicking outside the card
closeBtn.addEventListener('click', () => modal.close());

modal.addEventListener('click', (e) => {
  if (e.target === modal) modal.close();
  });

addSubtaskBtn.addEventListener('click', () => doAddTodo(currentActiveTask));

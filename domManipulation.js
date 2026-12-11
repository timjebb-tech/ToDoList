export {displayTodoList, closeExtendedTaskModal}

import {doAddTask, doToggleCompleteTask as doToggleCompleteTask, doEditTask, doDdeleteTask} from './task.js';

import {todoList, currentActiveTask, setCurrentActiveTask} from './index.js';

import { currentProject } from './project.js';



const container = document.getElementById('todoList');

function displayTodoList() {
  console.log("In displayTodoList()");
    clearTodoListDisplay();
    console.log(`displayTodoList() : currentProject = ${currentProject}`);
    const items = todoList.getItems();
    console.log(`Displaying ${items.length} items`);
    for (const task of items) {
        console.log(`displayTodoList() : task.project = ${task.project}`);
        console.log(`currentProject = ${currentProject}`);
        if ((task.project == currentProject) || (currentProject == "All")) {
            displayTodo(task);
        }
    }
}

function displayTodo(task) {
  console.log("In displayTodo");
    const card = createTaskCard(task)

    container.appendChild(card);
}

function clearTodoListDisplay() {
    container.replaceChildren();
}

const extendedModal = document.getElementById('extended-task-modal');
const closeBtn = document.getElementById('extended-task-modal__close');



function createTaskCard(task) {
  // Main card container
  const card = document.createElement('div');
  card.className = 'task-card';

  // Header
  const header = document.createElement('div');
  header.className = 'task-card__header';

  const projectLabel = document.createElement('p');
  projectLabel.textContent = "Project";
  const projectBadge = document.createElement('span');
  projectBadge.className = 'task-card__project';
  projectBadge.textContent = task.project;
 
  const priorityLabel = document.createElement('p');
  priorityLabel.textContent = "Priority";
  const priorityBadge = document.createElement('span');
  priorityBadge.className = 'task-card__priority';
  priorityBadge.textContent = task.priority;

  const completedLabel = document.createElement('p');
  completedLabel.textContent = "Completed?";
  const completedBadge = document.createElement('span');
  completedBadge.className = 'task-card__completed';
  completedBadge.textContent = task.completed ? "Yes" : "No";
  console.log(`task.completed = ${task.completed}`);

  

  header.append(projectLabel, projectBadge, priorityLabel, priorityBadge, completedLabel, completedBadge);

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
  document.getElementById("modal-completed").textContent=task.completed ? "yes" : "no";

  const priorityEl = document.getElementById('modal-priority');
  priorityEl.textContent = task.priority;
  priorityEl.className = `task-card__priority task-card__priority--${task.priority}`;
  renderSubtasks(task);

  extendedModal.showModal(); // Opens native modal with Escape-key support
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
closeBtn.addEventListener('click', () => closeExtendedTaskModal());

function closeExtendedTaskModal() {
  extendedModal.close();
  displayTodoList();
}

extendedModal.addEventListener('click', (e) => {
  if (e.target === extendedModal) extendedModal.close();
  });

const addSubtaskBtn = document.getElementById('modal-add-subtask-btn');

const completeTaskBtn = document.getElementById('modal-toggle-complete-btn');

const editTaskBtn = document.getElementById("modal-edit-btn");

const deleteTaskBtn = document.getElementById("modal-delete-task-btn");



addSubtaskBtn.addEventListener('click', () => doAddTask(currentActiveTask.title));
completeTaskBtn.addEventListener('click', () => { 
  doToggleCompleteTask(currentActiveTask);
  document.getElementById("modal-completed").textContent=currentActiveTask.completed ? "yes" : "no";
});
editTaskBtn.addEventListener('click', () => doEditTask(currentActiveTask));
deleteTaskBtn.addEventListener('click', () => doDdeleteTask(currentActiveTask));



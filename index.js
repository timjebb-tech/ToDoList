import {doAddTask} from './task.js';
import {createTodoList} from './todoList.js';
import {loadProjects, doAddProject} from './project.js';
import {displayTodoList} from './domManipulation.js'
export {todoList}

const todoList = createTodoList();
export {currentActiveTask};

export function setCurrentActiveTask(task) {
  currentActiveTask = task;
}

let currentActiveTask = null;
const addProjectBtn = document.getElementById('add-project');

addProjectBtn.addEventListener('click', () => {
    doAddProject();
});

const addTodoBtn = document.getElementById('add-todo');


addTodoBtn.addEventListener('click', () => {

    doAddTask();
});

loadProjects();
displayTodoList();
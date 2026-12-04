import {doAddTask} from './task.js';
import {createTodoList} from './todoList.js';
export {todoList}

const todoList = createTodoList();
export {currentActiveTask};

export function setCurrentActiveTask(task) {
  currentActiveTask = task;
}





let currentActiveTask = null;

const addTodoBtn = document.getElementById('add-todo');





addTodoBtn.addEventListener('click', () => {

    doAddTask();
});

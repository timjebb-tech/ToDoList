export {createTodo, doAddTask, doCompleteTask, doEditTask, doDdeleteTask}
import {projects} from './project.js';
import {currentActiveTask, todoList } from './index.js';
import {displayTodoList, closeModal} from './domManipulation.js'



const createTodo  = ({title, description, dueDate, priority, completed=false, project='General', parentTask=null, subtasks = []}) => {
  const contents = { title, description, dueDate, priority, completed, project, parentTask, subtasks };
  console.log("createTodo(): contents =", contents);
  
  // Combine contents and behaviours into a single new object
  return Object.assign(
    {},
    contents,
    canManageItems(contents),
  );

    
}



// 2. Your calling function passes a callback to receive the data
function doAddTask(parentTask=null) {
  
    openTodoModal((taskData) => {
    // This block runs after the user submits the modal

    console.log(`taskData['due-date'] = ${taskData['due-date']} `);
    console.table(taskData);

    const newTask = createTodo({
      title: taskData.title,
      description: taskData.description,
      dueDate: taskData['due-date'],
      priority: taskData.priority,
      project:taskData.project,
      parentTask:parentTask
    });

    if (parentTask) {
      parentTask.subtasks.push(newTask);
    }

    todoList.add(newTask);
    console.table(todoList.getItems());

    displayTodoList();
  });

}

// Collection Behaviors
const canManageItems = (state) => ({
  complete: () => {
    console.log(`complete(): state.completed = ${state.completed}`);
    state.completed = true;
    console.log(`complete(): state.completed = ${state.completed}`);
  },

});

function doCompleteTask() { 
  currentActiveTask.complete();

}
function doEditTask() { console.log("doEditTask() not yet implemented")}
function doDdeleteTask() { 
  
  const isConfirmed = window.confirm(`Are you sure you want to delete ${currentActiveTask.title}?`);

  if (isConfirmed) {
    todoList.remove(currentActiveTask);
    closeModal();
    displayTodoList();
  }
}

// 1. Opens the modal and triggers your callback when the user clicks Save
function openTodoModal(onConfirmCallback) {
    const dialog = document.getElementById('taskDialog');
    const form = document.getElementById('taskForm');

    const dropdown = document.getElementById('project');
    dropdown.options.length = 0;

    projects.forEach((project) => {
        const option = document.createElement('option');
        option.value = project;
        if (option.value != "All") {
          option.textContent = project;
          dropdown.append(option);
        }
    });

  form.reset();
  dialog.showModal();

  // Listen once for the modal closing
  dialog.addEventListener('close', () => {
    if (dialog.returnValue === 'confirm') {
      const taskData = Object.fromEntries(new FormData(form).entries());
      // Send the data back to the caller's callback function
      onConfirmCallback(taskData);
    }
  }, { once: true });
}




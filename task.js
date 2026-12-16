export {doAddTask, doToggleCompleteTask, doEditTask, doDdeleteTask}
import {projects, currentProject} from './project.js';
import {currentActiveTask, todoList, setCurrentActiveTask } from './index.js';
import {displayTodoList, closeExtendedTaskModal} from './domManipulation.js'
import { setDefaultDate } from './date.js';


const createTask  = ({title, description, dueDate, priority, completed=false, project='General', parentTaskTitle=null, subtasks = []}) => {
  const contents = { title, description, dueDate, priority, completed, project, parentTaskTitle, subtasks };
  console.log("createTodo(): contents =", contents);
  
  // Combine contents and behaviours into a single new object
  return Object.assign(
    contents,
    canManageItems(contents),
  );    
}

// Collection Behaviors
const canManageItems = (contents) => ({
  toggleComplete: () => {
    console.log(`complete(): contents.completed = ${contents.completed}`);
    if (contents.completed) {
      contents.completed = false;
    }
    else {
      contents.completed = true;
    }
    
    console.log(`complete(): contents.completed = ${contents.completed}`);
  },

});



function doToggleCompleteTask() { 
  let isConfirmed;
  if (currentActiveTask.completed) {
    isConfirmed = window.confirm(`Are you sure you want to uncomplete ${currentActiveTask.title}?`);
  }
  else {
    isConfirmed = window.confirm(`Are you sure you want to complete ${currentActiveTask.title}?`);
  }
  currentActiveTask.toggleComplete();
  console.log(`current task ${currentActiveTask.title} is completed? ${currentActiveTask.completed}`);
  const items = todoList.getItems();
  for (const task of items) {
    console.log(`task ${task.title} is completed? ${task.completed}`);
  }
}

function doDdeleteTask() { 
  
  const isConfirmed = window.confirm(`Are you sure you want to delete ${currentActiveTask.title}?`);

  if (isConfirmed) {
    todoList.remove(currentActiveTask);
    setCurrentActiveTask(null);
    closeExtendedTaskModal();
    displayTodoList();
  }
}

// 2. Your calling function passes a callback to receive the data
function doAddTask(parentTaskTitle=null) {
  
    createTaskModal(myCallback);

    function myCallback(taskData) {      
      console.log(`taskData['due-date'] = ${taskData['due-date']} `);
      console.table(taskData);

      const newTask = createTask({
        title: taskData.title,
        description: taskData.description,
        dueDate: taskData['due-date'],
        priority: taskData.priority,
        project:taskData.project,
        parentTaskTitle:parentTaskTitle
      });
    

      console.log(`parentTaskTitle = ${parentTaskTitle}`);
      if (parentTaskTitle) {
        // get parent task from list
        const  parentTask = todoList.get(parentTaskTitle);
        parentTask.subtasks.push(newTask.title);
      }

      todoList.add(newTask);
      console.table(todoList.getItems());
      displayTodoList();
    }

    
  }



function createTaskModal(createTaskCallback) {
    const dialog = document.getElementById('taskCreateDialog');
    const form = document.getElementById('taskForm');

    const dropdown = document.getElementById('project');
    dropdown.options.length = 0;

    projects.forEach((project) => {        
        if (project != "All") {
          const option = document.createElement('option');
          option.value = project;
          option.textContent = project;
          if ((currentProject != "All") && (currentProject == project))
          {
            option.defaultSelected = true;
          }
          dropdown.append(option);
        }
    });
    form.reset();
    setDefaultDate();

    dialog.showModal();

    // Listen once for the modal closing
    dialog.addEventListener('close', () => {
      if (dialog.returnValue === 'confirm') {
        const taskData = Object.fromEntries(new FormData(form).entries());
        // Send the data back to the caller's callback function
        createTaskCallback(taskData);
      }
    }, { once: true });
}

function doEditTask() 
{ 
  editTaskModal((taskData) => {

    currentActiveTask.title = taskData.title;
    currentActiveTask.description = taskData.description,
    currentActiveTask.dueDate = taskData['due-date'];
    currentActiveTask.priority = taskData.priority;
    currentActiveTask.project = taskData.project;    

  });
}

function editTaskModal(editTaskCallback ) {
    const dialog = document.getElementById('taskCreateDialog');
    const form = document.getElementById('taskForm');

    
    form.reset();
    populateEditForm(form, currentActiveTask);

    dialog.showModal();

    // Listen once for the modal closing
    dialog.addEventListener('close', () => {
      if (dialog.returnValue === 'confirm') {
        const taskData = Object.fromEntries(new FormData(form).entries());
        // Send the data back to the caller's callback function
        editTaskCallback(taskData);
      }
    }, { once: true });
}

function populateEditForm(form, taskData) {
  for (const element of form.elements) {
    console.log(`A form element is ${element.name}`);
  }

  for (const [key, value] of Object.entries(taskData)) {
    
    console.log(`key = ${key}, value = ${value}`);
  
    if (key == 'title') {
      form.elements[key].value = value;
    }
    else if (key == 'description') {
      form.elements[key].value = value;
    }
    else if (key == "dueDate") {
      console.log(`setting form.elements['due-date'].value (${form.elements['due-date'].value}) to $(value})`);
      form.elements['due-date'].value = value;
    }
    else if (key == "priority") {
      const select = form.elements["priority"];
      for (const option of select.options) {
        if (option.value === value) {
          option.defaultSelected = true;
        }
      }
    }
   const projectDropdown = document.getElementById('project');
  projectDropdown.options.length = 0;
  projects.forEach((project) => {        
        if (project != "All") {
          const option = document.createElement('option');
          option.value = project;
          option.textContent = project;
          if (taskData.project == project)
          {
            option.defaultSelected = true;
          }
          projectDropdown.append(option);
        }
    });
  }
}


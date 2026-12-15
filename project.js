import {displayTodoList} from './domManipulation.js'
export {loadProjects, projects, addProjectToList, currentProject, doAddProject}

const PROJECTS_STRING = "projects";

let projects = ["All", "General"];

let currentProject = "All";

const projectList = document.getElementById("project-selector");



function loadProjects() {
    let projectsString = localStorage.getItem(PROJECTS_STRING);
    if (projectsString) {
        projects = JSON.parse(projectsString);
    }
    projects.forEach((project) => { 
        console.log(`adding project ${project} to list`); 
        addProjectToList(project, project)
    });

    // // 1. Update visual highlight
    projectList.querySelectorAll(".project-item").forEach((item) => {
        item.classList.remove("selected");
    });
    const selectedProject = document.getElementById("All");
    selectedProject.classList.add("selected");
}

function saveList() {
  let outstring = JSON.stringify(projects);
  localStorage.setItem(PROJECTS_STRING, outstring);
}

function openProjectsModal(onConfirmCallback) {
    const dialog = document.getElementById('projectsDialog');
    const form = document.getElementById('projectsForm');
    form.reset();
    dialog.showModal();

    // Listen once for the modal closing
    dialog.addEventListener('close', () => {
        if (dialog.returnValue === 'confirm') {
            const projectData = Object.fromEntries(new FormData(form).entries());
            onConfirmCallback(projectData);
        }
    }, { once: true });
}

function doAddProject() {
    openProjectsModal((projectData) => {
    // This block runs after the user submits the modal
    if (!projects.includes(projectData.projectName))    {
        console.log(`Adding ${projectData.projectName} to list of projects`);
        projects.push(projectData.projectName);
        addProjectToList(projectData.projectName, projectData.projectName)
    }
    else  { 
        alert(`Project ${projectData.projectName} already exists`)
    }
  });
}









function addProjectToList(id, name) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "project-item";
  btn.textContent = name;
  btn.dataset.value = id; // Equivalent to option.value
  btn.id = id;
  
  projectList.appendChild(btn);
  saveList();
}

// Handles clicking any project (including newly added ones)
projectList.addEventListener("click", (e) => {
  const clickedItem = e.target.closest(".project-item");
  if (!clickedItem) return;

  // 1. Update visual highlight
  projectList.querySelectorAll(".project-item").forEach((item) => {
    item.classList.remove("selected");
  });
  clickedItem.classList.add("selected");

  // 2. Get the selected project ID/value (replaces select.value)
  currentProject = clickedItem.dataset.value;
  console.log("Selected project:", currentProject);
  
  displayTodoList();
});


const dropdown = document.getElementById("project-selector");

dropdown.addEventListener("change", function(event) {
    displayTodoList();
});





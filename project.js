import {displayTodoList} from './domManipulation.js'
export {projects, addProjectToList}

let projects = ["All", "General"];

const addProjectBtn = document.getElementById('add-project');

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


addProjectBtn.addEventListener('click', () => {
    doAddProject();
});



// function updateProjectSelector() {
//     const dropdown = document.getElementById('project-selector');
//     dropdown.options.length = 0;
//     projects.forEach((project) => {     
//         console.log(`updateProjectSelector():  ${project}`);
//         const option = document.createElement('option');
//         option.value = project.toLowerCase();
//         option.textContent = project;
//         dropdown.append(option);
//     });

//     dropdown.size = dropdown.options.length;
// }

const projectList = document.getElementById("project-selector");


function addProjectToList(id, name) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "project-item";
  btn.textContent = name;
  btn.dataset.value = id; // Equivalent to option.value
  
  projectList.appendChild(btn);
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
  const selectedProjectId = clickedItem.dataset.value;
  console.log("Selected project:", selectedProjectId);
  
  // Call whatever function you previously ran on select 'change' here
});


const dropdown = document.getElementById("project-selector");

dropdown.addEventListener("change", function(event) {
    displayTodoList();
});


projects.forEach((project) => {     
        addProjectToList(project, project)
    });
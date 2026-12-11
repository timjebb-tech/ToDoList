export {createTodoList}

const TODO_LIST_STRING = "todolist";

// Collection Factory
function createTodoList() {
  // The collection's internal state
  const state = {
    items: [] 
  };
  let todoListString = localStorage.getItem(TODO_LIST_STRING);
  state.items = JSON.parse(todoListString);

  // Compose the collection object
  return Object.assign(
    {},
    canManageItems(state),
  );
}

function saveList(items) {
  let outstring = JSON.stringify(items);
  localStorage.setItem(TODO_LIST_STRING, outstring);
}


// Collection Behaviors
const canManageItems = (state) => ({
  add: (todo) => {
    state.items.push(todo);
    console.log(`added ${todo.title} to the list`);
    saveList(state.items);
  },
  getTaskNames: () => state.items.map(todo => todo.name),
  getItems() {
    // Returns a shallow copy so outside code can't accidentally mutate state.items
    return [...state.items];
  },
    remove: (taskToDelete) => {
      state.items = state.items.filter(task => task.title !== taskToDelete.title);
      saveList(state.items);
  },

});



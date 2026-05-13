const STORAGE_KEY = 'todos';

const read = () => {
    try{
        return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch (error) {
        return [];
    }
}

const write = (todos) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

const delay = (ms = 150) => new Promise(resolve => setTimeout(resolve, ms));

const localAPI = {
    getAll : async () => {
        await delay();
        return read();
    },

    getById : async (id) => {
        await delay();
        const todos = read();
        return todos.find(todo => todo.id === id) ?? null;
    },

    addTask : async (newTodo) => {
        await delay(); 
        const todoWithId = { ...newTodo, id: crypto?.randomUUID() ?? Date.now().toString() };
        write([...read(), todoWithId]);
        return todoWithId;   
    },

    editTask : async (id, updatedTodo) => {
        await delay();   
        const todos = read(); 
        const updatedTodos = todos.map(todo => todo.id === id ? { ...todo, ...updatedTodo } : todo);
        write(updatedTodos);
        return updatedTodos.find(todo => todo.id === id);
    },

    deletTask : async (id) => {
        await delay();  
        const todos = read().filter(todo => todo.id !== id);  
        write(todos);
    },

    toggle : async (id,todoToUpdate) => {
        await delay();    
        const todos = read().map(todo => todo.id === id ? { ...todo, completed: !todoToUpdate.completed } : todo);
        write(todos);
        return todos.find(todo => todo.id === id);
    },
};

export default localAPI;
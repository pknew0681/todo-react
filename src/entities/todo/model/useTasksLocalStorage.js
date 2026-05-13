const useTasksLocalStorage = () => {
    const savedTasks = localStorage.getItem('todos');
    
    const saveTasks = (tasks) => {
        localStorage.setItem('todos', JSON.stringify(tasks));
    }

    let parsedTasks = null;
    
    // Додаємо перевірку на наявність та відсутність рядка "undefined"
    if (savedTasks && savedTasks !== 'undefined') {
        try {
            parsedTasks = JSON.parse(savedTasks);
        } catch (error) {
            console.error("Помилка парсингу todos з localStorage:", error);
            // Якщо дані пошкоджені, видаляємо їх, щоб уникнути падіння
            localStorage.removeItem('todos');
            parsedTasks = null;
        }
    }

    return {
        savedTasks: parsedTasks,
        saveTasks,
    };
}

export default useTasksLocalStorage;
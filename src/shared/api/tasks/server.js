const URL = 'http://localhost:3001/tasks';
const headers = { 'Content-Type': 'application/json', };

const serverAPI = {
    getAll : () => {
        return fetch(URL).then((resonse) => resonse.json())
    },

    getById : (id) => {
        return fetch(`${URL}/${id}`).then((resonse) => {
            if (!resonse.ok) {
                throw new Error('Task not found');
            }
            return resonse.json();
        })
    },

    addTask : (newTodo) => {
        return fetch(URL, {
            method: 'POST',
            headers,
            body: JSON.stringify(newTodo),
        }).then(res => res.json())
    },

    editTask : (id, updatedTodo) => {
        return fetch(`${URL}/${id}`, {
            method: 'PUT',
            headers,
            body: JSON.stringify(updatedTodo),
        })
        .then(res => res.json())
    },

    deletTask : (id) => {
        return fetch(`${URL}/${id}`, {
            method: 'DELETE',
        })
    },

    toggle : (id,todoToUpdate) => {
        return fetch(`${URL}/${id}`, {
            method: 'PATCH',
            headers,
            body: JSON.stringify({completed: !todoToUpdate.completed}),
        }).then(res => res.json())
    },
}

export default serverAPI;
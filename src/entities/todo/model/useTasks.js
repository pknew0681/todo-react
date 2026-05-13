import { useEffect, useState, useRef, useCallback, useMemo, createContext, useReducer } from "react";
import useTasksLocalStorage from "./useTasksLocalStorage";
import useDebounce from "@/shared/hooks/useDebounce";
import useModal from "./useModal";
import tasksAPI from "@/shared/api/tasks";

const ACTION_TYPES = {
    SET : 'SET_TODOS',
    ADD : 'ADD_TODO',
    UPDATE : 'UPDATE_TODO',
    DELETE : 'DELETE_TODO',
}

const todoReducer = (state, action) => {
    switch (action.type) {
        case ACTION_TYPES.SET: { return Array.isArray(action.todos) ? action.todos : state }
        case ACTION_TYPES.ADD: { return [...state, action.todo] }
        case ACTION_TYPES.UPDATE: {
            return state.map(todo => todo.id === action.id ? action.updatedTodo : todo);
        }
        case ACTION_TYPES.DELETE: {
            return state.filter(todo => todo.id !== action.id);
        }
        default:
            return state;
    }
}

const useTasks = () => {
    // const {
    //     savedTasks,
    //     saveTasks,
    // } = useTasksLocalStorage();

    // const [todos, setTodos] = useState(savedTasks ?? []);    
    const [todos, dispatch] = useReducer(todoReducer, []);    
    const [filter,setFilter] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [appearingTaskId, setAppearingTaskId] = useState(null);
    const [dissappearingTaskId, setDissappearingTaskId] = useState(null);
    const { isOpen:isModalOpen, data:currentTodo, open:openModal, close:closeModal } = useModal();
    const debounceSearch = useDebounce(searchQuery.trim(), 300);

    // useEffect(() => {
    //     saveTasks(todos)
    // },[todos]);

    useEffect(()=>{
       tasksAPI.getAll().then(data => {
        dispatch({ type: ACTION_TYPES.SET, todos: data });
       })
    },[])

    const filteredTodos = useMemo(() => {
        const safeTodos = todos || [];

        const filtered = safeTodos.filter((todo) => {
            const matchesFilter = 
                filter === 'all' ? true :
                filter === 'complete' ? todo.completed : !todo.completed;
                
            const matchesSearch = todo.text.toLowerCase().includes(debounceSearch.toLowerCase());
            return matchesFilter && matchesSearch;
        });

        return [...filtered].sort((a,b) => {
            if (a.completed === b.completed) return 0;
            return a.completed ? 1 : -1;
        });

    }, [todos, filter, debounceSearch]);

    const handleSaveTodo = useCallback((text) => {
        if (!text.trim()) return;

        if (currentTodo && currentTodo.id){
            const updatedTodo = {...currentTodo, text };
            tasksAPI.editTask(currentTodo.id,updatedTodo).then(data => {
                dispatch({type: ACTION_TYPES.UPDATE, id: currentTodo.id, updatedTodo: data});
            });
        } else {
            const newTodo = { 
                text: text,
                completed: false,
            };
            tasksAPI.addTask(newTodo).then(data => {
                setAppearingTaskId(data.id);
                dispatch({type: ACTION_TYPES.ADD, todo: data});
                setTimeout(() => {
                    setAppearingTaskId(null)
                },500);
            });
        }
        closeModal();
    },[currentTodo, closeModal]);

    const deleteTodo = useCallback((id) => {
        tasksAPI.deletTask(id).then(() => {
            setDissappearingTaskId(id);
            setTimeout(() => {
                dispatch({type: ACTION_TYPES.DELETE, id});
                setDissappearingTaskId(null);
            },300) 
        });
    }, []);

    const toggleTodo = useCallback((id) => {
        const todoToUpdate = todos.find(t => t.id === id);
        if(!todoToUpdate) return;
        setDissappearingTaskId(id);
        setTimeout(() => {
            tasksAPI.toggle(id,todoToUpdate).then(updateTodo => dispatch({type: ACTION_TYPES.UPDATE, id, updatedTodo: updateTodo}));
            setDissappearingTaskId(null);
            setAppearingTaskId(id);
            setTimeout(() => {
                setAppearingTaskId(null);
            },500)
        },300)
        
    },[todos]);

    return {
        filteredTodos,
        isModalOpen,
        currentTodo,
        filter,
        searchQuery,
        setSearchQuery,
        setFilter,
        deleteTodo,
        toggleTodo,
        openModal,
        closeModal,
        handleSaveTodo,
        dissappearingTaskId,
        appearingTaskId,
    }
}

export default useTasks;
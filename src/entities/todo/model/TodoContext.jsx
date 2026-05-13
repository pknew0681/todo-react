import { useEffect, useState, useRef, useCallback, useMemo, createContext } from "react";
import useTasks from "./useTasks";
import useTheme from "./useTheme";

export const TodoContext = createContext(null);
export const ModalContext = createContext(null);

export const TodoProvider = (props) => {
    const { children } = props;
    const [isDark, setIsDark] = useTheme();
    const tasks = useTasks();

    const todoData = useMemo(() => ({
        isDark,
        setIsDark,
        filteredTodos: tasks.filteredTodos,
        deleteTodo: tasks.deleteTodo,
        toggleTodo: tasks.toggleTodo,
        filter: tasks.filter,
        setFilter: tasks.setFilter,
        searchQuery: tasks.searchQuery,
        setSearchQuery: tasks.setSearchQuery,
        appearingTaskId: tasks.appearingTaskId,
        dissappearingTaskId: tasks.dissappearingTaskId
    }),[isDark, setIsDark, tasks.filteredTodos, tasks.filter, tasks.setFilter, tasks.deleteTodo, tasks.toggleTodo, tasks.searchQuery, tasks.setSearchQuery, tasks.appearingTaskId, tasks.dissappearingTaskId]);

    const modalData = useMemo(() => ({
        isModalOpen: tasks.isModalOpen,
        currentTodo: tasks.currentTodo,
        openModal: tasks.openModal,
        closeModal: tasks.closeModal,
        handleSaveTodo: tasks.handleSaveTodo,
    }),[tasks.isModalOpen, tasks.currentTodo, tasks.openModal, tasks.closeModal, tasks.handleSaveTodo]);

    return (
        <TodoContext.Provider value={todoData}>
            <ModalContext.Provider value={modalData}>
                {children}
            </ModalContext.Provider>
        </TodoContext.Provider>
    )
}

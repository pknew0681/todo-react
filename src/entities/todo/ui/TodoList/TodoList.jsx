import { TodoContext, ModalContext } from '@/entities/todo';
import {TodoItem} from '@/entities/todo';
import { useContext,memo } from 'react';
import styles from './TodoList.module.scss';
import { highlightCaseInsensitive } from '@/shared/utils/highlight';
import emptyImg from '@/shared/assets/img/empty.svg';

const TodoList = (props) => {
    const { filteredTodos, deleteTodo, toggleTodo, appearingTaskId, dissappearingTaskId, searchQuery} = useContext(TodoContext);
    const {openModal} = useContext(ModalContext);
    
    if(filteredTodos.length === 0){ 
        console.log('Empty');
        return(
            <div className="empty-wrapper">
                <img src={emptyImg} alt="empty list image" className="empty-img" />
                <p className='empty-text'>Empty...</p>
            </div>
        )
    }

    // const highlightedText = highlightCaseInsensitive(todo.text, searchQuery);
    return (
        <ul className={styles.list}>
            {
                filteredTodos.map(todo => (
                    <TodoItem key={todo.id} todo={todo} deleteTodo={deleteTodo} toggleTodo={toggleTodo} openModal={openModal} appearingTaskId={appearingTaskId} dissappearingTaskId={dissappearingTaskId} highlightedText={ highlightCaseInsensitive(todo.text, searchQuery)}/>
                ))
            }
        </ul>
    )
}

export default memo(TodoList);
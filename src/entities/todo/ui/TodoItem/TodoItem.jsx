import { TodoContext } from '@/entities/todo';
import Button from '@/shared/ui/Button';
import RouteLink from '@/shared/ui/RouteLink';
import { useContext, memo } from 'react';
import styles from './TodoItem.module.scss';
import btnStyles from '@/shared/ui/Button/Button.module.scss';


const TodoItem = (props) => {
    const {
        todo,
        deleteTodo,
        toggleTodo,
        openModal,
        appearingTaskId,
        dissappearingTaskId,
        highlightedText,
    } = props

    

    return (
        <li className={`${styles.item} ${todo.completed ? styles.isChecked : ''} ${dissappearingTaskId === todo.id ? styles.isDissappearing : ''} ${appearingTaskId === todo.id ? styles.isAppearing : ''}`}>
            <label className={styles.label}>
                <input 
                    className={styles.checkbox} 
                    type="checkbox" 
                    checked={todo.completed}
                    onChange={()=>toggleTodo(todo.id)}/>
                <span className={styles.customCheckbox}>
                </span>
                {/* <RouteLink to={`/tasks/${todo.id}`}><p className={styles.note}><span dangerouslySetInnerHTML={{ __html: highlightedText }}></span></p></RouteLink> */}
                <RouteLink to={`tasks/${todo.id}`}><p className={styles.note}>{highlightedText}</p></RouteLink>

            </label>
            <div className={styles.actions}>
                <Button className={`${styles.edit} ${styles.action} `} onClick={()=> openModal(todo)}></Button>
                <Button className={`${styles.delete} ${styles.action}`} onClick={() => deleteTodo(todo.id)}></Button>
            </div>
        </li>
    )
}

export default memo(TodoItem);
import { useContext, useEffect, useState } from 'react';
import { TodoContext, ModalContext } from '@/entities/todo';
import Button from '@/shared/ui/Button';
import NotFoundPage from '@/pages/NotFoundPage';
import styles from './TaskPage.module.scss';
import btnStyles from '@/shared/ui/Button/Button.module.scss';


const TaskPage = (props) => {
    const { params } = props;
    const { filteredTodos, deleteTodo, toggleTodo } = useContext(TodoContext);
    const { openModal } = useContext(ModalContext);

    // Знаходимо потрібне завдання в списку, який вже є в контексті
    const task = filteredTodos.find(t => t.id === params.id);
    
    // Якщо в контексті ще немає даних (наприклад, перше завантаження)
    // то можна залишити логіку з useEffect або просто почекати завантаження списку
    const [loading, setLoading] = useState(!task);

    useEffect(() => {
        if (!task) {
            // Якщо сторінку перезавантажили і контекст порожній - підвантажуємо дані
            // (Або можна викликати завантаження всього списку в useTasks)
            setLoading(false);
        }
    }, [task]);

    if (!task && !loading) return <NotFoundPage />;
    if (loading) return <p className="loading">Loading...</p>;

    return (  
        <div className="container">
            <section className={`${styles.task}`}>
                <h1 className={styles.title}>{task.text}</h1>
                {task.completed ? 
                    <p className={styles.completed}>Task is completed!</p> : 
                    <p className={styles.notCompleted}>Task is not completed!</p>
                }
                
                <div className={styles.wrapper}>
                    <label className={styles.label}>
                        <input 
                            className={styles.checkbox} 
                            type="checkbox" 
                            checked={task.completed}
                            onChange={() => toggleTodo(task.id)} // Тепер це оновить контекст, і task тут зміниться автоматично!
                        />
                        <span className={` ${styles.customCheckbox} ${task.completed ? styles.isChecked : ''}`}></span>
                    </label>
                    <div className={styles.actions}>
                        {/* <Button className='btn-action btn-edit' onClick={() => openModal(task)}></Button> */}
                        <Button className={`${styles.action} ${styles.delete}`} onClick={() => {
                            deleteTodo(task.id);
                            // Після видалення треба перенаправити користувача на головну!
                            window.history.pushState({}, '', '/');
                            window.dispatchEvent(new PopStateEvent('popstate'));
                        }}></Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
    
export default TaskPage;
import { useContext } from 'react'
import TodoHeader from '@/features/todo-header'
import Button from '@/shared/ui/Button'
import { TodoList } from '@/entities/todo';
import TodoModal from '@/features/todo-modal'
import { ModalContext } from '@/entities/todo'
import btnStyles from '@/shared/ui/Button/Button.module.scss';
import styles from './Todo.module.scss'

const Todo = () => {
    const { openModal } = useContext(ModalContext);

    return(
        <div className="container">
            <section className={`${styles.todo} wrapper`}>
                <h1 className={styles.title}>TODO LIST</h1>
                <TodoHeader/>
                <TodoList/>
                <Button className={btnStyles.btn + ' ' +btnStyles.primary + ' ' + btnStyles.add} onClick={openModal}></Button>
            </section>
            <TodoModal/>
        </div>
    )
}
export default Todo;
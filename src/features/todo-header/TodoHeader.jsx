import { TodoContext } from '@/entities/todo';
import Button from '@/shared/ui/Button'
import TodoFilter from '../todo-filter/TodoFilter';
import { useContext, useRef, useEffect } from 'react';
import styles from './TodoHeader.module.scss';
import btnStyles from '@/shared/ui/Button/Button.module.scss';

const TodoHeader = (props) => {
    const { isDark, searchQuery, setIsDark, setSearchQuery} = useContext(TodoContext);
    const newSearchInputRef = useRef(null);
    
    useEffect(() => {
        newSearchInputRef?.current.focus();
    },[])

    return (
        <div className={styles.search}>
            <form className={styles.searchForm}>
                <label className='search-form__label' htmlFor="search"></label>
                <div className={styles.wrapper}>
                    <input className={`base-input ${styles.input}`} 
                            type="text" 
                            id='search' 
                            name='search' 
                            placeholder='Search note...'
                            value={searchQuery}
                            onChange={(e)=> setSearchQuery(e.target.value)}
                            ref = {newSearchInputRef}/>
                    <span className={styles.span}></span>
                </div>
            </form>
            <TodoFilter/>
            <Button className={`${btnStyles.btn} ${btnStyles.primary} ${btnStyles.selectModeBtn} ${isDark ? btnStyles.dark : ''}`} onClick={() => setIsDark(!isDark)}></Button>
        </div>
    )
}

export default TodoHeader;
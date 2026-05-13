import { useState, memo, useContext } from 'react';
import Button from '@/shared/ui/Button';
import { TodoContext } from '@/entities/todo';
import btnStyles from '@/shared/ui/Button/Button.module.scss';
import styles from './TodoFilter.module.scss';

const TodoFilter = () => {
    const {filter, setFilter} = useContext(TodoContext);
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (value) => {
        setFilter(value);
        setIsOpen(false);
    }

    return (
        <div className={`${styles.select} ${isOpen ? 'isOpen': ''}`}>
            <Button className={`${btnStyles.btn} ${btnStyles.primary} ${styles.wrapper}`} onClick={()=>setIsOpen(!isOpen)}>
                <span className={styles.text}>
                    {filter === 'all' && 'All'}
                    {filter === 'complete' && 'Complete'}
                    {filter === 'incomplete' && 'Incomplete'}
                </span>
                <i className={`${styles.arrow} ${isOpen ? 'isOpen': ''}`}></i>
            </Button>
            {isOpen && (
                <div className={`${styles.options}`}>
                    <div className={`${styles.item}`} onClick={() => handleSelect('all')}>All</div>
                    <div className={`${styles.item}`} onClick={() => handleSelect('complete')}>Complete</div>
                    <div className={`${styles.item}`} onClick={() => handleSelect('incomplete')}>Incomplete</div>
                </div>
            )}
        </div>
    )
}

export default memo(TodoFilter);
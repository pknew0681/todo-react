import { useState, useEffect, useRef, memo, useContext } from 'react';
import Button from '@/shared/ui/Button'
import { ModalContext } from '@/entities/todo';
import btnStyles from '@/shared/ui/Button/Button.module.scss';
import styles from './TodoModal.module.scss';

const TodoModal = (props) => {
 const { isModalOpen, closeModal, handleSaveTodo, currentTodo } = useContext(ModalContext);

 const [inputValue, setInputValue] = useState('');
 const [isError, setIsError] = useState(false);
 const newTaskInputRef = useRef(null);
 

  // Коли відкривається модалка, перевіряємо: ми редагуємо чи додаємо?
  useEffect(() => {
    if (currentTodo && currentTodo?.id) {
      setInputValue(currentTodo.text);
    } else {
      setInputValue('');
    }

    setIsError(false);

    if(isModalOpen){
      setTimeout(() => {
        newTaskInputRef?.current.focus();
      }, 0);
    }
  }, [currentTodo, isModalOpen]);

  const onSave = () => {
    if (inputValue.trim().length === 0) {
      setIsError(true);
      return;
    }
    handleSaveTodo(inputValue);
  };

  // Обробник натискання клавіш
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSave();
    }
  };

  if (!isModalOpen) return null;

  return (
      <div className={`${styles.overlay} ${isModalOpen ? styles.isModalOpen : ''}`} onClick={closeModal}>
        {/* stopPropagation зупиняє закриття, якщо клікнули саме по білому вікну */}
        <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
          <h2 className={styles.title}>{currentTodo?.text ? 'Edit Note' : 'New Note'}</h2>
          
          <div className="modal__content">
            <input 
              type="text" 
              className={`base-input ${styles.input}`} 
              value={inputValue || ''}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (isError) setIsError(false); // Прибираємо помилку, коли користувач починає писати
              }}
              onKeyDown={handleKeyDown}
              ref={newTaskInputRef}
            />
            {isError && <p className='error-message'>Bad input</p>}
          </div>

          <div className={styles.actions}>
            <Button className={`${btnStyles.btn} ${btnStyles.secondary}`} onClick={closeModal}>Cancel</Button>
            <Button className={`${btnStyles.btn} ${btnStyles.primary} ${btnStyles.apply}`} onClick={() => handleSaveTodo(inputValue)} isDisabled={inputValue.trim().length === 0}>Apply</Button>
          </div>
        </div>
      </div>
  )
}

export default memo(TodoModal)
import { useState, useCallback } from "react";

const useModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [data, setData] = useState(null);

    const open = useCallback(
        (todo = null) => { 
            setData(todo);
            setIsOpen(true);
        }
    ,[])
    const close = useCallback(
        () => {
            setIsOpen(false);
            setData(null);
        }
    ,[])

    return { isOpen, data, open, close}
}

export default useModal;
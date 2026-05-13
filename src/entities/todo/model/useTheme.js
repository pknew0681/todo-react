import { useState, useEffect } from "react";
import useThemeLocalStorage from "./useThemeLocalStorage";

const useTheme = () => {
    const {
        theme,
        saveTheme,
    } = useThemeLocalStorage();
    
    const [isDark, setIsDark] = useState(theme);

    useEffect(()=>{
        if(isDark){
            document.body.classList.add('dark');
        } else {
            document.body.classList.remove('dark');
        }
        saveTheme(isDark);
    },[isDark]);

    return [isDark, setIsDark];
}

export default useTheme;
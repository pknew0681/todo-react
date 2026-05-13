const useThemeLocalStorage = () => {
    const theme = localStorage.getItem('isDark') === 'true';

    const saveTheme = (isDark) => {
        localStorage.setItem('isDark', isDark);
    }

    return {
        theme,
        saveTheme,
    }
}

export default useThemeLocalStorage;
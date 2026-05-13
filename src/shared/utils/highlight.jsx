// для варіанту з dangerouslySetInnerHTML
// const escapeHTML = (unsafeString) => {
//     return unsafeString
//         .replaceAll(/&/g, "&amp;")
//         .replaceAll(/</g, "&lt;")
//         .replaceAll(/>/g, "&gt;")
//         .replaceAll(/"/g, "&quot;")
//         .replaceAll(/'/g, "&#039;");
// }

const escapeRegExp = (unsafeString) => {
    return unsafeString.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// для варіанту з dangerouslySetInnerHTML
// export const highlightCaseInsensitive = (text, query) => {
//     const safetext = escapeHTML(text);
//     const queryFormatted = query.trim();

//     if(queryFormatted.length === 0){
//         return safetext;
//     }

//     const pattern = new RegExp(escapeRegExp(queryFormatted), 'gi');
//     return safetext.replace(pattern, '<mark>$&</mark>');
// }

export const highlightCaseInsensitive = (text, query) => {
    if (!query.trim()) return text;

    const queryFormatted = query.trim();
    const pattern = new RegExp(`(${escapeRegExp(queryFormatted)})`, 'gi');
    
    // Розбиваємо рядок на частини за допомогою регулярки з дужками (щоб зберегти роздільник)
    const parts = text.split(pattern);

    return parts.map((part, index) => 
        pattern.test(part) ? 
            <mark key={index}>{part}</mark> : 
            part
    );
};
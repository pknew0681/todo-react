const Button = (props) => {
    const {
        className = '',
        children,
        onClick,
        isDisabled = false,
    } = props

    return (
        <button className={`${className}`} onClick={onClick} disabled={isDisabled}>
            {children}
        </button>
    )
}

export default Button;
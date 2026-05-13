import { BASE_URL } from '@/shared/constants';

const RouteLink = ({to, children, ...rest}) => {

    const handleClick = (e) => {
        e.preventDefault()
        window.history.pushState({}, '', to)
        const popStateEvent = new PopStateEvent('popstate')
        window.dispatchEvent(popStateEvent) 
    }

    return(
        <a href={`${BASE_URL}${to}`} onClick={handleClick} {...rest}>
            {children}
        </a>
    )
}

export default RouteLink;
import {Link} from 'react-router-dom';
import './footer.css'

const Footer = () => {
    return (
        <div className='footer'>
            <Link to={'/'}>all</Link> 
            <Link to={'/active'}>active</Link> 
            <Link to={'/important'}>important</Link> 
            <Link to={'/completed'}>completed</Link> 
            <Link to={'/trash'}>trash</Link> 
        </div>
    );
}

export default Footer;

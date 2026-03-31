import './styles/Header.css'
import { Link } from 'react-router-dom'


function Header() {
    return (
        <header className="headerz">
            <h1><Link to="/">Moira Villalobos</Link></h1>
            <nav className='elementz'>
                <Link to="/">home</Link>
                <Link to="/about">about</Link>
                <Link to="/projects">projects</Link>
                <Link to="/skills">skills</Link>
                <Link to="/contact">contact</Link>
            </nav>
        </header>
    )
}

export default Header;
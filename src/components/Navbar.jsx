import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

const Navbar = () => {
  return (
    <nav className='navbar'>
      <h2>Todo Manager</h2>

      <div className='nav-links'>
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
      </div>

      <ThemeToggle />
    </nav>
  )
}

export default Navbar
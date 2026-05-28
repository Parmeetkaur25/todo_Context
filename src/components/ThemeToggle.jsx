import { useTheme } from '../hooks/useTheme'

const ThemeToggle = () => {
  const { darkMode, toggleTheme } = useTheme()

  return (
    <button className='theme-btn' onClick={toggleTheme}>
      {darkMode ? '☀️ Light' : '🌙 Dark'}
    </button>
  )
}

export default ThemeToggle
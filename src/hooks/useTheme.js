import { useContext } from 'react'
import { ThemeContext } from '../context/themeContextCreate'

export const useTheme = () => useContext(ThemeContext)

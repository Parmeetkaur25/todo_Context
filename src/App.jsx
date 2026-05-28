import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import TodoPage from './pages/TodoPage'
import About from './pages/About'
import ProtectedRoute from './components/ProtectedRoute'
import { useTheme } from './hooks/useTheme'

const App = () => {
  const { darkMode } = useTheme()

  return (
    <div className={darkMode ? 'app dark' : 'app'}>
      <Navbar />

      <Routes>
        <Route path='/' element={<Login />} />

        <Route
          path='/todos'
          element={
            <ProtectedRoute>
              <TodoPage />
            </ProtectedRoute>
          }
        />

        <Route path='/about' element={<About />} />
      </Routes>
    </div>
  )
}

export default App
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const navigate = useNavigate()

  const handleLogin = () => {
    localStorage.setItem('loggedIn', true)
    navigate('/todos')
  }

  return (
    <div className='page center'>
      <div className='login-card'>
        <h1>Welcome Back 👋</h1>
        <p>Login to manage your tasks efficiently</p>

        <button className='login-btn' onClick={handleLogin}>
          Login
        </button>
      </div>
    </div>
  )
}

export default Login
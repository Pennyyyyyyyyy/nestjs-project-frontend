import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export function HomePage() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    signOut()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md space-y-4 text-center">
        <h1 className="text-2xl font-bold">歡迎回來 👋</h1>
        <p className="text-gray-700">
          {user?.name ?? user?.email}
        </p>
        <p className="text-sm text-gray-500">User ID: {user?.id}</p>
        <button
          onClick={handleLogout}
          className="w-full py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          登出
        </button>
      </div>
    </div>
  )
}
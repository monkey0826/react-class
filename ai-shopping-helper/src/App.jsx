import { Routes, Route, Navigate } from 'react-router-dom'
import './App.css'

import Login from './pages/Login.jsx'
import UserMain from './pages/UserMain.jsx'
import Shopping from './pages/Shopping.jsx'
import History from './pages/History.jsx'
import MyPage from './pages/MyPage.jsx'
import Favorites from './pages/Favorites.jsx'
import Compare from './pages/Compare.jsx'
import Setting from './pages/Setting.jsx'
import Help from './pages/Help.jsx'
import About from './pages/About.jsx'
import AdminMain from './pages/AdminMain.jsx'
import AdminUsers from './pages/AdminUsers.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'

function ProtectedRoute({ children, requiredRole }) {
    const isLogin = localStorage.getItem('isLogin')
    const role = localStorage.getItem('role')

    if (isLogin !== 'true') {
        return <Navigate to="/" replace />
    }

    if (requiredRole && role !== requiredRole) {
        return <Navigate to="/" replace />
    }

    return children
}

function App() {
    return (
        <Routes>
            <Route path="/" element={<Login />} />

            <Route path="/user" element={
                <ProtectedRoute requiredRole="user">
                    <UserMain />
                </ProtectedRoute>
            } />

            <Route path="/shopping" element={
                <ProtectedRoute>
                    <Shopping />
                </ProtectedRoute>
            } />

            <Route path="/history" element={
                <ProtectedRoute>
                    <History />
                </ProtectedRoute>
            } />

            <Route path="/mypage" element={
                <ProtectedRoute>
                    <MyPage />
                </ProtectedRoute>
            } />

            <Route path="/favorites" element={
                <ProtectedRoute>
                    <Favorites />
                </ProtectedRoute>
            } />

            <Route path="/compare" element={
                <ProtectedRoute>
                    <Compare />
                </ProtectedRoute>
            } />

            <Route path="/setting" element={
                <ProtectedRoute>
                    <Setting />
                </ProtectedRoute>
            } />

            <Route path="/help" element={
                <ProtectedRoute>
                    <Help />
                </ProtectedRoute>
            } />

            <Route path="/about" element={
                <ProtectedRoute>
                    <About />
                </ProtectedRoute>
            } />

            <Route path="/admin" element={
                <ProtectedRoute requiredRole="admin">
                    <AdminMain />
                </ProtectedRoute>
            } />

            <Route path="/admin/users" element={
                <ProtectedRoute requiredRole="admin">
                    <AdminUsers />
                </ProtectedRoute>
            } />

            <Route path="/admin/dashboard" element={
                <ProtectedRoute requiredRole="admin">
                    <AdminDashboard />
                </ProtectedRoute>
            } />

            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    )
}

export default App
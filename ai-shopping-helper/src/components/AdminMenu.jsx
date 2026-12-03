import { useNavigate } from 'react-router-dom'

function AdminMenu() {
    const navigate = useNavigate()

    const logout = () => {
        localStorage.removeItem('isLogin')
        localStorage.removeItem('role')
        navigate('/')
    }

    return (
        <nav className="admin-menu">
            <button onClick={() => navigate('/admin')}>
                관리자 홈
            </button>
            <button onClick={() => navigate('/admin/users')}>
                사용자 목록
            </button>
            <button onClick={() => navigate('/admin/dashboard')}>
                추천 통계
            </button>
            <button className="logout-button" onClick={logout}>
                로그아웃
            </button>
        </nav>
    )
}

export default AdminMenu
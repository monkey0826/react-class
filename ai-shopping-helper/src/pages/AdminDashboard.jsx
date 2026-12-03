import AdminMenu from '../components/AdminMenu'

function AdminDashboard() {
    const history =
        JSON.parse(localStorage.getItem('history')) || []

    const shoesCount = history.filter(
        (item) => item.category === '운동화').length

    const notebookCount = history.filter(
        (item) => item.category === '노트북').length

    const earphoneCount = history.filter(
        (item) => item.category === '이어폰').length

    const bagCount = history.filter(
        (item) => item.category === '가방').length

    return (
        <main className="page">
            <section className="container">
                <AdminMenu />
                <h1>추천 통계</h1>
                <div className="summary-area">
                    <div className="summary-card">
                        <h3>전체 추천</h3>
                        <p>{history.length}회</p>
                    </div>
                    <div className="summary-card">
                        <h3>운동화</h3>
                        <p>{shoesCount}회</p>
                    </div>
                    <div className="summary-card">
                        <h3>노트북</h3>
                        <p>{notebookCount}회</p>
                    </div>
                    <div className="summary-card">
                        <h3>이어폰</h3>
                        <p>
                            {earphoneCount}회
                        </p>
                    </div>
                    <div className="summary-card">
                        <h3>가방</h3>
                        <p>{bagCount}회</p>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default AdminDashboard
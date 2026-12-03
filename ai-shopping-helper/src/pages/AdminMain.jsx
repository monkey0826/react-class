import AdminMenu from '../components/AdminMenu'
function AdminMain() {
    const userName = localStorage.getItem('userName')

    const history = JSON.parse(localStorage.getItem('history')) || []

    const favorites = JSON.parse(localStorage.getItem('favorites')) || []
    return(
        <main className='page'>
            <section className='container'>
                <AdminMenu />
                <h1>관리자 메인</h1>
                <h2>
                    <div className='summary-area'>
                        <div className='summary-card'>
                            <h3>관리자 상태</h3>
                            <p>로그인 중</p>
                        </div>
                        <div className='summary-card'>
                            <h3>관리자 상태</h3>
                            <p>로그인 중</p>
                        </div>
                        <div className='summary-card'>
                            <h3>전체 추천 횟수</h3>
                            <p>{history.length}회</p>
                        </div>
                        <div className='summary-card'>
                            <h3>전체 관심 상품</h3>
                            <p>{favorites.length}개</p>
                        </div>
                    </div>
                </h2>
            </section>
        </main>
    )

}
export default AdminMain
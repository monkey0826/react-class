import AdminMenu from '../components/AdminMenu'

function AdminUsers() {
    const users = [
        {
            id: 1,
            userId: 'user',
            name: '홍길동',
            status: '정상'
        },
        {
            id: 2,
            userId: 'user02',
            name: '김철수',
            status: '정상'
        },
        {
            id: 3,
            userId: 'user03',
            name: '이영희',
            status: '정상'
        }
    ]
    return (
        <main className="page">
            <section className="container">
                <AdminMenu />
                <h1>사용자 목록</h1>
                <p>
                    전체 사용자 :
                    {' '}
                    {users.length}명
                </p>
                <div className="user-list">
                    {
                        users.map(
                            (user) => (
                                <div
                                    className="user-item"
                                    key={user.id}
                                >
                                    <p>
                                        <strong>
                                            번호 :
                                        </strong>
                                        {' '}
                                        {user.id}
                                    </p>
                                    <p>
                                        <strong>
                                            아이디 :
                                        </strong>
                                        {' '}
                                        {user.userId}
                                    </p>
                                    <p>
                                        <strong>
                                            이름 :
                                        </strong>
                                        {' '}
                                        {user.name}
                                    </p>
                                    <p>
                                        <strong>
                                            상태 :
                                        </strong>
                                        {' '}
                                        {user.status}
                                    </p>
                                </div>
                            )
                        )
                    }
                </div>
            </section>
        </main>
    )
}

export default AdminUsers
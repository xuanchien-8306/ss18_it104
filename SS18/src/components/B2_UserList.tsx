import { useMemo } from 'react'

function B2_UserList() {
    const users = [
        { id: 1, name: "Chiến", age: 20},
        { id: 1, name: "An", age: 17 },
        { id: 2, name: "Bình", age: 19},
        { id: 3, name: "Chi", age: 22 },
        { id: 4, name: "Dũng", age: 15 },
        { id: 5, name: "Hà", age: 30 },
    ]

    const list = useMemo(() => {
        return users.filter((use) => use.age > 18);
    }, [users]);
  return (
    <div>
        <h2>Danh sách trên 18 tuổi</h2>
        <ol>
            {list.map((user) => (
                <li key={user.id}> {user.name} - {user.age} tuổi </li>
            ))}
        </ol>
    </div>
  )
}
export default B2_UserList
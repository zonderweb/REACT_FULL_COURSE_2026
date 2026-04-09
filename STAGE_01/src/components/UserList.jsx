import { useState, useEffect } from "react";

export function UserList() {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => {
        console.log(data),
          setUsers(data)
      })
  }, [])

  return (
    <>
      <ul>
        {users.map((item) => (
          <li key={item.id}>{item.username}</li>
        ))}
      </ul>
    </>
  )
}

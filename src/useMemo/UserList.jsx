import React, { useState,useMemo} from 'react'

const UserList = () => {
    const usersData = Array.from({ length: 10000 }, (_, i) => ({
  id: i,
  name: `User ${i}`,
}));
const[search,setSearch]=useState("")
const filteredUsers = useMemo(() => {
    console.log("Filtering users...");
    return usersData.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);
  return (
    <>
       <div>
      <h2>Search Users</h2>
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Showing {filteredUsers.length} users</p>
      <ul>
        {filteredUsers.slice(0, 10).map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
   </>
  )
}

export default UserList

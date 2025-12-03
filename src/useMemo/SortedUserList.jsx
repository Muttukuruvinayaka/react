import React,{useState,useMemo} from 'react'

const SortedUserList = () => {
    const usersData = Array.from({ length: 10000 }, (_, i) => ({
  id: i,
  name: `User ${i}`,
  age: Math.floor(Math.random() * 100), 
}));
const [sortBy, setSortBy] = useState("id");
  // Memoized sorted array
  const sortedUsers = useMemo(() => {
    console.log("Sorting users...");
    return [...usersData].sort((a, b) => {
      if (sortBy === "age") {
        return a.age - b.age; // sort by age
      } else {
        return a.id - b.id; // sort by id
      }
    });
  }, [sortBy]);
  return (
   <>
    <div>
      <h2>Sorted Users</h2>

      <div>
        <button onClick={() => setSortBy("id")}>Sort by ID</button>
        <button onClick={() => setSortBy("age")}>Sort by Age</button>
      </div>

      <ul>
        {sortedUsers.slice(0, 20).map((user) => (
          <li key={user.id}>
            {user.name} - Age: {user.age}
          </li>
        ))}
      </ul>
    </div>
   </>
  )
}

export default SortedUserList
